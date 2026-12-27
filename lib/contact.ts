/** Valori `topic` accettati da form e API (allineati alla query string). Ordine = ordine nel menu. */
export const CONTACT_TOPICS = [
  "web",
  "restyle",
  "ecommerce",
  "portals",
  "maintenance",
  "presence",
  "quantis",
  "introducer",
  "mobile",
  "ownmenu",
  "copilot",
  "audit",
  "other",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export function isContactTopic(v: string): v is ContactTopic {
  return (CONTACT_TOPICS as readonly string[]).includes(v);
}

export const BUDGET_VALUES = ["lt1k", "1to3k", "3to10k", "gt10k", "unsure"] as const;
export const TIMELINE_VALUES = ["asap", "1to3m", "3to6m", "explore"] as const;
export const DECISION_VALUES = ["me", "shared", "other"] as const;

export function sanitizeText(
  value: unknown,
  maxLen: number,
): string | null {
  if (typeof value !== "string") return null;
  const t = value.trim();
  if (!t || t.length > maxLen) return null;
  return t;
}
