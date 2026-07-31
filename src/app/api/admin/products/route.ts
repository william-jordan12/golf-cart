import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getProducts, createProduct, createCategory } from '@/lib/db';
import { buildProductFromForm } from '@/lib/product-form';

export const runtime = 'nodejs';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const products = await getProducts();
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.name || !body.model) {
    return NextResponse.json({ error: 'Name and model are required' }, { status: 400 });
  }

  try {
    const product = buildProductFromForm(body);
    if (body.category && body.category.trim()) {
      await createCategory(body.category.trim());
    }
    await createProduct(product);
    return NextResponse.json({ ok: true, id: product.id });
  } catch (err: any) {
    if (err?.code === '23505') {
      return NextResponse.json({ error: `A product with this model already exists (${body.model}).` }, { status: 409 });
    }
    return NextResponse.json({ error: 'Failed to save product' }, { status: 500 });
  }
}
