import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATE_COOKIE = "spotify_oauth_state";
const DEFAULT_REDIRECT_URI =
  "http://127.0.0.1:3000/api/spotify/callback";

function isLoopback(request: NextRequest) {
  return ["127.0.0.1", "::1"].includes(request.nextUrl.hostname);
}

export function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development" || !isLoopback(request)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  if (!clientId || !process.env.SPOTIFY_CLIENT_SECRET) {
    return new NextResponse(
      "Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local first.",
      { status: 500 },
    );
  }

  const redirectUri =
    process.env.SPOTIFY_REDIRECT_URI || DEFAULT_REDIRECT_URI;
  const state = randomBytes(32).toString("hex");
  const authorizeUrl = new URL("https://accounts.spotify.com/authorize");
  authorizeUrl.search = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: redirectUri,
    scope: "user-read-currently-playing",
    state,
    show_dialog: "true",
  }).toString();

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/api/spotify/callback",
    maxAge: 600,
  });
  return response;
}
