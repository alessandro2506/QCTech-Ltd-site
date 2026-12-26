"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";

/** Logo originale con scritta circolare (asset forniti dal Founder, 26/12/2026). Non ridisegnare. */
const LOGO_DARK_TEXT = "/brand/qc-tech-logo.png";
const LOGO_WHITE_TEXT = "/brand/qc-tech-logo-white-text.png";
const LOGO_W = 256;
const LOGO_H = 251;

type QCTechLogoProps = {
  variant?: "hero" | "header" | "footer";
  /** Sfondo chiaro: scritta nera. Sfondo scuro: scritta bianca. */
  onLight?: boolean;
  linkToHome?: boolean;
  className?: string;
};

export function QCTechLogo({
  variant = "header",
  onLight = true,
  linkToHome = false,
  className = "",
}: QCTechLogoProps) {
  const size =
    variant === "footer"
      ? "h-24 w-24"
      : variant === "hero"
        ? "h-28 w-28 sm:h-32 sm:w-32"
        : "h-[52px] w-[52px] lg:h-[58px] lg:w-[58px]";

  const inner = (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={onLight ? LOGO_DARK_TEXT : LOGO_WHITE_TEXT}
        alt="Quantum Code Technologies Ltd"
        width={LOGO_W}
        height={LOGO_H}
        className={`${size} object-contain`}
        sizes="(min-width: 1024px) 116px, 104px"
        priority={variant !== "footer"}
      />
    </span>
  );

  if (linkToHome) {
    return (
      <Link href="/" className="inline-flex shrink-0" aria-label="QC Tech, Home">
        {inner}
      </Link>
    );
  }
  return inner;
}
