import { buildRestaurantSchema, getRestaurantContent } from "@/lib/restaurantContent";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const content = getRestaurantContent(lang);

  return (
    <main className="page-shell py-10 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildRestaurantSchema(lang)) }}
      />

      <section className="rounded-[2rem] bg-[linear-gradient(135deg,#1f1b16,#402b20,#9f3d2a)] px-6 py-10 text-white shadow-2xl sm:px-8 md:px-10">
        <h1 className="font-display text-5xl leading-none sm:text-6xl">{content.nav.contact}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">{content.contact.subtitle}</p>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="page-card p-6 sm:p-8">
          <h2 className="font-display text-4xl text-stone-950">{content.contact.title}</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-white/60 p-5">
              <div className="text-xs uppercase tracking-[0.25em] text-stone-500">{content.contact.addressLabel}</div>
              <div className="mt-2 text-sm leading-7 text-stone-700">{content.contact.address}</div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white/60 p-5">
              <div className="text-xs uppercase tracking-[0.25em] text-stone-500">{content.contact.phoneLabel}</div>
              <div className="mt-2 text-sm leading-7 text-stone-700">{content.contact.phone}</div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white/60 p-5">
              <div className="text-xs uppercase tracking-[0.25em] text-stone-500">{content.contact.emailLabel}</div>
              <div className="mt-2 text-sm leading-7 text-stone-700">{content.contact.email}</div>
            </div>
          </div>
        </article>

        <article className="page-card p-6 sm:p-8">
          <h2 className="font-display text-4xl text-stone-950">{content.contact.hoursLabel}</h2>
          <div className="mt-6 space-y-3">
            {content.contact.hours.map((hour) => (
              <div key={hour} className="rounded-2xl border border-stone-200 bg-white/60 p-4 text-sm text-stone-700">
                {hour}
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-2xl bg-stone-950 px-5 py-4 text-sm leading-7 text-stone-300">
            {content.contact.mapHint}
          </p>
        </article>
      </section>
    </main>
  );
}
