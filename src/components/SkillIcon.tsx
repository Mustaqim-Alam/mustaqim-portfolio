import type { CSSProperties, ReactNode } from "react";
import {
  siBootstrap,
  siCss,
  siDocker,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siGitlab,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siReact,
  siReacttable,
  siRedux,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

// Brand logos from Simple Icons (CC0). Add a skill here to give it a logo.
const brands: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  HTML5: siHtml5,
  CSS3: siCss,
  React: siReact,
  "Next.js": siNextdotjs,
  "Redux Toolkit": siRedux,
  "Tailwind CSS": siTailwindcss,
  Bootstrap: siBootstrap,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  Express: siExpress,
  Firebase: siFirebase,
  "React Table": siReacttable,
  JWT: siJsonwebtokens,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  Git: siGit,
  GitHub: siGithub,
  GitLab: siGitlab,
  Postman: siPostman,
  Docker: siDocker,
  Linux: siLinux,
};

// Skills with no brand logo in Simple Icons get a plain line icon.
const generic: Record<string, ReactNode> = {
  SQL: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  "REST APIs": <path d="M8 4c-2 0-2.5 1-2.5 2.5V9c0 1.5-1 2.5-2 3 1 .5 2 1.5 2 3v2.5C5.5 19 6 20 8 20M16 4c2 0 2.5 1 2.5 2.5V9c0 1.5 1 2.5 2 3-1 .5-2 1.5-2 3v2.5c0 1.5-.5 2.5-2.5 2.5" />,
  "Role-based access": (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6Z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  "VS Code": <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  AWS: <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.1 4.5 4.5 0 0 0 7 18Z" />,
};
const fallback = <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />;

// Very dark brand colours (Next.js, Express, GitHub…) would vanish on the
// dark theme, so those keep the text colour on hover.
function hoverColour(hex: string): string | undefined {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.12 ? undefined : `#${hex}`;
}

// One skill: logo + name. Logos use the text colour and turn to the
// brand colour when the tile is hovered.
// small: a compact chip, used for the tech list on project cards.
export function SkillTile({ name, dashed = false, small = false }: { name: string; dashed?: boolean; small?: boolean }) {
  const iconSize = small ? "size-3.5" : "size-[18px]";
  const brand = brands[name];
  const brandColour = brand ? hoverColour(brand.hex) : undefined;

  return (
    <li
      className={`group inline-flex items-center rounded-lg border bg-surface transition-colors hover:border-accent ${
        small ? "gap-1.5 px-2 py-0.5 text-xs" : "gap-2.5 px-3 py-2 text-[0.95rem]"
      } ${
        dashed ? "border-dashed border-muted/50" : "border-line"
      }`}
      style={brandColour ? ({ "--brand": brandColour } as CSSProperties) : undefined}
    >
      {brand ? (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`${iconSize} shrink-0 fill-current text-ink transition-colors ${brandColour ? "group-hover:text-(--brand)" : ""}`}
        >
          <path d={brand.path} />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`${iconSize} shrink-0 text-ink transition-colors group-hover:text-accent-text`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {generic[name] ?? fallback}
        </svg>
      )}
      <span>{name}</span>
    </li>
  );
}
