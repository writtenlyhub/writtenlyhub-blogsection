import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const portfolioUrl = typeof body?.portfolioUrl === 'string' ? body.portfolioUrl.trim() : '';
    const pitch = typeof body?.pitch === 'string' ? body.pitch.trim() : '';

    if (!fullName || !email || !phone || !portfolioUrl || !pitch) {
      return NextResponse.json(
        { error: 'Please fill in all required fields before sending your application.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Application received! A real person on our team will review it within two weeks.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
