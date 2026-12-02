import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";

// The photo in the hero. It is checked when the site builds: if
// the file profile.photo names in /public is missing,
// a card with your initials is shown instead of a broken image.
// Anything passed as children (the terminal) is placed relative to the photo.
export function ProfilePhoto({ children }: { children?: ReactNode }) {
  const { photo, name, nameParts } = profile;
  const hasPhoto = photo !== "" && existsSync(path.join(process.cwd(), "public", photo));
  const initials = `${nameParts.middle[0]}${nameParts.last[0]}`;

  return (
    <div className="relative w-full max-w-52 sm:max-w-64 lg:ml-auto lg:max-w-88">
      {/* Offset accent frame behind the photo */}
      <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-accent" />
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-line bg-surface">
        {hasPhoto ? (
          <Image
            src={photo}
            alt={`Photo of ${name}`}
            fill
            priority
            sizes="(min-width: 1024px) 22rem, 16rem"
            className="object-cover object-top"
          />
        ) : (
          <div aria-hidden="true" className="grid size-full place-items-center bg-accent-soft">
            <span className="font-display text-7xl font-bold tracking-tight text-accent-text">{initials}</span>
          </div>
        )}
      </div>
      {children}
    </div>
  );
}
