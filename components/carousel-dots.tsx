"use client";

import { useEffect, useState } from "react";

/** Indicatori del carosello mobile: seguono lo scorrimento della lista e permettono di saltare a una card. */
export function CarouselDots({
  targetId,
  labels,
}: {
  targetId: string;
  labels: string[];
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = document.getElementById(targetId);
    if (!list) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const items = Array.from(list.children) as HTMLElement[];
      if (items.length === 0) return;
      const left = list.scrollLeft;
      let best = 0;
      let bestDelta = Number.POSITIVE_INFINITY;
      items.forEach((item, index) => {
        const delta = Math.abs(item.offsetLeft - list.offsetLeft - left);
        if (delta < bestDelta) {
          bestDelta = delta;
          best = index;
        }
      });
      if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 2) {
        best = items.length - 1;
      }
      setActive(best);
    };
    const onScroll = () => {
      if (raf === 0) raf = window.requestAnimationFrame(update);
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      list.removeEventListener("scroll", onScroll);
      if (raf !== 0) window.cancelAnimationFrame(raf);
    };
  }, [targetId]);

  const go = (index: number) => {
    const list = document.getElementById(targetId);
    const item = list?.children[index] as HTMLElement | undefined;
    if (!list || !item) return;
    list.scrollTo({ left: item.offsetLeft - list.offsetLeft, behavior: "smooth" });
  };

  return (
    <div className="carousel-dots" role="group" aria-label={labels.join(", ")}>
      {labels.map((label, index) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          aria-current={active === index}
          className="carousel-dot"
          onClick={() => go(index)}
        />
      ))}
    </div>
  );
}
