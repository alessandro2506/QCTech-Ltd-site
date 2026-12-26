import { Link } from "@/i18n/routing";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--light-primary)]">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--light-text)] sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--light-text-muted)]">
        {intro}
      </p>
      {children}
    </section>
  );
}

export function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h2 className="text-2xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-3xl">
        {title}
      </h2>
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
    <div className="overflow-x-auto rounded-2xl border border-[var(--light-border)] bg-white">
      <table className="w-full min-w-[320px] text-left text-sm">
        <thead className="bg-[var(--light-surface)] text-[var(--light-text)]">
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
            <tr key={row[0]} className="border-t border-[var(--light-border)] align-top">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={
                    i === 0
                      ? "px-4 py-3 font-semibold text-[var(--light-text)]"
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
    <ul className="space-y-2 text-base leading-relaxed text-[var(--light-text)]">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--light-primary)]" />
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
        <li key={s.title} className="rounded-2xl border border-[var(--light-border)] bg-white p-5">
          {numbered ? (
            <span className="text-sm font-bold text-[var(--light-primary)]">{idx + 1}</span>
          ) : null}
          <h3 className="mt-1 text-lg font-semibold text-[var(--light-text)]">{s.title}</h3>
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
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-[var(--light-border)] bg-[var(--light-surface)] p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[var(--light-emphasis)]">{title}</h2>
        <p className="mt-2 max-w-2xl text-base text-[var(--light-text-muted)]">{body}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/audit-gratuito"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--light-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {audit}
          </Link>
          <Link
            href="/contatti"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--light-border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--light-text)] transition hover:bg-[var(--light-surface)]"
          >
            {contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
