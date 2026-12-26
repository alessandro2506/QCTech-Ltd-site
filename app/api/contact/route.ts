import { NextResponse } from "next/server";
import { siteConfig } from "@/app.config";
import {
  apiContactFieldLabels,
  apiContactStrings,
  apiErrors,
  contactTopicLabel,
} from "@/lib/contact-labels";
import {
  BUDGET_VALUES,
  DECISION_VALUES,
  TIMELINE_VALUES,
  isContactTopic,
  sanitizeText,
} from "@/lib/contact";
import { envPrefix, transporter, transporterNoReply } from "@/lib/mail";
import {
  clientIp,
  crmCardHtml,
  escapeHtml,
  generateLeadId,
  makeRateLimiter,
} from "@/lib/lead";

const rateLimited = makeRateLimiter(10 * 60 * 1000, 8);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getRequestLocale(request: Request): "it" | "en" {
  const referer = request.headers.get("referer") ?? "";
  if (referer.includes("/en/") || referer.endsWith("/en")) return "en";
  if (referer.includes("/it/") || referer.endsWith("/it")) return "it";

  const accept = request.headers.get("accept-language") ?? "";
  if (accept.toLowerCase().startsWith("it")) return "it";
  return "en";
}

export async function POST(request: Request) {
  const fallbackLocale = getRequestLocale(request);
  const fallbackErrors = apiErrors(fallbackLocale);

  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ error: fallbackErrors.sendFailed }, { status: 429 });
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.SMTP_USER?.trim();
  const noReplyFrom = process.env.SMTP_NOREPLY_USER?.trim();

  const envOk = !!to && !!from && !!process.env.SMTP_PASS;
  const noReplyEnabled = !!noReplyFrom && !!process.env.SMTP_NOREPLY_PASS;
  if (!envOk) {
    return NextResponse.json(
      { error: fallbackErrors.config },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: fallbackErrors.json },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: fallbackErrors.body },
      { status: 400 },
    );
  }

  const o = body as Record<string, unknown>;
  const uiLocale = sanitizeText(o.locale, 5) === "en" ? "en" : "it";
  const errors = apiErrors(uiLocale);
  const L = apiContactStrings(uiLocale);

  const name = sanitizeText(o.name, 200);
  const email = sanitizeText(o.email, 254);
  const message = sanitizeText(o.message, 8000);
  const topicRaw = sanitizeText(o.topic, 32);
  const plan = sanitizeText(o.plan, 120) ?? "";
  const section = sanitizeText(o.section, 200) ?? "";

  const company = sanitizeText(o.company, 200) ?? "";
  const phone = sanitizeText(o.phone, 40) ?? "";
  const pick = <T extends readonly string[]>(v: unknown, list: T): T[number] | "" =>
    typeof v === "string" && (list as readonly string[]).includes(v) ? v : "";
  const budget = pick(o.budget, BUDGET_VALUES);
  const timeline = pick(o.timeline, TIMELINE_VALUES);
  const decision = pick(o.decision, DECISION_VALUES);
  const consentPrivacy = o.consentPrivacy === true;
  const consentMarketing = o.consentMarketing === true;

  // Honeypot: i bot compilano il campo nascosto; rispondiamo "ok" senza inviare nulla.
  if (typeof o.website === "string" && o.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !message || !topicRaw || !isContactTopic(topicRaw)) {
    return NextResponse.json({ error: errors.fields }, { status: 400 });
  }

  if (!consentPrivacy) {
    return NextResponse.json({ error: errors.consent }, { status: 400 });
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: errors.emailInvalid }, { status: 400 });
  }

  const topicLabel = contactTopicLabel(uiLocale, topicRaw);
  const subjectParts = [L.emailSubjectPrefix, topicLabel];
  if (plan) subjectParts.push(`(${plan})`);

  const leadId = generateLeadId("C");
  const lbl = (key: string, v: string) => {
    const f = apiContactFieldLabels(uiLocale);
    return (f as Record<string, Record<string, string>>)[key]?.[v] ?? v;
  };
  const internalHtml = `
    ${crmCardHtml({ leadId, source: `Sito · form contatti · ${uiLocale.toUpperCase()}`, locale: uiLocale, marketing: consentMarketing })}
    <h2>${escapeHtml(L.emailHeading)}</h2>
    <p><strong>${escapeHtml(L.emailTopic)}:</strong> ${escapeHtml(topicLabel)}</p>
    ${plan ? `<p><strong>${escapeHtml(L.emailPlan)}:</strong> ${escapeHtml(plan)}</p>` : ""}
    ${section ? `<p><strong>${escapeHtml(L.emailSection)}:</strong> ${escapeHtml(section)}</p>` : ""}
    <p><strong>${escapeHtml(L.emailName)}:</strong> ${escapeHtml(name)}</p>
    <p><strong>${escapeHtml(L.emailEmail)}:</strong> ${escapeHtml(email)}</p>
    ${company ? `<p><strong>Azienda:</strong> ${escapeHtml(company)}</p>` : ""}
    ${phone ? `<p><strong>Telefono:</strong> ${escapeHtml(phone)}</p>` : ""}
    ${budget ? `<p><strong>Budget:</strong> ${escapeHtml(lbl("budget", budget))}</p>` : ""}
    ${timeline ? `<p><strong>Tempistica:</strong> ${escapeHtml(lbl("timeline", timeline))}</p>` : ""}
    ${decision ? `<p><strong>Chi decide:</strong> ${escapeHtml(lbl("decision", decision))}</p>` : ""}
    <hr />
    <p><strong>${escapeHtml(L.emailMessage)}</strong></p>
    <pre style="white-space:pre-wrap;font-family:sans-serif">${escapeHtml(message)}</pre>
  `;

  const autoReplyHtml =
    uiLocale === "en"
      ? `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto">
  <img src="https://www.qc-tech.co.uk/logo-full.svg" alt="QC Tech" style="height:48px;margin-bottom:24px" />
  <h2 style="color:#1A3A5C">Thank you, ${escapeHtml(name)}!</h2>
  <p>We have received your message and will get back to you within <strong>48 working hours</strong>.</p>
  <p><strong>Your enquiry:</strong> ${escapeHtml(topicLabel)}${plan ? `, ${escapeHtml(plan)}` : ""}</p>
  <p><strong>Message:</strong></p>
  <p style="background:#f5f5f5;padding:12px;border-radius:6px;white-space:pre-wrap">${escapeHtml(message)}</p>
  <hr style="border:none;border-top:1px solid #eee;margin:24px 0" />
  <p style="color:#666;font-size:14px">For urgent questions contact us at <a href="mailto:hello@qc-tech.co.uk">hello@qc-tech.co.uk</a> or WhatsApp us at <a href="tel:+447754812247">+44 7754 812247</a>.</p>
  <p style="color:#666;font-size:14px">The QC Tech Team<br/>${siteConfig.address.full}, UK</p>
</div>
`
      : `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto">
  <img src="https://www.qc-tech.co.uk/logo-full.svg" alt="QC Tech" style="height:48px;margin-bottom:24px" />
  <h2 style="color:#1A3A5C">Grazie, ${escapeHtml(name)}!</h2>
  <p>Abbiamo ricevuto il tuo messaggio e ti risponderemo entro <strong>48 ore lavorative</strong>.</p>
  <p><strong>La tua richiesta:</strong> ${escapeHtml(topicLabel)}${plan ? `, ${escapeHtml(plan)}` : ""}</p>
  <p><strong>Messaggio:</strong></p>
  <p style="background:#f5f5f5;padding:12px;border-radius:6px;white-space:pre-wrap">${escapeHtml(message)}</p>
  <hr style="border:none;border-top:1px solid #eee;margin:24px 0" />
  <p style="color:#666;font-size:14px">Per domande urgenti scrivici a <a href="mailto:hello@qc-tech.co.uk">hello@qc-tech.co.uk</a> o su WhatsApp al <a href="tel:+447754812247">+44 7754 812247</a>.</p>
  <p style="color:#666;font-size:14px">Il team QC Tech<br/>${siteConfig.address.full}, UK</p>
</div>
`;

  try {
    await transporter.sendMail({
      from: `"QC Tech Contact Form" <${from}>`,
      to,
      replyTo: email,
      subject: `${envPrefix()}${subjectParts.join(" ")}`,
      html: internalHtml,
    });
  } catch (err) {
    console.error("[contact] SMTP internal:", err);
    return NextResponse.json({ error: errors.sendFailed }, { status: 502 });
  }

  if (noReplyEnabled) {
    try {
      await transporterNoReply.sendMail({
        from: `"Quantum Code Technologies Ltd" <${noReplyFrom}>`,
        to: email,
        subject:
          uiLocale === "en"
            ? "We received your enquiry | QC Tech"
            : "Abbiamo ricevuto la tua richiesta | QC Tech",
        html: autoReplyHtml,
      });
    } catch (err) {
      console.error("[contact] SMTP autoreply:", err);
    }
  }

  return NextResponse.json({ ok: true });
}
