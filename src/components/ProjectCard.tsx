import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { Project } from "@/data/profile";
import { SkillTile } from "@/components/SkillIcon";

// Tech chips shown on a card; the rest go into a "+N more" chip.
const MAX_TECH = 5;

// One project. The screenshot (project.image in /public) is checked when the
// site builds; if it is missing, a drawn app-window placeholder is shown.
export function ProjectCard({ project }: { project: Project }) {
  const hasImage = project.image !== "" && existsSync(path.join(process.cwd(), "public", project.image));
  const featured = project.featured ?? false;

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/60 ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1.1fr_1fr]" : "flex flex-col"
      }`}
    >
      {/* Screenshot in a browser frame */}
      <div className={`flex flex-col border-line bg-bg ${featured ? "border-b md:border-b-0 md:border-r" : "border-b"}`}>
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          <span aria-hidden="true" className="size-2 rounded-full bg-line" />
          <span aria-hidden="true" className="size-2 rounded-full bg-line" />
        </div>
        <div className={`relative aspect-5/2 overflow-hidden ${featured ? "md:aspect-auto md:min-h-40 md:flex-1" : ""}`}>
          {hasImage ? (
            <Image
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              fill
              sizes={featured ? "(min-width: 768px) 36rem, 100vw" : "(min-width: 768px) 28rem, 100vw"}
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <AppSketch label={project.name} kind={project.sketch ?? "dashboard"} />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-text">{project.kind}</p>
          <p className="text-sm text-muted tabular-nums">{project.period}</p>
        </div>
        <h3 className="mt-1 font-display text-lg font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-1 text-sm">{project.summary}</p>
        <ul className="mt-2 space-y-0.5 text-[0.8125rem] text-muted">
          {project.points.map((point) => (
            <li key={point} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
              {point}
            </li>
          ))}
        </ul>
        <ul aria-label={`${project.name} tech stack`} className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.slice(0, MAX_TECH).map((t) => (
            <SkillTile key={t} name={t} small />
          ))}
          {project.tech.length > MAX_TECH && (
            <li
              title={project.tech.slice(MAX_TECH).join(", ")}
              className="inline-flex items-center rounded-lg border border-line bg-surface px-2 py-0.5 text-xs text-muted"
            >
              +{project.tech.length - MAX_TECH} more
            </li>
          )}
        </ul>

        <div className="mt-auto pt-4">
          {project.code || project.demo ? (
            <p className="flex flex-wrap gap-2.5">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[0.8125rem] font-medium text-accent-ink transition-opacity hover:opacity-90"
                >
                  Live demo <Arrow />
                </a>
              )}
              {project.code && (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1 text-[0.8125rem] font-medium transition-colors hover:border-accent hover:text-accent-text"
                >
                  View code <Arrow />
                </a>
              )}
            </p>
          ) : (
            project.note && (
              <p className="flex items-center gap-2 text-sm text-muted">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                {project.note}
              </p>
            )
          )}
        </div>
      </div>
    </article>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

// A drawn app window used until a real screenshot is added.
// kind picks the layout: an admin dashboard, a CV editor or a shop.
function AppSketch({ label, kind }: { label: string; kind: "dashboard" | "cv" | "shop" }) {
  const block = "rounded-md border border-line/80 bg-surface";
  return (
    <div aria-hidden="true" className="absolute inset-0 flex flex-col gap-1.5 bg-accent-soft/60 p-2.5">
      <span className="font-display text-sm font-semibold tracking-tight text-ink/80">{label}</span>

      {kind === "dashboard" && (
        <div className="flex flex-1 gap-3">
          <div className="hidden w-1/5 flex-col gap-2 sm:flex">
            <span className="h-2.5 w-3/4 rounded-sm bg-accent/70" />
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-2 w-full rounded-sm bg-line/80" />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`h-7 ${block}`} />
              ))}
            </div>
            <div className={`flex flex-1 items-end gap-1.5 p-3 ${block}`}>
              {[40, 65, 35, 80, 55, 70, 45, 90].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-sm bg-accent/50" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {kind === "cv" && (
        <div className="flex flex-1 gap-3">
          <div className="flex w-2/5 flex-col gap-2">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`h-4 ${block}`} />
            ))}
            <span className="mt-auto h-5 w-2/3 rounded-full bg-accent/70" />
          </div>
          <div className="flex flex-1 flex-col gap-1.5 rounded-md bg-surface p-3 shadow-sm">
            <span className="h-2.5 w-1/2 rounded-sm bg-ink/60" />
            <span className="h-1.5 w-1/3 rounded-sm bg-accent/60" />
            {[90, 75, 85, 60, 80, 70].map((w, i) => (
              <span key={i} className="mt-1 h-1.5 rounded-sm bg-line" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      )}

      {kind === "shop" && (
        <div className="grid flex-1 grid-cols-3 gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={`flex flex-col gap-1.5 p-2 ${block}`}>
              <span className="flex-1 rounded-sm bg-accent/25" />
              <span className="h-1.5 w-3/4 rounded-sm bg-line" />
              <span className="h-1.5 w-1/3 rounded-sm bg-accent/60" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
