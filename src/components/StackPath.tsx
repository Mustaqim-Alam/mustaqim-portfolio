import type { CSSProperties, ReactNode } from "react";
import { stack } from "@/data/profile";

// A small terminal that types out one request going through the three
// layers, line by line, once on page load. Pure CSS (.term-* in
// globals.css); shows everything at once for reduced motion.
const CHAR_MS = 22; // typing speed per character
const PAUSE_MS = 200; // pause between lines
// Typing starts once the opening animation has revealed the terminal.
const START_MS = 2400;

type Line = { text: string; render: ReactNode };

const lines: Line[] = [
  {
    text: "$ GET /dashboard",
    render: (
      <>
        <span className="text-accent-text">$</span> GET /dashboard
      </>
    ),
  },
  ...stack.map((s) => {
    const label = s.layer.padEnd(4, " ");
    return {
      text: `  ${label} ${s.tools}`,
      render: (
        <>
          {"  "}
          <span className="text-accent-text">{label}</span> <span className="text-muted">{s.tools}</span>
        </>
      ),
    };
  }),
  {
    text: "  200 OK, built end to end",
    render: (
      <>
        {"  "}
        <span className="rounded-sm bg-accent px-[0.5ch] text-accent-ink">200 OK</span>
        <span className="text-muted">, built end to end</span>
      </>
    ),
  },
];

// When each line starts and how long it types for; the cursor comes last.
const timed = lines.reduce<(Line & { start: number; duration: number })[]>((acc, line) => {
  const prev = acc[acc.length - 1];
  const start = prev ? prev.start + prev.duration + PAUSE_MS : START_MS;
  return [...acc, { ...line, start, duration: line.text.length * CHAR_MS }];
}, []);
const last = timed[timed.length - 1];
const cursorDelay = last.start + last.duration + PAUSE_MS;

export function StackPath({ className = "" }: { className?: string }) {
  return (
    <figure
      className={`overflow-hidden rounded-xl border border-line bg-surface shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)] ${className}`}
    >
      <figcaption className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-line" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-line" />
        <span className="ml-2 font-mono text-xs text-muted">from click to database</span>
      </figcaption>

      <pre className="px-4 py-3.5 font-mono text-[0.8rem] leading-[1.7]">
        {timed.map((line) => (
          <span
            key={line.text}
            className="term-line"
            style={{ "--n": line.text.length, "--d": `${line.start}ms`, "--t": `${line.duration}ms` } as CSSProperties}
          >
            {line.render}
          </span>
        ))}
        <span className="term-cursor" style={{ "--d": `${cursorDelay}ms` } as CSSProperties}>
          <span className="text-accent-text">$</span>{" "}
          <span aria-hidden="true" className="term-caret" />
        </span>
      </pre>
    </figure>
  );
}
