import { NextRequest, NextResponse } from 'next/server';
import { updateOrderStatus, getOrder } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { ORDER_STATUSES } from '@/types';

type Params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const order = await getOrder(id);
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  return NextResponse.json({ order });
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const status = typeof body.status === 'string' ? body.status : '';
  if (!ORDER_STATUSES.includes(status as any)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  await updateOrderStatus(id, status);
  return NextResponse.json({ ok: true });
}
