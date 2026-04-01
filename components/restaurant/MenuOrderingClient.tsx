"use client";

import { useMemo, useState, useTransition } from "react";
import { getRestaurantContent } from "@/lib/restaurantContent";

type CartItem = {
  key: string;
  name: string;
  price: number;
  quantity: number;
};

const ui = {
  fa: {
    orderTitle: "سفارش آنلاین",
    orderSubtitle: "حالا می توانید از داخل منو آیتم اضافه کنید و سفارش را در Supabase ثبت کنید.",
    add: "افزودن",
    cart: "سبد سفارش",
    empty: "هنوز آیتمی انتخاب نشده است.",
    name: "نام مشتری",
    phone: "شماره تماس",
    type: "نوع سفارش",
    payment: "روش پرداخت",
    address: "آدرس تحویل",
    notes: "یادداشت سفارش",
    submit: "ثبت سفارش",
    loading: "در حال ثبت...",
    success: "سفارش با موفقیت ثبت شد.",
    error: "ثبت سفارش انجام نشد.",
    pickup: "حضوری",
    delivery: "ارسال",
    dineIn: "سرو در محل",
    online: "آنلاین",
    cash: "نقدی",
    total: "جمع کل",
  },
  en: {
    orderTitle: "Online Ordering",
    orderSubtitle: "Guests can now add items from the menu and submit an order into Supabase.",
    add: "Add",
    cart: "Order Cart",
    empty: "No items selected yet.",
    name: "Customer name",
    phone: "Phone number",
    type: "Order type",
    payment: "Payment method",
    address: "Delivery address",
    notes: "Order notes",
    submit: "Place Order",
    loading: "Submitting...",
    success: "Order saved successfully.",
    error: "Order failed.",
    pickup: "Pickup",
    delivery: "Delivery",
    dineIn: "Dine in",
    online: "Online",
    cash: "Cash",
    total: "Total",
  },
  de: {
    orderTitle: "Online-Bestellung",
    orderSubtitle: "Gaste konnen jetzt Artikel aus der Karte auswahlen und die Bestellung in Supabase speichern.",
    add: "Hinzufugen",
    cart: "Warenkorb",
    empty: "Noch keine Artikel ausgewahlt.",
    name: "Kundenname",
    phone: "Telefonnummer",
    type: "Bestellart",
    payment: "Zahlungsart",
    address: "Lieferadresse",
    notes: "Bestellnotizen",
    submit: "Bestellung absenden",
    loading: "Wird gesendet...",
    success: "Bestellung wurde gespeichert.",
    error: "Bestellung fehlgeschlagen.",
    pickup: "Abholung",
    delivery: "Lieferung",
    dineIn: "Vor Ort",
    online: "Online",
    cash: "Bar",
    total: "Gesamt",
  },
} as const;

