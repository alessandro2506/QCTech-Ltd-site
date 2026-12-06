"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type HomeProductTab = {
  id: string;
  title: string;
  badge?: string;
  content: ReactNode;
};

export function HomeProductTabs({
  items,
  label,
}: {
  items: HomeProductTab[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus = false) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onSelect = (index: number) => {
    setActive(index);
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "product_tab", { product: items[index].id });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        select(index + 1, true);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        select(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        select(0, true);
        break;
      case "End":
        event.preventDefault();
        select(items.length - 1, true);
        break;
    }
  };

  return (
    <div className="svp">
      <div className="svp-list" role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`svp-tab-${item.id}`}
            aria-selected={active === index}
            aria-controls={`svp-panel-${item.id}`}
            tabIndex={active === index ? 0 : -1}
            className="svp-tab"
            onClick={() => onSelect(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className="svp-tab-name">{item.title}</span>
            {item.badge ? <span className="svp-tab-badge">{item.badge}</span> : null}
          </button>
        ))}
      </div>

      <div className="svp-stage">
        {items.map((item, index) => (
          <div
            key={item.id}
            id={`svp-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`svp-tab-${item.id}`}
            data-state={active === index ? "active" : "inactive"}
            inert={active !== index}
            className="svp-panel"
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
