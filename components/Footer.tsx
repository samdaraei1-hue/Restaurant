"use client";

import Link from "next/link";
import { useViewer } from "@/lib/auth/useViewer.client";
import { getRestaurantContent } from "@/lib/restaurantContent";

export default function Footer({ lang }: { lang: string }) {
  const content = getRestaurantContent(lang);
  const { viewer, loading } = useViewer();

  return (
    <footer className="mt-24 bg-stone-950 text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="font-display mb-3 text-3xl text-white">{content.brand}</h3>
          <p className="text-sm leading-7 text-stone-400">{content.footer.description}</p>
          <p className="mt-4 text-sm text-stone-500">{content.footer.reservationNote}</p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">{content.footer.linksTitle}</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="transition hover:text-white" href={`/${lang}/menu`}>
                {content.nav.menu}
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-white" href={`/${lang}/reservations`}>
                {content.nav.reservations}
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-white" href={`/${lang}/contact`}>
                {content.nav.contact}
              </Link>
            </li>
            {!loading && viewer ? (
              <li>
                <Link className="transition hover:text-white" href={`/${lang}/dashboard`}>
                  {content.nav.dashboard}
                </Link>
              </li>
            ) : (
              <li>
                <Link className="transition hover:text-white" href={`/${lang}/login`}>
                  {content.nav.login}
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-white">{content.footer.socialsTitle}</h4>
          <div className="flex flex-col gap-2 text-sm">
            <a className="transition hover:text-white" href="https://www.instagram.com/emberandolive/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a className="transition hover:text-white" href="https://www.facebook.com/emberandolive" target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a className="transition hover:text-white" href="mailto:hello@emberandolive.com">
              hello@emberandolive.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 pb-6 pt-4 text-center text-xs text-stone-500 sm:px-6">
        © 2026 Ember & Olive
      </div>
    </footer>
  );
}
