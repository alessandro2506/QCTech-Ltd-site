import { getTranslations } from "next-intl/server";
import { ArrowRight, Compass, Hammer, HeartHandshake, SearchCheck } from "lucide-react";
import { Link } from "@/i18n/routing";

const ICONS = [SearchCheck, Compass, Hammer, HeartHandshake];

type Step = { title: string; body: string };

/** Passi del processo con icone numerate (usato in home e nella pagina Processo). */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="proc-grid">
      {steps.map((step, i) => {
        const Icon = ICONS[i] ?? SearchCheck;
        return (
          <div key={step.title} className="proc-step">
            <span className="proc-icon" aria-hidden>
              <Icon className="h-6 w-6" />
              <span className="proc-num">{i + 1}</span>
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Processo in 4 passi con icone. Usato in home. */
export async function HomeMethod() {
  const t = await getTranslations("homeV3.process");
  const steps = t.raw("steps") as Step[];
  const grid = <ProcessSteps steps={steps} />;

  return (
    <section className="ds-section" id="processo">
      <div className="ds-wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="ds-eyebrow">{t("eyebrow")}</span>
            <h2 className="ds-title">{t("title")}</h2>
            <p className="ds-lead">{t("lead")}</p>
          </div>
          <Link href="/processo" className="ds-btn ds-btn--ghost">
            {t("more")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        {grid}
      </div>
    </section>
  );
}
