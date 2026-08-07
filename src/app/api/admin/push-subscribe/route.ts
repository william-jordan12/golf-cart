import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { savePushSubscription, removePushSubscription } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim().slice(0, 500) : '';
  const keys = body.keys && typeof body.keys === 'object' ? body.keys : {};

  if (!endpoint || !keys.p256dh || !keys.auth) {
    return NextResponse.json({ error: 'Invalid subscription' }, { status: 400 });
  }

  await savePushSubscription(
    endpoint,
    { p256dh: String(keys.p256dh), auth: String(keys.auth) },
    session.username
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim().slice(0, 500) : '';
  if (!endpoint) return NextResponse.json({ error: 'Missing endpoint' }, { status: 400 });

  await removePushSubscription(endpoint);
  return NextResponse.json({ ok: true });
}
