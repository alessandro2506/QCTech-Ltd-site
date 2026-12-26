import { NextResponse } from "next/server";
import { siteConfig } from "@/app.config";
import { sanitizeText } from "@/lib/contact";
import { envPrefix, transporter, transporterNoReply } from "@/lib/mail";
import {
  addWorkingDays,
  clientIp,
  escapeHtml,
  generateLeadId,
  makeRateLimiter,
  optionalText,
} from "@/lib/lead";

/**
 * Registrazione lead da Client Introducer.
 * Nessun salvataggio: email interna con scheda CRM + conferma di ricezione all'introducer.
 * (Il CRM di produzione è una decisione aperta: vedi report di rilascio.)
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES = ["web", "restyle", "ecommerce", "portals", "maintenance", "other"] as const;
const PUBLIC_BODY = ["yes", "no", "unknown"] as const;
const rateLimited = makeRateLimiter(10 * 60 * 1000, 5);

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.SMTP_USER?.trim();
  if (!to || !from || !process.env.SMTP_PASS) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  let o: Record<string, unknown>;
  try {
    const b = await request.json();
    if (!b || typeof b !== "object") throw new Error("body");
    o = b as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (typeof o.website === "string" && o.website.trim() !== "") {
    return NextResponse.json({ ok: true }); // honeypot
  }

  const loc = sanitizeText(o.locale, 5) === "en" ? "en" : "it";
  const introducerName = sanitizeText(o.introducerName, 200);
  const introducerEmail = sanitizeText(o.introducerEmail, 254);
  const company = sanitizeText(o.company, 200);
  const contact = sanitizeText(o.contact, 200);
  const email = sanitizeText(o.email, 254);
  const location = sanitizeText(o.location, 200);
  const service = typeof o.service === "string" ? o.service : "";
  const publicBody = typeof o.publicBody === "string" ? o.publicBody : "";
  const introducerPhone = optionalText(o.introducerPhone, 40);
  const phone = optionalText(o.phone, 40);
  const sector = optionalText(o.sector, 200);
  const notes = optionalText(o.notes, 4000);

  if (
    !introducerName || !introducerEmail || !company || !contact || !email || !location ||
    !(SERVICES as readonly string[]).includes(service) ||
    !(PUBLIC_BODY as readonly string[]).includes(publicBody) ||
    o.clientInformed !== true || o.privacyConsent !== true ||
    introducerPhone === false || phone === false || sector === false || notes === false
  ) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }
  if (!EMAIL_RE.test(introducerEmail) || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const leadId = generateLeadId("I");
  const due = addWorkingDays(new Date(), 2).toISOString().slice(0, 10);
  const protectedUntil = new Date(Date.now() + 90 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const row = (k: string, v: string | null) =>
    v ? `<tr><td style="padding:4px 12px 4px 0;color:#555"><strong>${escapeHtml(k)}</strong></td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>` : "";

  const html = `
<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
  ${row("Lead ID", leadId)}
  ${row("Stato CRM", "Nuovo - da confermare (libero / già noto)")}
  ${row("Responsabile", "Alessandro / Vincenzo (da assegnare)")}
  ${row("Conferma scritta entro (48 ore lavorative)", due)}
  ${row("Protezione 90 giorni fino al (se confermato)", protectedUntil)}
  ${row("Origine", `Sito · Client Introducer · ${loc.toUpperCase()}`)}
  ${row("Consenso privacy", "Sì")}
  ${row("Azienda informata dall'introducer", "Sì (dichiarato)")}
</table>
<h3 style="font-family:sans-serif">Introducer</h3>
<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
  ${row("Nome", introducerName)}${row("Email", introducerEmail)}${row("Telefono", introducerPhone)}
</table>
<h3 style="font-family:sans-serif">Lead</h3>
<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
  ${row("Azienda", company)}${row("Referente e ruolo", contact)}${row("Email", email)}${row("Telefono", phone)}
  ${row("Zona", location)}${row("Settore", sector)}${row("Servizio", service)}${row("Ente pubblico", publicBody)}
</table>
${notes ? `<h3 style="font-family:sans-serif">Contesto</h3><pre style="white-space:pre-wrap;font-family:sans-serif">${escapeHtml(notes)}</pre>` : ""}`;

  try {
    await transporter.sendMail({
      from: `"QC Tech Introducer" <${from}>`,
      to,
      replyTo: introducerEmail,
      subject: `${envPrefix()}[QC Tech] Lead Introducer: ${company} (${leadId})`,
      html,
    });
  } catch (err) {
    console.error("[introducer-lead] SMTP internal:", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  const noReplyFrom = process.env.SMTP_NOREPLY_USER?.trim();
  if (noReplyFrom && process.env.SMTP_NOREPLY_PASS) {
    try {
      await transporterNoReply.sendMail({
        from: `"Quantum Code Technologies Ltd" <${noReplyFrom}>`,
        to: introducerEmail,
        subject: loc === "en" ? "Lead received | QC Tech" : "Lead ricevuto | QC Tech",
        html:
          loc === "en"
            ? `<div style="font-family:sans-serif;max-width:600px"><h2 style="color:#1A3A5C">Thank you, ${escapeHtml(introducerName)}</h2><p>We received your lead <strong>${escapeHtml(company)}</strong> (ref. ${leadId}). We will confirm in writing within <strong>48 working hours</strong> whether it is free or already known. A confirmed lead is protected for 90 days.</p><p style="color:#666;font-size:14px">The QC Tech Team<br/>${siteConfig.address.full}, UK</p></div>`
            : `<div style="font-family:sans-serif;max-width:600px"><h2 style="color:#1A3A5C">Grazie, ${escapeHtml(introducerName)}</h2><p>Abbiamo ricevuto il lead <strong>${escapeHtml(company)}</strong> (rif. ${leadId}). Ti confermeremo per iscritto entro <strong>48 ore lavorative</strong> se è libero o già noto. Un lead confermato è protetto per 90 giorni.</p><p style="color:#666;font-size:14px">Il team QC Tech<br/>${siteConfig.address.full}, UK</p></div>`,
      });
    } catch (err) {
      console.error("[introducer-lead] SMTP autoreply:", err);
    }
  }

  return NextResponse.json({ ok: true, leadId });
}
