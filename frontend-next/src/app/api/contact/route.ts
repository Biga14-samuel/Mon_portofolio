import { z } from 'zod';
import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional(), // Honeypot anti-spam
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: 'INVALID_JSON' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: 'VALIDATION_ERROR' },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json(
      { ok: false, code: 'SPAM_DETECTED' },
      { status: 400 }
    );
  }

  try {
    const sql = getDb();
    await sql`
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (${parsed.data.name}, ${parsed.data.email}, ${parsed.data.subject}, ${parsed.data.message})
    `;
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, code: 'DB_ERROR' },
      { status: 500 }
    );
  }
}
