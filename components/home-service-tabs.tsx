"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";

export type HomeServiceTab = {
  id: string;
  title: string;
  description: string;
  fromPrice: string;
  previewAlt: string;
  previewSrc: string;
  tags: string[];
};

const TINTS = ["#1E6FDB", "#562AC5", "#0EA5A8"] as const;

export function HomeServiceTabs({
  rows,
  label,
}: {
  rows: HomeServiceTab[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus = false) => {
    const next = (index + rows.length) % rows.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onSelect = (index: number) => {
    setActive(index);
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "service_tab", { service: rows[index].id });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        select(index + 1, true);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        select(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        select(0, true);
        break;
      case "End":
        event.preventDefault();
        select(rows.length - 1, true);
        break;
    }
  };

  return (
    <div className="svt">
      <div className="svt-list" role="tablist" aria-label={label}>
        {rows.map((row, index) => (
          <button
            key={row.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`svt-tab-${row.id}`}
            aria-selected={active === index}
            aria-controls={`svt-panel-${row.id}`}
            tabIndex={active === index ? 0 : -1}
            className="svt-tab"
            style={{ "--svc-tint": TINTS[index % TINTS.length] } as CSSProperties}
            onClick={() => onSelect(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className="svt-tab-name">{row.title}</span>
            <span className="svt-tab-price">{row.fromPrice}</span>
          </button>
        ))}
      </div>

      <div className="svt-stage">
        {rows.map((row, index) => (
          <div
            key={row.id}
            id={`svt-panel-${row.id}`}
            role="tabpanel"
            aria-labelledby={`svt-tab-${row.id}`}
            hidden={active !== index}
            className="svt-panel"
            style={{ "--svc-tint": TINTS[index % TINTS.length] } as CSSProperties}
          >
            <div className="svt-text">
              <h3>{row.title}</h3>
              <p>{row.description}</p>
              <ul className="svc-tags">
                {row.tags.map((tag) => (
                  <li key={tag}>
                    <i aria-hidden />
                    {tag}
                  </li>
                ))}
              </ul>
              <Link href="/servizi" className="svc-action svt-cta">
                {row.fromPrice}
                <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="svt-shot" aria-hidden>
              <Image
                src={row.previewSrc}
                alt=""
                width={600}
                height={320}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
            <span className="sr-only">{row.previewAlt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
