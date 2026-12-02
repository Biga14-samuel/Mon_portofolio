import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const sql = getDb();
    const result = await sql`SELECT 1 AS ok`;
    return NextResponse.json({
      status: 'ok',
      postgres: result[0]?.ok === 1,
    });
  } catch {
    return NextResponse.json(
      { status: 'error', code: 'DB_UNAVAILABLE' },
      { status: 500 }
    );
  }
}
