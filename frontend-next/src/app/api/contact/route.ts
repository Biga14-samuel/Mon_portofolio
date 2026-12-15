import { z } from 'zod';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getDb } from '@/lib/db';

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100).optional().default('Visiteur'),
  email: z.string().trim().email().max(150),
  subject: z.string().trim().max(150).optional().default('Prise de contact Portfolio'),
  message: z.string().trim().min(3).max(3000),
  website: z.string().max(0).optional(),
});

async function sendViaSendGrid(
  fromEmail: string,
  toEmail: string,
  replyTo: string,
  subject: string,
  text: string
): Promise<boolean> {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) return false;
  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: toEmail }], subject }],
      from: { email: fromEmail },
      reply_to: { email: replyTo },
      content: [{ type: 'text/plain', value: text }],
    }),
    signal: AbortSignal.timeout(10000),
  });
  return res.ok;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: 'INVALID_JSON' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: 'VALIDATION_ERROR', detail: 'Vérifiez votre email et votre message.' },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: false, code: 'SPAM_DETECTED' }, { status: 400 });
  }

  const subject = parsed.data.subject || 'Nouveau message depuis votre portfolio';
  const textBody =
    `Nouveau message depuis votre portfolio\n\n` +
    `Nom / email: ${parsed.data.email}\n` +
    `Objet: ${subject}\n\n` +
    `${parsed.data.message}`;

  // Optional Neon DB log (never blocks email delivery)
  try {
    const sql = getDb();
    await sql`
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (${parsed.data.name}, ${parsed.data.email}, ${subject}, ${parsed.data.message})
    `;
  } catch {
    // Table may not exist yet; proceed with email delivery
  }

  const smtpHost = process.env.SMTP_SERVER || process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || '587');
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASSWORD;
  const recipient = process.env.SMTP_RECIPIENT || smtpUser;

  if (smtpUser && smtpPass && recipient) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: smtpUser,
        to: recipient,
        replyTo: parsed.data.email,
        subject,
        text: textBody,
      });
      return NextResponse.json({ ok: true }, { status: 202 });
    } catch {
      if (recipient && (await sendViaSendGrid(smtpUser, recipient, parsed.data.email, subject, textBody))) {
        return NextResponse.json({ ok: true }, { status: 202 });
      }
      return NextResponse.json(
        { ok: false, code: 'EMAIL_SEND_FAILED', detail: 'Échec de l’envoi SMTP.' },
        { status: 502 }
      );
    }
  }

  if (recipient && smtpUser && (await sendViaSendGrid(smtpUser, recipient, parsed.data.email, subject, textBody))) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  return NextResponse.json(
    {
      ok: false,
      code: 'SMTP_NOT_CONFIGURED',
      detail: 'Configuration SMTP manquante sur Vercel (SMTP_USER / SMTP_PASSWORD / SMTP_RECIPIENT).',
    },
    { status: 501 }
  );
}
