'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCart, cartTotal, removeFromCart } from '@/lib/cart';

export default function CheckoutForm({ locale, d }) {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', note: '', ref: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState(null);
  useEffect(() => setItems(getCart()), []);
  const total = cartTotal(items);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const clearCart = () => { getCart().forEach((i) => removeFromCart(i.slug)); };

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!items.length) return setError(locale === 'ar' ? 'السلة فاضية.' : 'Your cart is empty.');
    if (!form.name || !form.phone || !form.address) return setError(locale === 'ar' ? 'اكمل البيانات المطلوبة.' : 'Fill the required fields.');
    setBusy(true);
    try {
      // Only items, quantity and amount go to the server. The transfer reference,
      // name, phone, address and note stay in this browser.
      // Name, phone, address and note stay in this browser and go to the owner
      // privately on WhatsApp.
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, items, total }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'failed');
      const lines = [
        `${d.order.number}: ${json.id}`,
        ...items.map((i) => `- ${locale === 'ar' ? i.nameAr || i.name : i.name} x ${i.qty} = ${i.price * i.qty} EGP`),
        `${d.cart.total}: ${total} EGP`,
        `${d.checkout.name}: ${form.name}`,
        `${d.checkout.phone}: ${form.phone}`,
        `${d.checkout.address}: ${form.address}${form.city ? ', ' + form.city : ''}`,
        form.note ? `${d.checkout.note}: ${form.note}` : '',
        form.ref ? `${d.checkout.ref}: ${form.ref}` : '',
      ].filter(Boolean);
      clearCart();
      setBusy(false);
      setPlaced({ id: json.id, wa: `https://wa.me/201203151804?text=${encodeURIComponent(lines.join('\n'))}` });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (placed) {
    return (
      <div className="card" style={{ padding: 22, marginTop: 18, maxWidth: 620 }}>
        <h2 style={{ fontSize: 20, marginBottom: 8 }}>{d.checkout.waTitle}</h2>
        <p style={{ color: 'var(--ink-2)', fontSize: 14.5, marginBottom: 16 }}>{d.checkout.waBody}</p>
        <a className="btn primary" href={placed.wa} target="_blank" rel="noopener">{d.checkout.waBtn}</a>
        <p style={{ marginTop: 16, fontSize: 13.5 }} className="muted">
          {d.order.number}: <strong dir="ltr">{placed.id}</strong>
        </p>
        <a href={`/${locale}/order/${placed.id}`} style={{ fontSize: 14 }}>{d.checkout.waOrder}</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="pdp" style={{ gridTemplateColumns: '1.2fr .8fr' }}>
      <div>
        <p className="notice" style={{ marginBottom: 18 }}>{d.checkout.demo}</p>
        <div className="field"><label>{d.checkout.name}</label><input value={form.name} onChange={set('name')} required /></div>
        <div className="field"><label>{d.checkout.phone}</label><input value={form.phone} onChange={set('phone')} inputMode="tel" required /></div>
        <div className="field"><label>{d.checkout.address}</label><textarea rows="2" value={form.address} onChange={set('address')} required /></div>
        <div className="field"><label>{d.checkout.city}</label><input value={form.city} onChange={set('city')} /></div>
        <div className="field"><label>{d.checkout.note}</label><textarea rows="2" value={form.note} onChange={set('note')} /></div>
        <div className="field"><label>{d.checkout.ref}</label><input value={form.ref} onChange={set('ref')} placeholder="Vodafone Cash / InstaPay" /></div>
        {error ? <p className="err">{error}</p> : null}
        <button className="btn primary" disabled={busy} type="submit">{busy ? '…' : d.checkout.submit}</button>
      </div>
      <aside className="card" style={{ padding: 18, height: 'fit-content' }}>
        <h3 style={{ fontSize: 16, marginBottom: 10 }}>{d.checkout.payTitle}</h3>
        <p style={{ color: 'var(--ink-2)', fontSize: 14 }}>{d.checkout.payBody}</p>
        <p style={{ margin: '14px 0', fontSize: 22, fontWeight: 700, letterSpacing: '.02em' }} dir="ltr">01203151804</p>
        <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }}>
          {items.map((i) => (
            <div key={i.slug} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: 'var(--ink-2)' }}>
              <span>{locale === 'ar' ? i.nameAr : i.name} × {i.qty}</span><span>{i.price * i.qty} EGP</span>
            </div>
          ))}
          <div className="total"><span>{d.cart.total}</span><span>{new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG').format(total)} EGP</span></div>
        </div>
      </aside>
    </form>
  );
}
