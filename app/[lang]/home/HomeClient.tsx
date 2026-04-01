"use client";

import Link from "next/link";
import { useViewer } from "@/lib/auth/useViewer.client";
import {
  buildRestaurantSchema,
  getRestaurantContent,
} from "@/lib/restaurantContent";

export default function HomeClient({ lang }: { lang: string }) {
  const content = getRestaurantContent(lang);
  const { viewer, loading: authLoading, dashboardAllowed } = useViewer();

  return (
    <main className="space-y-20 pb-8 sm:space-y-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildRestaurantSchema(lang)) }}
      />

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,166,99,0.35),transparent_30%),linear-gradient(135deg,#1f1b16_0%,#433126_42%,#9f3d2a_100%)]" />
        <div className="absolute -right-20 top-12 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute left-0 top-1/3 h-56 w-56 rounded-full bg-[var(--accent)]/20 blur-3xl" />

        <div className="relative z-10 mx-auto grid min-h-[74vh] max-w-7xl gap-10 px-4 py-16 text-white sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-24">
          <div>
            <span className="mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              {content.hero.eyebrow}
            </span>
            <h1 className="font-display max-w-4xl text-5xl leading-none sm:text-6xl md:text-7xl">
              {content.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              {content.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href={`/${lang}/menu`}
                className="rounded-2xl bg-[var(--accent)] px-6 py-4 text-center font-bold text-stone-950 shadow-lg transition hover:scale-[1.02]"
              >
                {content.hero.primaryCta}
              </Link>
              <Link
                href={`/${lang}/reservations`}
                className="rounded-2xl border border-white/30 bg-white/10 px-6 py-4 text-center font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                {content.hero.secondaryCta}
              </Link>
              {!authLoading && viewer && dashboardAllowed ? (
                <Link
                  href={`/${lang}/dashboard`}
                  className="rounded-2xl border border-white/30 bg-transparent px-6 py-4 text-center font-bold text-white transition hover:bg-white/10"
                >
                  {content.nav.dashboard}
                </Link>
              ) : null}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
              {content.hero.proof.map((item) => (
                <span key={item} className="rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md">
            <div className="rounded-[1.75rem] bg-stone-950/80 p-6">
              <div className="mb-6 flex items-center justify-between text-sm text-stone-300">
                <span>{content.brand}</span>
                <span>{content.city}</span>
              </div>
              <div className="space-y-4">
                {content.menuSections.map((section) => (
                  <div key={section.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-display text-2xl text-white">{section.title}</div>
                        <div className="text-sm text-stone-400">{section.description}</div>
                      </div>
                      <span className="rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                        {section.items.length} items
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3">
        {content.highlights.map((item) => (
          <article key={item.title} className="page-card border border-white/60 p-6">
            <h2 className="text-xl font-extrabold text-stone-900">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-4xl text-stone-950 sm:text-5xl">{content.menuIntro.title}</h2>
            <p className="mt-3 max-w-2xl text-stone-600">{content.menuIntro.subtitle}</p>
          </div>
          <Link href={`/${lang}/menu`} className="rounded-2xl bg-stone-950 px-5 py-3 text-center text-white transition hover:bg-stone-800">
            {content.menuIntro.cta}
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {content.menuSections.map((section) => (
            <article key={section.title} className="page-card p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-3xl text-stone-950">{section.title}</h3>
                  <p className="text-sm text-stone-500">{section.description}</p>
                </div>
              </div>
              <div className="space-y-4">
                {section.items.map((item) => (
                  <div key={item.name} className="rounded-2xl border border-stone-200/80 bg-white/60 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold text-stone-900">{item.name}</div>
                        <p className="mt-1 text-sm leading-6 text-stone-600">{item.description}</p>
                      </div>
                      <span className="font-semibold text-[var(--primary)]">{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="page-card overflow-hidden p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h2 className="font-display text-4xl text-stone-950 sm:text-5xl">{content.experiences.title}</h2>
              <p className="mt-3 text-stone-600">{content.experiences.subtitle}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {content.experiences.items.map((item) => (
                <article key={item.title} className="rounded-[1.5rem] bg-stone-950 p-5 text-white shadow-xl">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    {item.badge}
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="page-card p-6 sm:p-8">
            <h2 className="font-display text-4xl text-stone-950">{content.reservation.title}</h2>
            <p className="mt-3 text-stone-600">{content.reservation.subtitle}</p>
            <div className="mt-6 space-y-3">
              {content.reservation.steps.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-2xl border border-stone-200 bg-white/60 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <div className="text-sm leading-7 text-stone-700">{step}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] bg-[linear-gradient(135deg,#1f1b16,#402b20,#9f3d2a)] p-6 text-white shadow-2xl sm:p-8">
            <h3 className="text-2xl font-bold">{content.contact.title}</h3>
            <p className="mt-3 text-white/75">{content.contact.subtitle}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.25em] text-white/45">{content.contact.addressLabel}</div>
                <div className="mt-2 text-sm leading-7">{content.contact.address}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.25em] text-white/45">{content.contact.hoursLabel}</div>
                <div className="mt-2 space-y-2 text-sm">
                  {content.contact.hours.map((hour) => (
                    <div key={hour}>{hour}</div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={`/${lang}/reservations`} className="rounded-2xl bg-[var(--accent)] px-5 py-3 text-center font-bold text-stone-950">
                {content.reservation.cta}
              </Link>
              <Link href={`/${lang}/contact`} className="rounded-2xl border border-white/20 px-5 py-3 text-center font-bold text-white">
                {content.nav.contact}
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="page-card p-6 sm:p-8">
          <h2 className="font-display text-4xl text-stone-950">FAQ</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {content.faq.map((item) => (
              <article key={item.question} className="rounded-2xl border border-stone-200 bg-white/60 p-5">
                <h3 className="text-base font-bold text-stone-900">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
