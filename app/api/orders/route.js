import { NextResponse } from 'next/server';
import { getOrders, saveOrders } from '@/lib/store';

export const dynamic = 'force-dynamic';

// Privacy: nothing the customer types into the form reaches this endpoint.
// The browser sends only what the shop needs to fulfil the order: items,
// quantity, amount, transfer reference. Name, phone and address stay in the
// browser and go to the owner privately on WhatsApp.
export async function POST(req) {
  try {
    const body = await req.json();
    const items = Array.isArray(body.items) ? body.items : [];
    if (!items.length) {
      return NextResponse.json({ error: 'no items' }, { status: 400 });
    }
    const orders = await getOrders();
    const id = `QH-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;
    const clean = items.map((i) => ({
      slug: String(i.slug || '').slice(0, 80),
      name: String(i.name || '').slice(0, 120),
      nameAr: String(i.nameAr || '').slice(0, 120),
      price: Number(i.price) || 0,
      qty: Number(i.qty) || 1,
    }));
    const order = {
      id,
      createdAt: new Date().toISOString(),
      items: clean,
      qty: clean.reduce((n, i) => n + i.qty, 0),
      total: Number(body.total) || clean.reduce((s, i) => s + i.price * i.qty, 0),
      reference: String(body.reference || '').slice(0, 80),
      method: 'manual-transfer',
      status: 'pending',
    };
    orders.unshift(order);
    await saveOrders(orders, `order ${id}`);
    return NextResponse.json({ id, ok: true });
  } catch (err) {
    console.error('[orders]', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(req) {
  const id = new URL(req.url).searchParams.get('id');
  const orders = await getOrders();
  const found = id ? orders.find((o) => o.id === id) : null;
  if (!found) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(found);
}
