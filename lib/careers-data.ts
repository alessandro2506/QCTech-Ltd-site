/**
 * Posizioni aperte della sezione Careers / Lavora con noi.
 * Testi approvati: ClaudesBrain/CAREERS_SITO.md (20/11/2026). Non riscrivere.
 * Aggiornato il 27/11/2026: obiettivo di riferimento e premio annuale (art. 6A del contratto).
 * Aggiornato il 28/11/2026: preferenza per figure con partita IVA / self-employed, apertura a figure senza.
 * Aggiornato il 26/12/2026: regole Client Introducer approvate da Vincenzo e Alessandro (Website Preview MD, 06_INTRODUCER + 00_REGOLE_SEMPLICI): tabella provvigioni, manutenzione, bonus, conferma lead 48h lavorative, protezione 90 giorni, inattività 90 giorni. Rimossi: conferma 5 giorni, obiettivo £1.000/mese, premio 5% al migliore, corso/manuale/strumento prezzi.
 * Una nuova posizione si aggiunge solo qui, senza toccare i componenti.
 */

export type CareerLocale = "it" | "en";

export const CAREER_AREAS = ["sales"] as const;
export const CAREER_ENGAGEMENTS = ["selfEmployed"] as const;
export const CAREER_PAY = ["commissionOnly"] as const;
export const CAREER_MODES = ["remote"] as const;
export const CAREER_COUNTRIES = ["IT", "GB"] as const;
export const CAREER_LANGUAGES = ["it", "en"] as const;

export type CareerArea = (typeof CAREER_AREAS)[number];
export type CareerEngagement = (typeof CAREER_ENGAGEMENTS)[number];
export type CareerPay = (typeof CAREER_PAY)[number];
export type CareerMode = (typeof CAREER_MODES)[number];
export type CareerCountry = (typeof CAREER_COUNTRIES)[number];
export type CareerLanguage = (typeof CAREER_LANGUAGES)[number];

export type CareerSection =
  | { kind: "text"; title: string; body: string[] }
  | { kind: "list"; title: string; items: string[] };

export type CareerContent = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  sections: CareerSection[];
  closing: string;
};

export type CareerJob = {
  id: string;
  area: CareerArea;
  engagement: CareerEngagement;
  pay: CareerPay;
  mode: CareerMode;
  countries: CareerCountry[];
  languages: CareerLanguage[];
  content: Record<CareerLocale, CareerContent>;
};

