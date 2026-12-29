import { z } from 'zod';

const enquirySchema = z.object({
  customerName: z.string().trim().min(2).max(80),
  businessName: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  websiteType: z.enum([
    'Business Website',
    'E-Commerce Store',
    'Management Portal / CRM',
    'Custom Web Application',
  ]),
  projectDescription: z.string().trim().min(15).max(2000),
  budget: z.string().trim().max(60).optional(),
  websiteHoneypot: z.string().max(0).optional(),
});

const rateLimitMap = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

function sanitize(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

export interface EnquiryResponse {
  status: number;
  body: { ok?: boolean; message?: string; error?: string };
}

export async function handleEnquiryRequest(
  rawBody: unknown,
  clientIp: string
): Promise<EnquiryResponse> {
  const now = Date.now();

  // Rate limiting: max 5 requests per 10 minutes per IP
  const windowMs = 10 * 60 * 1000;
  const timestamps = (rateLimitMap.get(clientIp) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= 5) {
    return {
      status: 429,
      body: { error: 'Too many requests. Please wait a few minutes before submitting again.' },
    };
  }
  timestamps.push(now);
  rateLimitMap.set(clientIp, timestamps);

  // Zod server-side validation
  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: { error: parsed.error.issues[0]?.message || 'Invalid enquiry fields.' },
    };
  }

  // Honeypot spam check
  if (parsed.data.websiteHoneypot && parsed.data.websiteHoneypot.length > 0) {
    return { status: 400, body: { error: 'Submission rejected.' } };
  }

  const cleanData = {
    customerName: sanitize(parsed.data.customerName),
    businessName: sanitize(parsed.data.businessName),
    email: sanitize(parsed.data.email),
    websiteType: parsed.data.websiteType,
    projectDescription: sanitize(parsed.data.projectDescription),
    budget: parsed.data.budget ? sanitize(parsed.data.budget) : 'Not specified',
  };

  // Duplicate submission prevention (within 5 minutes)
  const dedupeKey = `${cleanData.email.toLowerCase()}::${cleanData.projectDescription.slice(0, 80)}`;
  const lastSeen = recentSubmissions.get(dedupeKey);
  if (lastSeen && now - lastSeen < 5 * 60 * 1000) {
    return {
      status: 409,
      body: { error: 'Duplicate enquiry detected. Your previous submission was already received.' },
    };
  }

  // Real email/webhook delivery using secure environment variables
  const resendApiKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const receiverEmail = process.env.ENQUIRY_TO_EMAIL || 'karthikkumar2630@gmail.com';

  if (resendApiKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: "Developer's House <onboarding@resend.dev>",
        to: [receiverEmail],
        reply_to: cleanData.email,
        subject: `New Project Enquiry: ${cleanData.businessName} (${cleanData.websiteType})`,
        text: [
          `Customer: ${cleanData.customerName}`,
          `Business: ${cleanData.businessName}`,
          `Email: ${cleanData.email}`,
          `Website Type: ${cleanData.websiteType}`,
          `Budget: ${cleanData.budget}`,
          '',
          'Project Description:',
          cleanData.projectDescription,
        ].join('\n'),
      }),
    });

    if (!res.ok) {
      return {
        status: 502,
        body: { error: 'Email service returned an error. Please try again later.' },
      };
    }

    recentSubmissions.set(dedupeKey, now);
    return { status: 200, body: { ok: true, message: 'Enquiry sent! Karthik will reply soon.' } };
  }

  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(cleanData),
    });

    if (!res.ok) {
      return {
        status: 502,
        body: { error: 'Enquiry webhook failed to accept the submission.' },
      };
    }

    recentSubmissions.set(dedupeKey, now);
    return { status: 200, body: { ok: true, message: 'Enquiry sent! Karthik will reply soon.' } };
  }

  // Never fake a successful submission when no backend delivery credential is configured
  return {
    status: 503,
    body: {
      error:
        'Enquiry server validated your form, but no email delivery credential (RESEND_API_KEY or ENQUIRY_WEBHOOK_URL) is configured in .env yet.',
    },
  };
}
