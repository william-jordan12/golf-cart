import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { getSession } from '@/lib/auth';
import { saveImage } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const dataUrl = typeof body.dataUrl === 'string' ? body.dataUrl : '';
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) {
    return NextResponse.json({ error: 'Invalid image data' }, { status: 400 });
  }

  const mime = match[1];
  const base64 = match[2];
  if (base64.length > 8 * 1024 * 1024) {
    return NextResponse.json({ error: 'Image too large (max 8MB)' }, { status: 413 });
  }

  const id = `img_${randomUUID().replace(/-/g, '').slice(0, 16)}`;
  await saveImage(id, base64, mime);
  return NextResponse.json({ ok: true, url: `/api/images/${id}` });
}