export const CAREER_JOBS: CareerJob[] = [
  {
    id: "introducer",
    area: "sales",
    engagement: "selfEmployed",
    pay: "commissionOnly",
    mode: "remote",
    countries: ["IT", "GB"],
    languages: ["it", "en"],
    content: {
      it: {
        slug: "procacciatore-di-clienti",
        title: "Procacciatore di clienti",
        subtitle:
          "Collaborazione autonoma a provvigione · Full remote · Italia o Regno Unito",
        summary:
          "Cerchiamo professionisti con una rete di contatti tra imprenditori, studi e attività che possano aver bisogno di un sito, di un'applicazione o di un'automazione. Il ruolo è segnalarci potenziali clienti e accompagnarli fino alla firma del contratto. Preventivi, contratti e realizzazione sono a carico di QC Tech.",
        sections: [
          {
            kind: "text",
            title: "Chi siamo",
            body: [
              "Quantum Code Technologies Ltd (QC Tech) è uno studio digitale con sede nel Regno Unito. Realizziamo siti web, applicazioni web e mobile e automazioni con intelligenza artificiale per piccole e medie imprese nel Regno Unito e in Europa. Costruiamo ogni prodotto partendo da quello che serve al cliente, e lo seguiamo finché ne è soddisfatto.",
            ],
          },
          {
            kind: "text",
            title: "L'opportunità",
            body: [
              "Cerchiamo professionisti con una rete di contatti tra imprenditori, studi e attività che possano aver bisogno di un sito, di un'applicazione o di un'automazione. Il ruolo è segnalarci potenziali clienti e accompagnarli fino alla firma del contratto. Preventivi, contratti e realizzazione sono a carico di QC Tech.",
            ],
          },
          {
            kind: "list",
            title: "Cosa farà",
            items: [
              "Individuare potenziali clienti e registrarli presso QC Tech prima del contatto autonomo del cliente: confermiamo per iscritto, entro 48 ore lavorative, se il lead è libero o già noto.",
              "Condurre il primo colloquio conoscitivo con il cliente (attività, obiettivi, tempi, budget, chi decide) e inviarci il riepilogo.",
              "Presentare al cliente il preventivo preparato da QC Tech e seguirlo fino alla firma. Prezzi, sconti, firma del contratto e incasso restano sempre a QC Tech: l'introducer non ha autorità su questi aspetti.",
              "Organizzare il proprio lavoro in autonomia: nessuna zona assegnata, nessuna esclusiva, nessun obbligo di segnalazione, nessun orario.",
            ],
          },
          {
            kind: "list",
            title: "Cosa cerchiamo",
            items: [
              "Una rete di contatti reale tra piccole e medie imprese o professionisti: è il requisito principale.",
              "Esperienza commerciale, preferibile ma non indispensabile.",
              "Capacità di lavorare in autonomia e di portare contatti qualificati, non semplici nominativi.",
              "Partita IVA, o equivalente nel Regno Unito (registrazione come self-employed o società): titolo preferenziale, non indispensabile.",
              "Ottima conoscenza dell'italiano o dell'inglese.",
              "Residenza in Italia o nel Regno Unito.",
            ],
          },
          {
            kind: "list",
            title: "Cosa offriamo",
            items: [
              "Provvigione sull'intero valore di sviluppo una tantum (IVA esclusa) di ogni contratto firmato, a scaglioni: 10% fino a £999; 15% da £1.000 a £2.799; 20% da £2.800 a £7.999; 25% da £8.000 a £9.999; 30% da £10.000.",
              "Sulla manutenzione: 10% delle mensilità incassate nei primi 12 mesi.",
              "Bonus: £500 al raggiungimento di £25.000 incassati in 12 mesi e ulteriori £1.500 a £50.000 incassati nello stesso periodo. Conta solo l'incassato, non il firmato o il fatturato.",
              "Pagamento 30 giorni dopo l'incasso della prima quota del cliente; per la manutenzione, 30 giorni dopo l'incasso della mensilità; per il bonus, 30 giorni dal raggiungimento della soglia. Importi in sterline, secondo contratto.",
              "Nessun tetto ai compensi.",
              "Collaborazione non esclusiva, compatibile con altre attività.",
              "Lavoro interamente da remoto.",
            ],
          },
          {
            kind: "list",
            title: "Regole sui lead",
            items: [
              "Registra il lead prima del contatto autonomo del cliente con QC Tech. Entro 48 ore lavorative confermiamo se è libero o già noto.",
              "Un lead confermato è protetto per 90 giorni. Se due introducer segnalano lo stesso cliente, prevale il primo arrivato.",
              "Non sono registrabili i clienti già di QC Tech né i contatti già documentati negli ultimi 12 mesi.",
              "Se per 90 giorni non invii alcuna segnalazione qualificata, la collaborazione si chiude via email. I lead già confermati restano validi fino alla loro scadenza; provvigioni e bonus già maturati restano dovuti.",
            ],
          },
          {
            kind: "text",
            title: "Inquadramento",
            body: [
              "Collaborazione autonoma a provvigione, regolata da un contratto di procacciamento d'affari: non è un rapporto di lavoro dipendente. Cerchiamo in via preferenziale professionisti con partita IVA. Valutiamo anche candidati senza partita IVA, con un contratto di collaborazione occasionale dedicato: se l'attività diventa continuativa, è necessario aprirla. Imposte e contributi sono a carico del collaboratore. Per chi risiede nel Regno Unito vale la posizione di self-employed.",
            ],
          },
          {
            kind: "text",
            title: "Crescita",
            body: [
              "Chi otterrà buoni risultati potrà vedersi proporre nel tempo forme di collaborazione più strutturate e, se si apriranno posizioni, essere valutato per un'assunzione. È una possibilità legata ai risultati e alle esigenze dell'azienda, non un impegno.",
            ],
          },
          {
            kind: "text",
            title: "Come candidarsi",
            body: [
              "Compili il modulo indicando i settori in cui opera e il tipo di clienti che potrebbe presentarci. Se il profilo è in linea, la contatteremo per un colloquio.",
            ],
          },
        ],
        closing:
          "L'annuncio è rivolto a candidati di entrambi i sessi (D.Lgs. 198/2006).",
      },
      en: {
        slug: "client-introducer",
        title: "Client Introducer",
        subtitle:
          "Self-employed, commission only · Fully remote · Italy or United Kingdom",
        summary:
          "We are looking for well-connected professionals with a network of business owners, firms and organisations that may need a website, an application or an automation. Your role is to introduce potential clients to us and follow them through to a signed contract. QC Tech handles quotes, contracts and delivery.",
        sections: [
          {
            kind: "text",
            title: "About us",
            body: [
              "Quantum Code Technologies Ltd (QC Tech) is a digital studio based in the United Kingdom. We build websites, web and mobile applications and AI automation for small and medium-sized businesses in the UK and Europe. We build every product around what the client needs, and we stay with them until they are satisfied.",
            ],
          },
          {
            kind: "text",
            title: "The opportunity",
            body: [
              "We are looking for well-connected professionals with a network of business owners, firms and organisations that may need a website, an application or an automation. Your role is to introduce potential clients to us and follow them through to a signed contract. QC Tech handles quotes, contracts and delivery.",
            ],
          },
          {
            kind: "list",
            title: "What you will do",
            items: [
              "Identify potential clients and register them with QC Tech before the client contacts us independently: we confirm in writing, within 48 working hours, whether the lead is free or already known to us.",
              "Hold the first discovery conversation with the client (business, goals, timing, budget, who decides) and send us a summary.",
              "Present the quote prepared by QC Tech to the client and follow them through to signature. Prices, discounts, contract signing and payment collection always stay with QC Tech: the introducer has no authority over them.",
              "Organise your own work: no assigned territory, no exclusivity, no obligation to refer, no set hours.",
            ],
          },
          {
            kind: "list",
            title: "Who you are",
            items: [
              "You have a genuine network of small and medium-sized businesses or professionals. This is the key requirement.",
              "A track record in sales is an advantage, but not essential.",
              "You work independently and bring qualified leads, not just names.",
              "Already registered as self-employed or operating through a company: preferred, not essential.",
              "You are fluent in English or Italian.",
              "You live in the United Kingdom or Italy.",
            ],
          },
          {
            kind: "list",
            title: "What we offer",
            items: [
              "Commission on the full one-off development value (excluding VAT) of each signed contract, tiered: 10% up to £999; 15% from £1,000 to £2,799; 20% from £2,800 to £7,999; 25% from £8,000 to £9,999; 30% from £10,000.",
              "On maintenance: 10% of the monthly fees collected in the first 12 months.",
              "Bonus: £500 when £25,000 has been collected within 12 months, and a further £1,500 at £50,000 collected in the same period. Only money collected counts, not signed or invoiced.",
              "Payment 30 days after the client's first instalment is collected; for maintenance, 30 days after the monthly fee is collected; for the bonus, 30 days from reaching the threshold. Amounts in pounds sterling, as set out in the contract.",
              "No cap on earnings.",
              "A non-exclusive arrangement you can take on alongside your current work.",
              "Fully remote work.",
            ],
          },
          {
            kind: "list",
            title: "Lead rules",
            items: [
              "Register the lead before the client contacts QC Tech independently. Within 48 working hours we confirm whether it is free or already known to us.",
              "A confirmed lead is protected for 90 days. If two introducers refer the same client, the first to arrive prevails.",
              "Existing QC Tech clients, and contacts already documented in the last 12 months, cannot be registered.",
              "If you send no qualified referral for 90 days, the arrangement ends by email. Leads already confirmed remain valid until they expire; commission and bonus already earned remain due.",
            ],
          },
          {
            kind: "text",
            title: "Engagement",
            body: [
              "A self-employed, commission-only arrangement under an introducer agreement. It is not employment. We prefer professionals already registered as self-employed or working through a limited company. We also consider individuals who are not, under a dedicated occasional agreement: if the activity becomes regular, registration as self-employed is required. You are responsible for your own tax and National Insurance.",
            ],
          },
          {
            kind: "text",
            title: "Growth",
            body: [
              "Introducers who achieve good results may be offered more structured arrangements over time and, if positions open, be considered for employment. This is a possibility depending on results and business needs, not a commitment.",
            ],
          },
          {
            kind: "text",
            title: "How to apply",
            body: [
              "Fill in the form with the sectors you cover and the kind of clients you could introduce to us. If your profile is a good fit, we will contact you to arrange a conversation.",
            ],
          },
        ],
        closing: "We welcome applications from everyone, regardless of background.",
      },
    },
  },
];

export function findJobBySlug(
  slug: string,
): { job: CareerJob; locale: CareerLocale } | null {
  for (const job of CAREER_JOBS) {
    for (const loc of ["it", "en"] as const) {
      if (job.content[loc].slug === slug) return { job, locale: loc };
    }
  }
  return null;
}

export function findJobById(id: string): CareerJob | null {
  return CAREER_JOBS.find((j) => j.id === id) ?? null;
}
