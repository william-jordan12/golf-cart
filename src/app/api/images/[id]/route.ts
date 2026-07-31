import { NextResponse } from 'next/server';
import { getImage } from '@/lib/db';

export const runtime = 'nodejs';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const image = await getImage(id);
  if (!image) return new NextResponse('Not found', { status: 404 });

  const buffer = Buffer.from(image.data, 'base64');
  return new NextResponse(buffer, {
    headers: {
      'Content-Type': image.mime,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Length': String(buffer.length),
    },
  });
}
