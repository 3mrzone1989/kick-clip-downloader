import { NextRequest, NextResponse } from "next/server";

const allowedHosts = new Set(["kick.com", "www.kick.com", "clips.kick.com"]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const raw = typeof body?.url === "string" ? body.url.trim() : "";
    if (!raw || raw.length > 2048) {
      return NextResponse.json({ ok: false, error: "Please provide a valid Kick clip URL." }, { status: 400 });
    }

    let parsed: URL;
    try { parsed = new URL(raw); } catch {
      return NextResponse.json({ ok: false, error: "The URL format is invalid." }, { status: 400 });
    }

    if (parsed.protocol !== "https:" || !allowedHosts.has(parsed.hostname.toLowerCase()) || parsed.username || parsed.password) {
      return NextResponse.json({ ok: false, error: "Only HTTPS links from kick.com are accepted." }, { status: 400 });
    }

    // Kick's documented public developer API currently has no clips/video-download endpoint.
    // Do not scrape private endpoints or manufacture a media URL.
    return NextResponse.json({
      ok: false,
      error: "Kick does not currently expose a documented public API that provides an authorized clip video file to this app. No download link was created."
    }, { status: 501 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}