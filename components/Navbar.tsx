"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { clearViewerCache, useViewer } from "@/lib/auth/useViewer.client";
import { getRestaurantContent } from "@/lib/restaurantContent";

export default function Navbar({ lang }: { lang: string }) {
  const pathname = usePathname();
  const content = getRestaurantContent(lang);
  const { viewer, loading, dashboardAllowed } = useViewer();
  const [loggingOut, setLoggingOut] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const switchLangHref = (to: string) => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 0) return `/${to}`;
    parts[0] = to;
    return `/${parts.join("/")}`;
  };

  const logout = async () => {
    setLoggingOut(true);
    clearViewerCache();

    void supabase.auth.signOut().catch((error) => {
      console.error("Failed to sign out cleanly", error);
    });

    window.location.replace(`/${lang}/login`);
  };

  const closeMenu = () => setIsMenuOpen(false);

  const navLinkClass =
    "rounded-2xl px-3 py-2 font-medium text-stone-700 transition hover:bg-white/70 hover:text-[var(--primary)] md:px-0 md:py-0 md:hover:bg-transparent";

  const languageButtons = (
    <>
      {["fa", "en", "de"].map((code) => (
        <Link
          key={code}
          href={switchLangHref(code)}
          onClick={closeMenu}
          className={[
            "rounded-full px-3 py-2 text-xs font-bold transition",
            code === lang
              ? "bg-[var(--primary)] text-white shadow"
              : "bg-stone-100 text-stone-700 hover:bg-stone-200",
          ].join(" ")}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href={`/${lang}`}
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-3 text-[var(--primary)]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent)]/50 bg-[radial-gradient(circle_at_top,#f6d29c,transparent_55%),linear-gradient(135deg,#1f1b16,#9f3d2a)] text-sm font-black text-white shadow-lg shadow-[var(--primary)]/20">
            EO
          </div>
          <div className="min-w-0">
            <div className="font-display truncate text-3xl leading-none sm:text-4xl">
              {content.brand}
            </div>
            <div className="truncate text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
              {content.city}
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2 md:order-3">
          <div className="hidden items-center gap-2 sm:flex">{languageButtons}</div>

          <button
            className="block rounded-2xl border border-stone-200 bg-white p-2 text-stone-700 md:hidden"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>

        <nav
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } order-4 w-full flex-col items-stretch gap-2 rounded-3xl border border-stone-200 bg-white/95 p-3 shadow-lg md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-none md:bg-transparent md:p-0 md:shadow-none`}
        >
          <Link href={`/${lang}/menu`} onClick={closeMenu} className={navLinkClass}>
            {content.nav.menu}
          </Link>

          <Link href={`/${lang}/reservations`} onClick={closeMenu} className={navLinkClass}>
            {content.nav.reservations}
          </Link>

          <Link href={`/${lang}/contact`} onClick={closeMenu} className={navLinkClass}>
            {content.nav.contact}
          </Link>

          {!loading && viewer ? (
            <>
              <Link href={`/${lang}/my-bookings`} onClick={closeMenu} className={navLinkClass}>
                {content.nav.myReservations}
              </Link>

              <Link href={`/${lang}/profile`} onClick={closeMenu} className={navLinkClass}>
                {content.nav.profile}
              </Link>

              {dashboardAllowed ? (
                <Link href={`/${lang}/dashboard`} onClick={closeMenu} className={navLinkClass}>
                  {content.nav.dashboard}
                </Link>
              ) : null}

              <button
                type="button"
                onClick={logout}
                disabled={loggingOut}
                className={`${navLinkClass} cursor-pointer text-start`}
              >
                {loggingOut ? "..." : content.nav.logout}
              </button>
            </>
          ) : null}

          {!loading && !viewer ? (
            <Link href={`/${lang}/login`} onClick={closeMenu} className={navLinkClass}>
              {content.nav.login}
            </Link>
          ) : null}

          <div className="mt-2 flex items-center gap-2 border-t border-stone-200 pt-3 sm:hidden">
            {languageButtons}
          </div>
        </nav>
      </div>
    </header>
  );
}
