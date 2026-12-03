"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * Scroll-reveal driver: arms `html.reveal-armed` before first paint (so no-JS
 * visitors never see hidden content), then adds `.is-visible` to each
 * `[data-reveal]` element as it enters the viewport. Pure DOM class toggling —
 * no React state, no re-renders. Animation lives in globals.css and is
 * disabled under prefers-reduced-motion.
 *
 * `[data-reveal-stagger]` parents are never hidden themselves; their direct
 * children cascade via per-child transition-delay. Once a child's transition
 * finishes we add `.reveal-done` so hover transitions don't inherit the
 * stagger delay.
 */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const REVEAL_SELECTOR = "[data-reveal], [data-reveal-stagger]";

function revealEl(el: HTMLElement, io: IntersectionObserver | null) {
  el.classList.add("is-visible");
  io?.unobserve(el);
  if (el.hasAttribute("data-reveal-stagger")) {
    Array.from(el.children).forEach((child) => {
      if (!(child instanceof HTMLElement)) return;
      const s = getComputedStyle(child);
      const delay = (parseFloat(s.transitionDelay) || 0) * 1000;
      const duration = (parseFloat(s.transitionDuration) || 0) * 1000;
      window.setTimeout(() => child.classList.add("reveal-done"), delay + duration + 80);
    });
  }
}

export function ScrollReveal() {
  useIsoLayoutEffect(() => {
    const html = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (els.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Elements already in the first viewport reveal immediately (no flash).
    const inView = els.filter(
      (el) => el.getBoundingClientRect().top < window.innerHeight * 0.92
    );
    html.classList.add("reveal-armed");
    inView.forEach((el) => revealEl(el, null));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealEl(entry.target as HTMLElement, io);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.filter((el) => !inView.includes(el)).forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return null;
}
