"use client";

import React from "react";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { getRestaurantContent } from "@/lib/restaurantContent";

type Viewer = {
  businessRole: string | null;
  systemRole: string | null;
} | null;

export default function DashboardPage() {
  const params = useParams<{ lang: string }>();
  const lang = params.lang;
  const router = useRouter();
  const content = getRestaurantContent(lang);

  const [viewer, setViewer] = useState<Viewer>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        const user = session?.user ?? null;

        if (!mounted) return;

        if (!user) {
          router.replace(`/${lang}/login`);
          return;
        }

        const [{ data: userRow }, { data: roleRow }] = await Promise.all([
          supabase.from("users").select("role").eq("id", user.id).maybeSingle(),
          supabase.from("user_roles").select("role").eq("user_id", user.id).maybeSingle(),
        ]);

        if (!mounted) return;

        setViewer({
          businessRole: userRow?.role ?? null,
          systemRole: roleRow?.role ?? "user",
        });
      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [lang, router]);

  const allowed = useMemo(() => {
    const allowedRoles = ["admin", "leader", "owner", "manager"];
    if (!viewer) return false;

    const systemRole = viewer.systemRole ?? "";
    const businessRole = viewer.businessRole ?? "";

    return allowedRoles.includes(systemRole) || allowedRoles.includes(businessRole);
  }, [viewer]);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="h-56 animate-pulse rounded-3xl bg-stone-100" />
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
          <h1 className="text-2xl font-bold text-red-600">{content.dashboard.unauthorizedTitle}</h1>
          <p className="mt-2 text-sm text-stone-600">{content.dashboard.unauthorizedText}</p>
        </div>
      </main>
    );
  }

  const cardClass =
    "rounded-3xl bg-white/90 p-5 text-start shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-xl sm:p-6";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 rounded-[2rem] bg-[linear-gradient(135deg,#1f1b16,#402b20,#9f3d2a)] p-7 text-white shadow-2xl sm:p-8">
        <h1 className="font-display text-4xl sm:text-5xl">{content.dashboard.title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/75 sm:text-base">{content.dashboard.subtitle}</p>
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
        <button onClick={() => router.push(`/${lang}/dashboard/travels`)} className={cardClass}>
          <div className="text-lg font-bold">{content.dashboard.menuCard}</div>
          <div className="mt-2 text-sm text-stone-600">{content.dashboard.menuCardDesc}</div>
        </button>

        <button onClick={() => router.push(`/${lang}/dashboard/reservations`)} className={cardClass}>
          <div className="text-lg font-bold">{content.dashboard.reservationsCard}</div>
          <div className="mt-2 text-sm text-stone-600">{content.dashboard.reservationsCardDesc}</div>
        </button>

        <button onClick={() => router.push(`/${lang}/dashboard/reports`)} className={cardClass}>
          <div className="text-lg font-bold">{content.dashboard.reportsCard}</div>
          <div className="mt-2 text-sm text-stone-600">{content.dashboard.reportsCardDesc}</div>
        </button>

        <button onClick={() => router.push(`/${lang}/dashboard/travels`)} className={cardClass}>
          <div className="text-lg font-bold">{content.dashboard.operationsCard}</div>
          <div className="mt-2 text-sm text-stone-600">{content.dashboard.operationsCardDesc}</div>
        </button>

        {viewer?.systemRole === "admin" ? (
          <>
            <button onClick={() => router.push(`/${lang}/dashboard/users`)} className={cardClass}>
              <div className="text-lg font-bold">{content.dashboard.usersCard}</div>
              <div className="mt-2 text-sm text-stone-600">{content.dashboard.usersCardDesc}</div>
            </button>

            <button onClick={() => router.push(`/${lang}/dashboard/translations`)} className={cardClass}>
              <div className="text-lg font-bold">{content.dashboard.translationsCard}</div>
              <div className="mt-2 text-sm text-stone-600">{content.dashboard.translationsCardDesc}</div>
            </button>
          </>
        ) : null}
      </div>
    </main>
  );
}
