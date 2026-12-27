/** Utilità condivise dai form lead (contatti, audit, Introducer). */

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function generateLeadId(prefix = "L"): string {
  const d = new Date();
  const ymd = d.toISOString().slice(0, 10).replace(/-/g, "");
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `QCT-${prefix}-${ymd}-${rnd}`;
}

/** Aggiunge giorni lavorativi (lun-ven), per la scadenza "48 working hours" = 2 giorni lavorativi. */
export function addWorkingDays(from: Date, days: number): Date {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    const dow = d.getUTCDay();
    if (dow !== 0 && dow !== 6) left -= 1;
  }
  return d;
}

export function makeRateLimiter(windowMs: number, max: number) {
  const hits = new Map<string, number[]>();
  return (ip: string): boolean => {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) {
      for (const [k, v] of hits) {
        if (v.every((t) => now - t >= windowMs)) hits.delete(k);
      }
    }
    return recent.length > max;
  };
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function optionalText(value: unknown, maxLen: number): string | null | false {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "string") return false;
  const t = value.trim();
  if (!t) return null;
  if (t.length > maxLen) return false;
  return t;
}

/** Scheda CRM in cima all'email interna: stato, responsabile, prossima azione. */
export function crmCardHtml(opts: {
  leadId: string;
  source: string;
  locale: string;
  marketing: boolean;
}): string {
  const due = addWorkingDays(new Date(), 2).toISOString().slice(0, 10);
  const rows: [string, string][] = [
    ["Lead ID", opts.leadId],
    ["Stato CRM", "Nuovo"],
    ["Responsabile", "Alessandro / Vincenzo (da assegnare)"],
    ["Prossima azione", "Rispondere entro 48 ore lavorative"],
    ["Scadenza prossima azione", due],
    ["Origine", opts.source],
    ["Lingua", opts.locale.toUpperCase()],
    ["Consenso privacy", "Sì (obbligatorio)"],
    ["Consenso marketing", opts.marketing ? "Sì (separato)" : "No"],
  ];
  return `<table style="border-collapse:collapse;margin:0 0 16px;font-family:sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#555"><strong>${escapeHtml(k)}</strong></td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>`;
}
