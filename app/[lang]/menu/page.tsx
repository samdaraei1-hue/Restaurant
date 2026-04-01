import MenuOrderingClient from "@/components/restaurant/MenuOrderingClient";

export default async function MenuPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <main className="page-shell py-10 sm:py-12">
      <MenuOrderingClient lang={lang} />
    </main>
  );
}
