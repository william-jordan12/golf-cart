import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
  clearNotifications,
} from '@/lib/db';

export const runtime = 'nodejs';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const data = await getNotifications();
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (body.markAllRead) {
    await markAllNotificationsRead();
  } else if (typeof body.id === 'number') {
    await markNotificationRead(body.id);
  } else {
    return NextResponse.json({ error: 'Missing id or markAllRead' }, { status: 400 });
  }

  const data = await getNotifications();
  return NextResponse.json(data);
}

export async function DELETE(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (body.clearAll) {
    await clearNotifications();
  } else if (typeof body.id === 'number') {
    await deleteNotification(body.id);
  } else {
    return NextResponse.json({ error: 'Missing id or clearAll' }, { status: 400 });
  }

  const data = await getNotifications();
  return NextResponse.json(data);
}
