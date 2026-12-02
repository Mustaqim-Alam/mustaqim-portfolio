import type { ReactNode } from "react";

// Two-column section: title on the left, content on the right (stacked on mobile).
export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 sm:py-20">
      <div className="on-scroll grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <div>
          <h2 id={`${id}-title`} className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
            {title}
          </h2>
          {note && <p className="mt-2 max-w-[22ch] text-[0.95rem] text-muted">{note}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
