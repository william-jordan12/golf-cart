import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getProduct, updateProduct, deleteProduct, createCategory } from '@/lib/db';
import { buildProductFromForm } from '@/lib/product-form';

export const runtime = 'nodejs';

type Context = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PUT(req: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  if (!body.name || !body.model) {
    return NextResponse.json({ error: 'Name and model are required' }, { status: 400 });
  }

  try {
    const product = buildProductFromForm(body, id);
    if (body.category && body.category.trim()) {
      await createCategory(body.category.trim());
    }
    await updateProduct(id, product);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    if (err?.code === '23505') {
      return NextResponse.json({ error: `A product with this model already exists (${body.model}).` }, { status: 409 });
    }
    return NextResponse.json({ error: 'Failed to save product' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  await deleteProduct(id);
  return NextResponse.json({ ok: true });
}
