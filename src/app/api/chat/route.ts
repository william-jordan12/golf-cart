import { NextRequest, NextResponse } from 'next/server';
import { createChatMessage } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  let body: any = {};
  try {
    body = await req.json();
  } catch {}

  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 1000) : '';
  if (!message) {
    return NextResponse.json({ ok: false, error: 'missing message' }, { status: 400 });
  }

  const page = typeof body.page === 'string' ? body.page.slice(0, 200) : '';
  const name = typeof body.name === 'string' ? body.name.slice(0, 100) : '';
  const email = typeof body.email === 'string' ? body.email.slice(0, 200) : '';

  try {
    await createChatMessage({ message, page, name, email });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('createChatMessage failed:', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
