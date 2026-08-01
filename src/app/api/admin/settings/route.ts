import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getSettingsMap, updateSettings } from '@/lib/db';

export const runtime = 'nodejs';

const ALLOWED_KEYS = [
  'siteName',
  'email',
  'phone',
  'whatsappNumber',
  'whatsappText',
  'address',
  'facebook',
  'linkedin',
  'visitorNotifications',
];

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const settings = await getSettingsMap();
  return NextResponse.json({ settings });
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const entries: Record<string, string> = {};
  for (const key of ALLOWED_KEYS) {
    if (key in body) {
      entries[key] = String(body[key] ?? '').trim();
    }
  }

  await updateSettings(entries);
  return NextResponse.json({ ok: true });
}
