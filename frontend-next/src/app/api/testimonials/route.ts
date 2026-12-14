import { z } from 'zod';
import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

const testimonialSchema = z.object({
  client_name: z.string().trim().min(2).max(100),
  client_company: z.string().trim().max(120).optional().default(''),
  linkedin_url: z.string().trim().url().max(255).optional().or(z.literal('')),
  content: z.string().trim().min(10).max(1500),
});

export async function GET() {
  try {
    const sql = getDb();
    const rows = await sql`
      SELECT id, client_name, client_company, linkedin_url, content, is_visible, created_at
      FROM testimonials
      WHERE is_visible = true
      ORDER BY created_at DESC
    `;
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: 'INVALID_JSON' }, { status: 400 });
  }

  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, code: 'VALIDATION_ERROR' }, { status: 400 });
  }

  try {
    const sql = getDb();
    await sql`
      INSERT INTO testimonials (client_name, client_company, linkedin_url, content, is_visible)
      VALUES (
        ${parsed.data.client_name},
        ${parsed.data.client_company || null},
        ${parsed.data.linkedin_url || null},
        ${parsed.data.content},
        false
      )
    `;
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, code: 'DB_ERROR' }, { status: 500 });
  }
}
