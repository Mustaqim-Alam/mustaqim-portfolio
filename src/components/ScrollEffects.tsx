"use client";

import { useEffect } from "react";

// Two small scroll effects, both done by toggling attributes the CSS reads:
// 1. Elements with .on-scroll fade up when they first come into view.
// 2. The header link for the section on screen gets aria-current="true".
// Without JavaScript nothing is hidden (see [data-js] in globals.css).
export function ScrollEffects() {
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            reveal.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".on-scroll").forEach((el) => reveal.observe(el));

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a.nav-link"));
    const active = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = `#${entry.target.id}`;
          for (const link of links) {
            if (link.getAttribute("href") === id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          }
        }
      },
      // A section counts as "current" while it crosses the middle of the screen.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => active.observe(el));

    return () => {
      reveal.disconnect();
      active.disconnect();
    };
  }, []);

  return null;
}
