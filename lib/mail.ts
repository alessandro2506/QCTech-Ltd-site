import nodemailer from "nodemailer";

/**
 * Trasporti SMTP condivisi. Di default Aruba (produzione).
 * SMTP_HOST / SMTP_PORT / SMTP_SECURE permettono un server di prova locale (solo test).
 */
function make(user?: string, pass?: string) {
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE !== "false"
    : port === 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtps.aruba.it",
    port,
    secure,
    ignoreTLS: !secure && process.env.SMTP_HOST ? true : undefined,
    // SMTP_HOST è usato solo per il server di prova locale (senza autenticazione): in produzione resta vuoto.
    auth: user && !process.env.SMTP_HOST ? { user, pass } : undefined,
  });
}

export const transporter = make(process.env.SMTP_USER, process.env.SMTP_PASS);
export const transporterNoReply = make(
  process.env.SMTP_NOREPLY_USER,
  process.env.SMTP_NOREPLY_PASS,
);

/** Fuori produzione le email interne portano il prefisso [PREVIEW TEST]. */
export function envPrefix(): string {
  return process.env.VERCEL_ENV === "production" ||
    process.env.NODE_ENV === "production" && !process.env.VERCEL_ENV
    ? ""
    : "[PREVIEW TEST] ";
}
