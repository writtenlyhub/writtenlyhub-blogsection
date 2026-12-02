'use server';

import { headers } from 'next/headers';
import { verifyRecaptchaToken } from '@/lib/recaptcha/verify';
import { sendBrevoEmail, escapeHtml } from '@/lib/email/sendBrevoEmail';

interface ActionResult {
  success: boolean;
  message: string;
}

export async function submitContactForm(formData: FormData): Promise<ActionResult> {
  const name = (formData.get('name_and_company') as string)?.trim();
  const email = (formData.get('email') as string)?.trim();
  const phone = (formData.get('phone') as string)?.trim();
  const projectDescription = (formData.get('project_description') as string)?.trim();
  const recaptchaToken = (formData.get('g-recaptcha-response') as string)?.trim();

  // 1. Server-side security verification: reCAPTCHA Enterprise verification
  let remoteIp: string | undefined;
  try {
    const headersList = await headers();
    remoteIp = headersList.get('x-forwarded-for')?.split(',')[0]?.trim();
  } catch {
    // Non-critical if headers lookup fails in test or static contexts
  }

  const captchaResult = await verifyRecaptchaToken(recaptchaToken, {
    remoteIp,
    expectedAction: 'contact',
    siteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
  });

  if (!captchaResult.success) {
    // Abort processing immediately: no email, no notification, no processing
    return {
      success: false,
      message: captchaResult.message,
    };
  }

  // 2. Field-level validation
  if (!name || name.length < 2) {
    return { success: false, message: 'Please enter your name and company.' };
  }

  if (!email || !email.includes('@') || !email.includes('.')) {
    return { success: false, message: 'Please enter a valid email address.' };
  }

  if (!projectDescription || projectDescription.length < 20) {
    return {
      success: false,
      message: 'Please describe your project in at least 20 characters.',
    };
  }

  // 3. Send verified contact enquiry via Brevo
  const recipientEmail = process.env.CONTACT_TO_EMAIL || 'services@writtenlyhub.com';
  const submittedAt = new Date().toISOString();

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; color: #0b1b36; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="margin: 0 0 16px; color: #0b1b36;">New Contact Form Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; font-weight: 600; width: 160px; color: #475569;">Name &amp; Company:</td>
          <td style="padding: 8px 0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600; color: #475569;">Email:</td>
          <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #ea580c;">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600; color: #475569;">Phone:</td>
          <td style="padding: 8px 0;">${escapeHtml(phone || 'Not provided')}</td>
        </tr>
      </table>
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #ea580c;">
        <p style="margin: 0 0 8px; font-weight: 600; color: #475569;">Project Description:</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(projectDescription)}</p>
      </div>
      <p style="margin: 20px 0 0; font-size: 12px; color: #64748b;">
        Verified via Google reCAPTCHA v3 (score: ${captchaResult.score ?? 'N/A'}, host: ${escapeHtml(captchaResult.hostname || 'unknown')}) at ${submittedAt}
      </p>
    </div>
  `;

  const emailResult = await sendBrevoEmail({
    to: [{ email: recipientEmail, name: 'WrittenlyHub Services' }],
    replyTo: { email, name },
    subject: `New Contact Enquiry from ${name}`,
    htmlContent,
    textContent: `Name & Company: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nProject Description:\n${projectDescription}`,
  });

  if (!emailResult.success) {
    console.error('[Contact Form] Failed to deliver enquiry email:', emailResult.error);
    return {
      success: false,
      message:
        'We could not deliver your message right now. Please email us directly at services@writtenlyhub.com.',
    };
  }

  console.log('[Contact Form Submission - Verified & Emailed]', {
    name,
    email,
    phone: phone || 'Not provided',
    hostname: captchaResult.hostname || 'localhost',
    score: captchaResult.score,
    messageId: emailResult.messageId,
    submittedAt,
  });

  return {
    success: true,
    message:
      "Thank you! We've received your message and will get back to you within 24 hours.",
  };
}
