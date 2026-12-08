import { NextRequest, NextResponse } from "next/server";

const allowedHosts = new Set(["kick.com", "www.kick.com", "clips.kick.com"]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const raw = typeof body?.url === "string" ? body.url.trim() : "";
    if (!raw || raw.length > 2048) {
      return NextResponse.json({ ok: false, error: "Please provide a Kick clip URL." }, { status: 400 });
    }

    let parsed: URL;
    try { parsed = new URL(raw); } catch {
      return NextResponse.json({ ok: false, error: "The URL format is invalid." }, { status: 400 });
    }

    if (
      parsed.protocol !== "https:" ||
      !allowedHosts.has(parsed.hostname.toLowerCase()) ||
      parsed.username || parsed.password ||
      parsed.pathname === "/" ||
      parsed.port
    ) {
      return NextResponse.json({ ok: false, error: "Enter a full HTTPS clip link from kick.com." }, { status: 400 });
    }

    // No scraping or fabricated media URLs: send the viewer to Kick's own clip page.
    return NextResponse.json({
      ok: true,
      clipUrl: parsed.toString(),
      message: "Open the clip on Kick and use Kick's Download button to save the MP4."
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
