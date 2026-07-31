import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getCategories, createCategory } from '@/lib/db';

export const runtime = 'nodejs';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const categories = await getCategories();
  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const name = String(body.name || '').trim();
  if (!name) {
    return NextResponse.json({ error: 'Category name is required' }, { status: 400 });
  }

  try {
    await createCategory(name);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    if (err?.code === '23505') {
      return NextResponse.json({ error: 'This category already exists' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Failed to save category' }, { status: 500 });
  }
}
