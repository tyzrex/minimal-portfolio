import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";
const SPOTIFY_NOW_PLAYING_URL =
  "https://api.spotify.com/v1/me/player/currently-playing";
const REFRESH_TOKEN_FILE =
  process.env.SPOTIFY_REFRESH_TOKEN_FILE ||
  path.join(process.cwd(), ".spotify_refresh_token");

interface SpotifyTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

interface SpotifyTrackResponse {
  item: {
    name: string;
    artists: Array<{ name: string }>;
    album: {
      name: string;
      images: Array<{ url: string; height: number; width: number }>;
    };
    external_urls: {
      spotify: string;
    };
    preview_url: string | null;
    duration_ms: number;
  };
  is_playing: boolean;
  progress_ms: number;
}

// Simple in-memory cache for the access token to avoid refreshing on every request
let tokenCache: { token: string; expiresAt: number } | null = null;

const getAccessToken = async (forceRefresh = false): Promise<string> => {
  // return cached token when valid unless a forced refresh is requested
  if (!forceRefresh && tokenCache && Date.now() < tokenCache.expiresAt) {
    return tokenCache.token;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  // prefer env var, fallback to file (helps pick up rotated refresh tokens)
  let refreshToken = process.env.SPOTIFY_REFRESH_TOKEN || "";

  if (!refreshToken) {
    try {
      const file = await fs.readFile(REFRESH_TOKEN_FILE, {
        encoding: "utf8",
      });
      refreshToken = file.trim();
    } catch {
      // An absent refresh token simply leaves the optional widget offline.
    }
  }

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(
      "Missing Spotify credentials in environment variables or refresh token file"
    );
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const response = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    signal: AbortSignal.timeout(6000),
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });

  if (!response.ok) {
    // Try to capture the response body for better diagnostics
    let bodyText: string;
    try {
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const json = await response.json();
        bodyText = JSON.stringify(json);
      } else {
        bodyText = await response.text();
      }
    } catch (e) {
      bodyText = `Unable to read body: ${String(e)}`;
    }

    // Include status and body in the thrown error so server logs capture the details
    throw new Error(
      `Failed to get access token (status: ${response.status}): ${bodyText}`
    );
  }

  const data: SpotifyTokenResponse & { refresh_token?: string } =
    await response.json();
  if (!data || !data.access_token) {
    throw new Error("Token endpoint returned no access_token");
  }

  // If Spotify returned a new refresh token (rotation), persist it so subsequent requests will use it.
  if (data.refresh_token) {
    try {
      await fs.writeFile(REFRESH_TOKEN_FILE, data.refresh_token, {
        encoding: "utf8",
        mode: 0o600,
      });
      console.info("Persisted rotated refresh_token to", REFRESH_TOKEN_FILE);
    } catch (e) {
      console.warn(
        "Failed to persist rotated refresh_token to file:",
        String(e)
      );
    }
  }

  // cache the access token, subtract a small buffer to avoid edge cases
  const expiresIn = data.expires_in || 3600;
  tokenCache = {
    token: data.access_token,
    expiresAt: Date.now() + (expiresIn - 30) * 1000,
  };

  return data.access_token;
};

export const dynamic = "force-dynamic";

export async function GET() {
  const offline = () => NextResponse.json({ isPlaying: false }, { headers: { "Cache-Control": "no-store" } });
  if (!process.env.SPOTIFY_CLIENT_ID || !process.env.SPOTIFY_CLIENT_SECRET) return offline();
  try {
    let accessToken = await getAccessToken();
    const requestTrack = (token: string) => fetch(SPOTIFY_NOW_PLAYING_URL, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store", signal: AbortSignal.timeout(6000),
    });
    let response = await requestTrack(accessToken);
    if (response.status === 401) {
      accessToken = await getAccessToken(true);
      response = await requestTrack(accessToken);
    }
    if (!response.ok || response.status === 204) return offline();
    const data: SpotifyTrackResponse = await response.json();
    if (!data.item || !data.is_playing) return offline();
    return NextResponse.json({
      name: data.item.name,
      artist: data.item.artists.map(artist => artist.name).join(", "),
      album: data.item.album.name,
      albumImageUrl: data.item.album.images[0]?.url || "",
      spotifyUrl: data.item.external_urls.spotify,
      previewUrl: data.item.preview_url,
      isPlaying: data.is_playing,
      progress: data.progress_ms,
      duration: data.item.duration_ms,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    // Music is optional: keep integration details out of the public interface.
    return offline();
  }
}
