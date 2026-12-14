import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type')?.trim();

  try {
    const sql = getDb();
    const rows = type
      ? await sql`
          SELECT id, type, title, subtitle, category, description, image_url,
                 github_url, demo_url, featured, created_at
          FROM items
          WHERE type = ${type}
          ORDER BY featured DESC, created_at DESC
        `
      : await sql`
          SELECT id, type, title, subtitle, category, description, image_url,
                 github_url, demo_url, featured, created_at
          FROM items
          ORDER BY featured DESC, created_at DESC
        `;
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}
