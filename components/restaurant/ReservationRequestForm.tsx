"use client";

import { useMemo, useState, useTransition } from "react";

const labels = {
  fa: {
    title: "فرم رزرو میز",
    subtitle: "این فرم حالا واقعاً درخواست رزرو را در Supabase ثبت می کند.",
    name: "نام و نام خانوادگی",
    phone: "شماره موبایل",
    email: "ایمیل",
    guests: "تعداد نفرات",
    date: "تاریخ",
    time: "ساعت",
    occasion: "مناسبت",
    notes: "یادداشت یا آلرژی غذایی",
    submit: "ثبت درخواست رزرو",
    loading: "در حال ثبت...",
    success: "درخواست رزرو ثبت شد و در دیتابیس ذخیره شد.",
    error: "ثبت رزرو انجام نشد.",
  },
  en: {
    title: "Reservation Request",
    subtitle: "This form now writes reservation requests into Supabase.",
    name: "Full name",
    phone: "Mobile number",
    email: "Email",
    guests: "Guest count",
    date: "Date",
    time: "Time",
    occasion: "Occasion",
    notes: "Notes or dietary restrictions",
    submit: "Send Reservation Request",
    loading: "Submitting...",
    success: "Reservation request saved successfully.",
    error: "Reservation request failed.",
  },
  de: {
    title: "Reservierungsanfrage",
    subtitle: "Dieses Formular speichert Reservierungsanfragen jetzt in Supabase.",
    name: "Vollstandiger Name",
    phone: "Mobilnummer",
    email: "E-Mail",
    guests: "Personenzahl",
    date: "Datum",
    time: "Uhrzeit",
    occasion: "Anlass",
    notes: "Notizen oder Ernahrungswunsche",
    submit: "Reservierung senden",
    loading: "Wird gesendet...",
    success: "Reservierungsanfrage wurde gespeichert.",
    error: "Reservierung konnte nicht gespeichert werden.",
  },
} as const;

export default function ReservationRequestForm({ lang }: { lang: string }) {
  const t = useMemo(() => labels[(lang as "fa" | "en" | "de") ?? "en"] ?? labels.en, [lang]);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    guestCount: "2",
    reservationDate: "",
    reservationTime: "19:30",
    occasionType: "dinner",
    dietaryNotes: "",
    specialRequest: "",
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const response = await fetch("/api/restaurant/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        setError(payload?.message ?? t.error);
        return;
      }

      setMessage(payload?.message ?? t.success);
      setForm({
        fullName: "",
        phone: "",
        email: "",
        guestCount: "2",
        reservationDate: "",
        reservationTime: "19:30",
        occasionType: "dinner",
        dietaryNotes: "",
        specialRequest: "",
      });
    });
  };

  const inputClass =
    "rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-900 outline-none ring-0 transition placeholder:text-stone-400 focus:border-[var(--primary)]";

  return (
    <div className="page-card p-6 sm:p-8">
      <h2 className="font-display text-4xl text-stone-950">{t.title}</h2>
      <p className="mt-3 text-sm leading-7 text-stone-600">{t.subtitle}</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <input className={inputClass} placeholder={t.name} value={form.fullName} onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))} required />
        <input className={inputClass} placeholder={t.phone} value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} required />
        <input className={inputClass} placeholder={t.email} type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
        <input className={inputClass} placeholder={t.guests} type="number" min={1} max={20} value={form.guestCount} onChange={(event) => setForm((current) => ({ ...current, guestCount: event.target.value }))} required />
        <input className={inputClass} type="date" value={form.reservationDate} onChange={(event) => setForm((current) => ({ ...current, reservationDate: event.target.value }))} required />
        <input className={inputClass} type="time" value={form.reservationTime} onChange={(event) => setForm((current) => ({ ...current, reservationTime: event.target.value }))} required />
        <input className={inputClass} placeholder={t.occasion} value={form.occasionType} onChange={(event) => setForm((current) => ({ ...current, occasionType: event.target.value }))} />
        <input className={inputClass} placeholder={t.notes} value={form.dietaryNotes} onChange={(event) => setForm((current) => ({ ...current, dietaryNotes: event.target.value }))} />
        <textarea className={`${inputClass} sm:col-span-2 min-h-28 resize-y`} placeholder={t.notes} value={form.specialRequest} onChange={(event) => setForm((current) => ({ ...current, specialRequest: event.target.value }))} />
        <button type="submit" disabled={isPending} className="sm:col-span-2 rounded-2xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)] disabled:cursor-wait disabled:opacity-70">
          {isPending ? t.loading : t.submit}
        </button>
      </form>

      {message ? <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p> : null}
      {error ? <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
    </div>
  );
}
