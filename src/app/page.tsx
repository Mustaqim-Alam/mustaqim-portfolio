import Image from "next/image";
import type { CSSProperties } from "react";
import { CopyEmail } from "@/components/CopyEmail";
import { LogoMark } from "@/components/LogoMark";
import { MobileNav } from "@/components/MobileNav";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollEffects } from "@/components/ScrollEffects";
import { Section } from "@/components/Section";
import { SkillTile } from "@/components/SkillIcon";
import { StackPath } from "@/components/StackPath";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siGithub } from "simple-icons";
import { availability, education, experience, learning, links, profile, projects, services, skills } from "@/data/profile";

const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

// Order of each element in the opening reveal (see .reveal in globals.css).
const step = (i: number) => ({ "--i": i }) as CSSProperties;

const textLink =
  "font-medium text-accent-text underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent";

export default function Home() {
  return (
    <>
      {/* Opening animation: the logo assembles, a bar fills, then the splash
          fades away and the page rises in. Pure CSS (.intro-* and .reveal in
          globals.css), skipped for people who prefer reduced motion. */}
      <div aria-hidden="true" className="intro-splash fixed inset-0 z-60 grid place-items-center bg-bg">
        <div className="flex flex-col items-center">
          <LogoMark className="h-14 w-auto text-ink sm:h-16" />
          <span className="intro-bar mt-7 block h-0.5 w-28 overflow-hidden rounded-full bg-line">
            <span className="block h-full w-full bg-accent" />
          </span>
        </div>
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="reveal sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" aria-label={`${profile.name}, back to top`} className="flex items-center rounded-md">
            <LogoMark className="h-8 w-auto text-ink" />
          </a>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-7 text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link text-muted transition-colors hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href={links.resume}
              download={links.resumeFileName}
              className="hidden rounded-full bg-accent px-4 py-2 text-[0.95rem] font-medium text-accent-ink transition-opacity hover:opacity-90 md:inline-block"
            >
              Download CV
            </a>
            <MobileNav items={nav} resume={links.resume} resumeFileName={links.resumeFileName} />
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero: fills the first screen on desktop. Text left, photo right,
            and a strip of key facts along the bottom. */}
        <section id="top" aria-label="Introduction" className="relative isolate flex flex-col pt-10 sm:pt-14 lg:min-h-[calc(100svh-4rem)] lg:pt-12">
          {/* Faint dot grid behind the hero (full browser width) */}
          <div aria-hidden="true" className="hero-bg pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2" />

          <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              {/* Phones: a small round photo beside the status badge */}
              <div className="reveal flex items-center gap-4" style={step(1)}>
                {profile.photo && (
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-accent lg:hidden">
                    <Image src={profile.photo} alt={`Photo of ${profile.name}`} fill sizes="4rem" className="object-cover object-top" />
                  </span>
                )}
                <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
                  <span aria-hidden="true" className="size-2 rounded-full bg-signal motion-safe:animate-pulse" />
                  {profile.status}
                </p>
              </div>

              {/* First name small at the start, middle name large, last name small at the end.
                  w-fit makes the heading as wide as the middle name, so "end" lines up with it. */}
              <h1 className="mt-7 flex w-fit max-w-full flex-col font-display font-bold">
                <span className="reveal self-start text-[clamp(1.25rem,2.6vw,1.85rem)] font-semibold leading-none tracking-tight text-muted" style={step(2)}>
                  {profile.nameParts.first}{" "}
                </span>
                <span className="reveal text-[clamp(3.2rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.035em]" style={step(3)}>
                  {profile.nameParts.middle}{" "}
                </span>
                <span className="reveal self-end text-[clamp(1.25rem,2.6vw,1.85rem)] font-semibold leading-none tracking-tight text-accent-text" style={step(4)}>
                  {profile.nameParts.last}
                </span>
              </h1>

              <p className="reveal mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-medium sm:text-2xl" style={step(5)}>
                {profile.role}
                <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
                <span className="inline-flex items-center gap-1.5 font-sans text-base font-normal text-muted">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 text-accent-text" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  {profile.location}
                </span>
              </p>

              <p className="reveal mt-5 max-w-[52ch] text-lg leading-relaxed text-muted" style={step(6)}>
                {profile.intro}
              </p>

              <div className="reveal mt-8 flex flex-wrap items-center gap-3" style={step(7)}>
                <a
                  href={`mailto:${links.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-ink transition-opacity hover:opacity-90 sm:w-auto"
                >
                  Email me
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a
                  href={links.resume}
                  download={links.resumeFileName}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface px-6 py-3 font-medium transition-colors hover:border-accent hover:text-accent-text sm:flex-none"
                >
                  Download CV
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                  </svg>
                </a>
                <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-line sm:block" />
                <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={`${iconLink} size-11`}>
                  <GitHubIcon />
                </a>
                <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={`${iconLink} size-11`}>
                  <LinkedInIcon />
                </a>
              </div>

              {/* Terminal on phones and tablets: under the buttons */}
              <div className="reveal lg:hidden" style={step(8)}>
                <StackPath className="mt-10 max-w-sm" />
              </div>
            </div>

            {/* Large screens: photo on a soft glow, terminal over its lower-left corner */}
            <div className="reveal-photo relative hidden pb-14 lg:block" style={step(2)}>
              <ProfilePhoto>
                <div className="reveal absolute -bottom-14 -left-20 w-80" style={step(6)}>
                  <StackPath />
                </div>
              </ProfilePhoto>
            </div>
          </div>

          {/* Key facts */}
          <dl className="reveal mt-14 grid grid-cols-2 border-t border-line lg:mt-16 lg:grid-cols-4" style={step(9)}>
            {profile.highlights.map((h, i) => (
              <div
                key={h.label}
                className={`flex flex-col gap-1 py-5 pr-4 lg:px-6 lg:first:pl-0 ${i % 2 === 1 ? "pl-4 border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
              >
                <dt className="order-last text-sm text-muted">{h.label}</dt>
                <dd className="font-display text-xl font-semibold tracking-tight min-[380px]:text-2xl sm:text-3xl">{h.value}</dd>
              </div>
            ))}
            <div className="flex flex-col gap-1 border-l border-t border-line py-5 pl-4 lg:border-t-0 lg:px-6">
              <dt className="order-last text-sm text-muted">{profile.relocationShort}</dt>
              <dd className="inline-flex items-center gap-1.5 font-display text-xl font-semibold tracking-tight min-[380px]:text-2xl sm:gap-2 sm:text-3xl">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-accent-text sm:size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
                </svg>
                Anywhere
              </dd>
            </div>
          </dl>
        </section>

        {/* Experience */}
        <Section id="experience" title="Experience">
          <ol>
            {experience.map((job) => {
              // The current job shows every point; older jobs show two and
              // fold the rest behind "Show more".
              const shown = job.current ? job.points : job.points.slice(0, 2);
              const rest = job.current ? [] : job.points.slice(2);
              return (
                <li key={job.company} className="relative border-l border-line pb-12 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-1.75 top-2 size-3.5 rounded-full ${
                      job.current ? "bg-signal ring-4 ring-bg" : "border-2 border-muted/60 bg-bg"
                    }`}
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-display text-xl font-semibold tracking-tight">{job.role}</h3>
                    <p className="text-[0.95rem] text-muted tabular-nums sm:whitespace-nowrap">
                      {job.start} – {job.end}
                    </p>
                  </div>
                  <p className="mt-1 text-muted">
                    <span className="font-medium text-ink">{job.company}</span>, {job.place}
                    {job.current && (
                      <span className="ml-2.5 rounded-full bg-accent-soft px-2 py-0.5 align-middle text-xs font-medium text-accent-text">
                        Current
                      </span>
                    )}
                  </p>
                  <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 marker:text-muted">
                    {shown.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {rest.length > 0 && (
                    <details className="more mt-2 max-w-[68ch]">
                      <summary className="cursor-pointer list-none pl-5 text-[0.95rem] font-medium text-accent-text">
                        <span className="when-closed">Show {rest.length} more</span>
                        <span className="when-open">Show less</span>
                      </summary>
                      <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-muted">
                        {rest.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </li>
              );
            })}
          </ol>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects" note="Work in progress and personal builds.">
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills" note="What I use at work today.">
          <div className="divide-y divide-line border-y border-line">
            {skills.map((row) => (
              <div key={row.group} className="grid gap-3 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <h3 className="pt-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  {row.group}
                </h3>
                <div>
                  <ul aria-label={row.group} className="flex flex-wrap gap-2">
                    {row.items.map((name) => (
                      <SkillTile key={name} name={name} />
                    ))}
                  </ul>
                  {row.detail && <p className="mt-3 text-[0.95rem] text-muted">{row.detail}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-accent-soft px-5 py-5 sm:px-6">
            <p className="flex items-center gap-2.5 font-medium">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-signal motion-safe:animate-pulse" />
              Learning now
            </p>
            <ul aria-label="Learning now" className="mt-3 flex flex-wrap gap-2">
              {learning.items.map((name) => (
                <SkillTile key={name} name={name} dashed />
              ))}
            </ul>
            <p className="mt-3 text-[0.95rem] text-muted">{learning.note}</p>
          </div>
        </Section>

        {/* Education */}
        <Section id="education" title="Education">
          <ul className="grid gap-4 md:grid-cols-2">
            {education.map((ed, i) => (
              <li
                key={ed.degree}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/60 sm:p-6"
              >
                {/* Big faded degree code in the corner */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[6.5rem] font-bold leading-none tracking-tighter text-ink/4 transition-colors group-hover:text-accent/10"
                >
                  {ed.short}
                </span>

                <div className="relative flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-text">
                    <CapIcon />
                  </span>
                  <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-xs text-muted tabular-nums">
                    {ed.period}
                  </span>
                </div>

                <p className="relative mt-5 font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
                  {ed.level} · {ed.short}
                </p>
                <h3 className="relative mt-1 font-display text-lg font-semibold tracking-tight">{ed.degree}</h3>
                <p className="relative mt-1 text-[0.95rem] text-muted">{ed.school}</p>
                <p className="relative mt-1.5 flex items-center gap-1.5 text-sm text-muted">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 shrink-0 text-accent-text" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  {ed.place}
                </p>

                {/* Result with a bar that fills when the section scrolls in */}
                <div className="relative mt-auto pt-6">
                  <p className="flex items-baseline gap-1.5">
                    <span className="font-display text-2xl font-semibold tracking-tight">{ed.result}</span>
                    <span className="text-sm text-muted">{ed.scale}</span>
                  </p>
                  <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-line/70">
                    <div className="edu-bar h-full rounded-full bg-accent" style={{ width: `${ed.score}%`, ...step(i) }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Services, for freelance clients */}
        <Section id="services" title="Services" note="Available for freelance and contract work.">
          <ul className="grid gap-4 sm:grid-cols-3">
            {services.map((s) => (
              <li key={s.title} className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent-text">
                  <ServiceIcon icon={s.icon} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.95rem] text-muted">
            Have a project in mind?{" "}
            <a href={`mailto:${links.email}?subject=Project%20enquiry`} className={textLink}>
              Tell me about it
            </a>
            .
          </p>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact" note={profile.location}>
          <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Have a role or a project in mind? <span className="text-accent-text">Let&apos;s talk.</span>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`mailto:${links.email}`}
              className="font-display text-[clamp(1.35rem,3.6vw+0.4rem,2.5rem)] font-semibold tracking-tight wrap-break-word underline decoration-line decoration-2 underline-offset-[0.2em] transition-colors hover:text-accent-text hover:decoration-accent"
            >
              {links.email}
            </a>
            <CopyEmail email={links.email} />
          </div>
          <ul aria-label="Open to" className="mt-6 flex flex-wrap gap-2">
            {availability.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[0.95rem]"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
                {item}
              </li>
            ))}
          </ul>
          {links.showPhone && (
            <p className="mt-5">
              Phone:{" "}
              <a href={`tel:${links.phone.replace(/\s/g, "")}`} className={textLink}>
                {links.phone}
              </a>
            </p>
          )}
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <LogoMark className="h-5 w-auto text-ink" />
            <p>© {new Date().getFullYear()} {profile.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconLink}>
              <GitHubIcon />
            </a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconLink}>
              <LinkedInIcon />
            </a>
            <a href="#top" className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 transition-colors hover:border-accent hover:text-accent-text">
              Back to top
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      <ScrollEffects />
      {/* Tells search engines who this page is about. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    </>
  );
}

const iconLink =
  "grid size-9 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent-text";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: links.site,
  email: `mailto:${links.email}`,
  image: `${links.site}${profile.photo}`,
  address: { "@type": "PostalAddress", addressLocality: "Chandigarh", addressCountry: "IN" },
  sameAs: [links.github, links.linkedin],
  knowsAbout: ["Next.js", "React", "Node.js", "Express", "PostgreSQL", "MongoDB", "TypeScript"],
};

function ServiceIcon({ icon }: { icon: (typeof services)[number]["icon"] }) {
  const paths = {
    web: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      </>
    ),
    app: (
      <>
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </>
    ),
    api: (
      <>
        <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
        <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[icon]}
    </svg>
  );
}

function CapIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" />
      <path d="M6 11.3V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.7" />
      <path d="M22 9.5V15" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] fill-current">
      <path d={siGithub.path} />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] fill-current">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