export default function MenuOrderingClient({ lang }: { lang: string }) {
  const content = getRestaurantContent(lang);
  const t = useMemo(() => ui[(lang as "fa" | "en" | "de") ?? "en"] ?? ui.en, [lang]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [order, setOrder] = useState({
    customerName: "",
    phone: "",
    orderType: "pickup",
    paymentMethod: "online",
    deliveryAddress: "",
    notes: "",
  });

  const addItem = (name: string, priceText: string) => {
    const price = Number(priceText.replace("€", ""));
    setCart((current) => {
      const existing = current.find((item) => item.name === name);
      if (!existing) {
        return [...current, { key: `${name}-${price}`, name, price, quantity: 1 }];
      }
      return current.map((item) =>
        item.name === name ? { ...item, quantity: item.quantity + 1 } : item
      );
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((current) =>
      current
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const submitOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setError(null);

    if (cart.length === 0) {
      setError(t.empty);
      return;
    }

    startTransition(async () => {
      const response = await fetch("/api/restaurant/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...order,
          items: cart,
        }),
      });

      const payload = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        setError(payload?.message ?? t.error);
        return;
      }

      setMessage(payload?.message ?? t.success);
      setCart([]);
      setOrder({
        customerName: "",
        phone: "",
        orderType: "pickup",
        paymentMethod: "online",
        deliveryAddress: "",
        notes: "",
      });
    });
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6 lg:grid-cols-2">
          {content.menuSections.map((section) => (
            <article key={section.title} className="page-card p-6 lg:col-span-1">
              <h2 className="font-display text-4xl text-stone-950">{section.title}</h2>
              <p className="mt-2 text-sm leading-7 text-stone-500">{section.description}</p>
              <div className="mt-5 space-y-4">
                {section.items.map((item) => (
                  <div key={item.name} className="rounded-2xl border border-stone-200 bg-white/65 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-stone-900">{item.name}</div>
                        <p className="mt-1 text-sm leading-6 text-stone-600">{item.description}</p>
                      </div>
                      <span className="font-semibold text-[var(--primary)]">{item.price}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {item.tags?.map((tag) => (
                          <span key={tag} className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button type="button" onClick={() => addItem(item.name, item.price)} className="rounded-xl bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800">
                        {t.add}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <aside className="page-card h-fit p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-4xl text-stone-950">{t.orderTitle}</h2>
          <p className="mt-2 text-sm leading-7 text-stone-600">{t.orderSubtitle}</p>

          <div className="mt-6 rounded-2xl border border-stone-200 bg-white/65 p-4">
            <div className="mb-3 text-sm font-semibold text-stone-900">{t.cart}</div>
            <div className="space-y-3">
              {cart.length === 0 ? <p className="text-sm text-stone-500">{t.empty}</p> : null}
              {cart.map((item) => (
                <div key={item.key} className="rounded-2xl border border-stone-200 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-medium text-stone-900">{item.name}</div>
                      <div className="text-sm text-stone-500">€{(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => updateQuantity(item.key, -1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-700">-</button>
                      <span className="min-w-6 text-center text-sm font-semibold">{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.key, 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-700">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-4 text-sm font-semibold text-stone-900">
              <span>{t.total}</span>
              <span>€{total.toFixed(2)}</span>
            </div>
          </div>

          <form onSubmit={submitOrder} className="mt-6 space-y-3">
            <input className="w-full rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--primary)]" placeholder={t.name} value={order.customerName} onChange={(event) => setOrder((current) => ({ ...current, customerName: event.target.value }))} required />
            <input className="w-full rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--primary)]" placeholder={t.phone} value={order.phone} onChange={(event) => setOrder((current) => ({ ...current, phone: event.target.value }))} required />
            <select className="w-full rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--primary)]" value={order.orderType} onChange={(event) => setOrder((current) => ({ ...current, orderType: event.target.value }))}>
              <option value="pickup">{t.pickup}</option>
              <option value="delivery">{t.delivery}</option>
              <option value="dine_in">{t.dineIn}</option>
            </select>
            <select className="w-full rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--primary)]" value={order.paymentMethod} onChange={(event) => setOrder((current) => ({ ...current, paymentMethod: event.target.value }))}>
              <option value="online">{t.online}</option>
              <option value="cash">{t.cash}</option>
            </select>
            <textarea className="min-h-24 w-full rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--primary)]" placeholder={t.address} value={order.deliveryAddress} onChange={(event) => setOrder((current) => ({ ...current, deliveryAddress: event.target.value }))} />
            <textarea className="min-h-24 w-full rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[var(--primary)]" placeholder={t.notes} value={order.notes} onChange={(event) => setOrder((current) => ({ ...current, notes: event.target.value }))} />
            <button type="submit" disabled={isPending} className="w-full rounded-2xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)] disabled:cursor-wait disabled:opacity-70">
              {isPending ? t.loading : t.submit}
            </button>
          </form>

          {message ? <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p> : null}
          {error ? <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
        </aside>
      </div>
    </div>
  );
}
