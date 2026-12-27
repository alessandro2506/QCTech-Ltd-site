import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/routing";

type HeroVisual =
  | { kind: "symbol" }
  | { kind: "photo"; src: string; alt?: string };

/**
 * Hero chiaro per le pagine interne (stile mockup approvato): sfondo azzurro tenue,
 * titolo navy, visual (simbolo originale oppure foto generica) e chip opzionali.
 * Va usato come primo figlio di `.page-top` (il margine negativo lo porta a filo dell'header).
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  chips,
  visual = { kind: "symbol" },
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  chips?: string[];
  visual?: HeroVisual;
  children?: React.ReactNode;
}) {
  return (
    <section className="ph">
      <div className="ph-grid">
        <div>
          <span className="ds-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="ph-intro">{intro}</p>
          {chips && chips.length > 0 ? (
            <ul className="ph-chips">
              {chips.map((chip) => (
                <li key={chip} className="ph-chip">
                  <Check className="h-4 w-4" aria-hidden />
                  {chip}
                </li>
              ))}
            </ul>
          ) : null}
          {children}
        </div>
        <div className="ph-visual" aria-hidden={visual.kind === "symbol" ? true : undefined}>
          {visual.kind === "photo" ? (
            <div className="ph-photo">
              <Image
                src={visual.src}
                alt={visual.alt ?? ""}
                fill
                sizes="(min-width:900px) 35vw, 100vw"
                priority
              />
            </div>
          ) : (
            <div className="ph-symbol">
              <Image src="/brand/qc-tech-symbol-512.webp" alt="" width={512} height={512} priority />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Block({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="ds-wrap scroll-mt-28 py-8">
      <h2 className="ds-title !mt-0 !text-[clamp(1.5rem,2.6vw,2rem)]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function DataTable({
  head,
  rows,
}: {
  head: string[];
  rows: string[][];
}) {
  return (
    <div className="ds-table">
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-[#e6eef9] align-top">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={
                    i === 0
                      ? "px-4 py-3 font-semibold text-[var(--light-navy)]"
                      : i === 1
                        ? "whitespace-nowrap px-4 py-3 font-semibold text-[var(--light-primary)]"
                        : "px-4 py-3 text-[var(--light-text-muted)]"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="ds-check !mt-0 !gap-3 text-base">
      {items.map((i) => (
        <li key={i} className="!text-base !text-[var(--light-text)]">
          <Check aria-hidden />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function CardGrid({
  items,
  numbered = false,
}: {
  items: { title: string; body: string }[];
  numbered?: boolean;
}) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, idx) => (
        <li key={s.title} className="ds-card p-5">
          {numbered ? (
            <span className="proc-num !static !h-8 !w-8 !text-sm">{idx + 1}</span>
          ) : null}
          <h3 className="mt-2 text-lg font-bold text-[var(--light-navy)]">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--light-text-muted)]">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function CtaBand({
  title,
  body,
  audit,
  contact,
}: {
  title: string;
  body: string;
  audit: string;
  contact: string;
}) {
  return (
    <section className="ds-wrap py-10">
      <div className="fin-cta">
        <h2>{title}</h2>
        <p>{body}</p>
        <div className="relative mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/audit-gratuito" className="ds-btn ds-btn--glow">
            {audit}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/contatti"
            className="ds-btn border border-white/40 text-white hover:bg-white/10"
          >
            {contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
