import { timingSafeEqual } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATE_COOKIE = "spotify_oauth_state";
const DEFAULT_REDIRECT_URI =
  "http://127.0.0.1:3000/api/spotify/callback";
const TOKEN_FILE =
  process.env.SPOTIFY_REFRESH_TOKEN_FILE ||
  path.join(process.cwd(), ".spotify_refresh_token");

function isLoopback(request: NextRequest) {
  return ["127.0.0.1", "::1"].includes(request.nextUrl.hostname);
}

function page(message: string, status = 200) {
  return new NextResponse(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Spotify setup</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fafafa;color:#171717;font:16px system-ui"><main style="max-width:32rem;padding:2rem"><h1>Spotify setup</h1><p>${message}</p></main></body></html>`,
    {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );
}

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development" || !isLoopback(request)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const responseError = request.nextUrl.searchParams.get("error");
  if (responseError) {
    const response = page("Spotify authorization was cancelled or denied.", 400);
    response.cookies.delete(STATE_COOKIE);
    return response;
  }

  const code = request.nextUrl.searchParams.get("code");
  const receivedState = request.nextUrl.searchParams.get("state") || "";
  const storedState = request.cookies.get(STATE_COOKIE)?.value || "";
  const received = Buffer.from(receivedState);
  const stored = Buffer.from(storedState);
  const stateMatches =
    received.length === stored.length &&
    received.length > 0 &&
    timingSafeEqual(received, stored);

  if (!code || !stateMatches) {
    const response = page(
      "The authorization response could not be verified. Start again at http://127.0.0.1:3000/api/spotify/auth.",
      400,
    );
    response.cookies.delete(STATE_COOKIE);
    return response;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    const response = page(
      "Spotify client credentials are missing from .env.local.",
      500,
    );
    response.cookies.delete(STATE_COOKIE);
    return response;
  }

  const redirectUri =
    process.env.SPOTIFY_REDIRECT_URI || DEFAULT_REDIRECT_URI;
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  try {
    const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    const tokens = await tokenResponse.json();
    if (!tokenResponse.ok || typeof tokens.refresh_token !== "string") {
      console.error("Spotify authorization code exchange failed:", tokens.error);
      const response = page(
        "Spotify did not return a refresh token. Check the registered redirect URI and try authorizing again.",
        502,
      );
      response.cookies.delete(STATE_COOKIE);
      return response;
    }

    await fs.writeFile(TOKEN_FILE, `${tokens.refresh_token}\n`, {
      encoding: "utf8",
      mode: 0o600,
    });
    await fs.chmod(TOKEN_FILE, 0o600);

    const response = page(
      "Spotify is connected. The refresh token is saved locally. Start playback and the portfolio widget will update shortly. You can close this tab.",
    );
    response.cookies.delete(STATE_COOKIE);
    return response;
  } catch (error) {
    console.error("Spotify authorization setup failed:", error);
    const response = page(
      "Could not finish Spotify setup. Check your connection and local server, then try again.",
      502,
    );
    response.cookies.delete(STATE_COOKIE);
    return response;
  }
}
