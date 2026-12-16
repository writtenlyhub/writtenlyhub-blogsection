import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const rawWebsite = typeof body?.website === 'string' ? body.website.trim() : '';

    if (!rawWebsite) {
      return NextResponse.json(
        { error: 'Please enter your website domain or URL.' },
        { status: 400 }
      );
    }

    const normalized = /^https?:\/\//i.test(rawWebsite)
      ? rawWebsite
      : `https://${rawWebsite}`;

    let hostname = '';
    try {
      const parsed = new URL(normalized);
      hostname = parsed.hostname;
    } catch {
      return NextResponse.json(
        { error: 'Please enter a valid website domain (e.g. yourcompany.com).' },
        { status: 400 }
      );
    }

    if (!hostname || !hostname.includes('.')) {
      return NextResponse.json(
        { error: 'Please enter a valid website domain (e.g. yourcompany.com).' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      website: hostname,
      message: `Snapshot queued for ${hostname}. Our team will review your visibility across ChatGPT, Gemini, and Perplexity within 48 hours.`,
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to submit your request right now. Please try again.' },
      { status: 500 }
    );
  }
}
