"use client";

import { useEffect, useState } from "react";

type Item = { href: string; label: string };

// The menu button and panel for phones and small tablets (hidden from md up,
// where the links sit in the header).
export function MobileNav({ items, resume, resumeFileName }: { items: Item[]; resume: string; resumeFileName: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-line bg-bg px-5 pb-6 pt-2 shadow-[0_20px_30px_-20px_rgb(0_0_0/0.35)]"
      >
        <nav aria-label="Sections">
          <ul className="divide-y divide-line">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 font-display text-lg font-medium"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-accent-text">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={resume}
          download={resumeFileName}
          onClick={() => setOpen(false)}
          className="mt-4 block rounded-full bg-accent px-5 py-3 text-center font-medium text-accent-ink"
        >
          Download CV
        </a>
      </div>
    </div>
  );
}
