export interface SendBrevoEmailOptions {
  to: Array<{ email: string; name?: string }>;
  subject: string;
  htmlContent: string;
  textContent?: string;
  replyTo?: { email: string; name?: string };
  senderName?: string;
  senderEmail?: string;
}

export interface SendBrevoEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Sends a transactional email via the Brevo v3 SMTP/Email REST API.
 * Keeps BREVO_API_KEY strictly on the server.
 */
export async function sendBrevoEmail(
  options: SendBrevoEmailOptions
): Promise<SendBrevoEmailResult> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    console.error('[Brevo] BREVO_API_KEY is not configured on the server.');
    return { success: false, error: 'Email service is not configured.' };
  }

  const senderEmail =
    options.senderEmail || process.env.EMAIL_FROM || 'vrsdevblog@gmail.com';
  const senderName = options.senderName || 'WrittenlyHub';

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: options.to,
        ...(options.replyTo ? { replyTo: options.replyTo } : {}),
        subject: options.subject,
        htmlContent: options.htmlContent,
        ...(options.textContent ? { textContent: options.textContent } : {}),
      }),
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(`[Brevo] API error (${response.status}):`, errorText);
      return {
        success: false,
        error: `Brevo API responded with status ${response.status}`,
      };
    }

    const data = (await response.json().catch(() => ({}))) as { messageId?: string };
    return { success: true, messageId: data.messageId };
  } catch (error) {
    console.error('[Brevo] Network exception while sending email:', error);
    return { success: false, error: 'Network error communicating with Brevo.' };
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
