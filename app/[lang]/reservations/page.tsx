import { getRestaurantContent } from "@/lib/restaurantContent";
import ReservationRequestForm from "@/components/restaurant/ReservationRequestForm";

export default async function ReservationsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const content = getRestaurantContent(lang);

  return (
    <main className="page-shell py-10 sm:py-12">
      <section className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <article className="rounded-[2rem] bg-[linear-gradient(135deg,#1f1b16,#402b20,#9f3d2a)] p-6 text-white shadow-2xl sm:p-8">
          <h1 className="font-display text-5xl leading-none sm:text-6xl">{content.nav.reservations}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            {content.reservation.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {content.reservation.moments.map((moment) => (
              <span key={moment} className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85">
                {moment}
              </span>
            ))}
          </div>
        </article>

        <ReservationRequestForm lang={lang} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="page-card p-6">
          <h2 className="text-xl font-bold text-stone-950">Operational rules</h2>
          <div className="mt-4 space-y-3">
            {content.reservation.policies.map((policy) => (
              <div key={policy} className="rounded-2xl border border-stone-200 bg-white/60 p-4 text-sm leading-7 text-stone-600">
                {policy}
              </div>
            ))}
          </div>
        </article>

        <article className="page-card p-6">
          <h2 className="text-xl font-bold text-stone-950">Suggested reservation fields</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "guest profile",
              "occasion type",
              "table assignment",
              "deposit status",
              "dietary restrictions",
              "communication source",
              "internal note",
              "confirmation code",
            ].map((field) => (
              <div key={field} className="rounded-2xl border border-dashed border-stone-300 p-4 text-sm text-stone-600">
                {field}
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
