import { getTranslations } from "next-intl/server";

type Variant = "home" | "services" | "pricing" | "faq";

/** Blocco breve e citabile (AEO/GEO): chi siamo, sede, aree, servizi, prezzi da, tempi. Testi in messages.inBrief. */
export async function InBrief({ variant }: { variant: Variant }) {
  const t = await getTranslations("inBrief");
  const id = `in-brief-${variant}`;
  return (
    <section className="ds-wrap in-brief-wrap" aria-labelledby={id}>
      <div className="in-brief">
        <h2 id={id}>{t(`${variant}.title`)}</h2>
        <p>{t(`${variant}.text`)}</p>
      </div>
    </section>
  );
}
