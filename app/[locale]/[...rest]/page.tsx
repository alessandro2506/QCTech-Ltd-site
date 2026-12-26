import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

type PageProps = { params: Promise<{ locale: string }> };

/** Cattura ogni URL non gestito sotto /it o /en e mostra la 404 con navigazione (not-found.tsx). */
export default async function CatchAll({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  notFound();
}
