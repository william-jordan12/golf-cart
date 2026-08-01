import { NextRequest, NextResponse } from 'next/server';
import { createOrder, getOrders, getProducts } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { computeOrderTotal, parsePrice } from '@/lib/pricing';
import { PAYMENT_METHODS, CONTACT_PREFERENCES, type OrderItem } from '@/types';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s\-().]{7,20}$/;

function makeOrderId(): string {
  return 'EV-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const errors: Record<string, string> = {};

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const shippingAddress = typeof body.shippingAddress === 'string' ? body.shippingAddress.trim() : '';
  const billingSameAsShipping = body.billingSameAsShipping === true;
  let billingAddress = billingSameAsShipping ? shippingAddress : (typeof body.billingAddress === 'string' ? body.billingAddress.trim() : '');
  const paymentMethod = typeof body.paymentMethod === 'string' ? body.paymentMethod.trim() : '';
  const contactPreference = typeof body.contactPreference === 'string' ? body.contactPreference.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';
  const items: OrderItem[] = Array.isArray(body.items) ? body.items : [];

  if (!fullName) errors.fullName = 'Full name is required';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address';
  if (!PHONE_RE.test(phone)) errors.phone = 'Please enter a valid phone number';
  if (!shippingAddress) errors.shippingAddress = 'Shipping address is required';
  if (!billingSameAsShipping && !billingAddress) errors.billingAddress = 'Billing address is required';
  if (!PAYMENT_METHODS.includes(paymentMethod as any)) errors.paymentMethod = 'Please select a payment method';
  if (!CONTACT_PREFERENCES.includes(contactPreference as any)) errors.contactPreference = 'Please select a contact preference';
  if (items.length === 0) errors.items = 'Your cart is empty';

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 });
  }

  if (billingSameAsShipping) billingAddress = shippingAddress;

  const order = {
    id: makeOrderId(),
    items,
    fullName,
    email,
    phone,
    shippingAddress,
    billingAddress,
    paymentMethod,
    contactPreference,
    notes,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  await createOrder(order);

  let lineItems: { name: string; model: string; quantity: number; price: number | null }[] = [];
  let total: number | null = null;
  try {
    const products = await getProducts();
    const priceById = new Map(products.map((p) => [p.id, parsePrice(p.price)]));
    lineItems = items.map((item) => ({
      name: item.name,
      model: item.model,
      quantity: item.quantity,
      price: priceById.get(item.productId) ?? null,
    }));
    total = computeOrderTotal(lineItems.map((li) => (li.price === null ? null : li.price * li.quantity)));
  } catch (e) {
    console.error('Failed to compute order total:', e);
  }

  return NextResponse.json(
    { ok: true, order: { id: order.id, items: order.items, paymentMethod, contactPreference }, lineItems, total },
    { status: 201 }
  );
}

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const orders = await getOrders();
  return NextResponse.json({ orders });
}
