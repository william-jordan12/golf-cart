import { NextRequest, NextResponse } from 'next/server';
import { recordVisit } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  let body: any = {};
  try {
    body = await req.json();
  } catch {}

  const path = typeof body.path === 'string' && body.path.startsWith('/') ? body.path.slice(0, 200) : '/';
  const referrer = typeof body.referrer === 'string' ? body.referrer.slice(0, 500) : '';
  const sessionId = typeof body.sessionId === 'string' ? body.sessionId.slice(0, 64) : '';

  if (!sessionId) {
    return NextResponse.json({ ok: false, error: 'missing sessionId' }, { status: 400 });
  }

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 64) || '';
  const userAgent = (req.headers.get('user-agent') || '').slice(0, 500);

  try {
    const created = await recordVisit({ path, referrer, sessionId, ip, userAgent });
    return NextResponse.json({ ok: true, created });
  } catch (err) {
    console.error('recordVisit failed:', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
