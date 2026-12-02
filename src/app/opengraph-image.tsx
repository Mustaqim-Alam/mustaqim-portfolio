import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

// The picture shown when the site link is shared (LinkedIn, WhatsApp, X…).
// Generated once at build time.
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Built once at build time (the site is a static export).
export const dynamic = "force-static";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "assets/og-photo.png"), "base64");

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#fffcf2", color: "#252422" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 72px" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
            <span style={{ color: "#eb5e28" }}>&lt;</span>Ma<span style={{ color: "#eb5e28" }}>/&gt;</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 40, fontWeight: 700, lineHeight: 1 }}>
            <span style={{ fontSize: 40, color: "#625d56" }}>{profile.nameParts.first}</span>
            <span style={{ fontSize: 110, letterSpacing: -3 }}>{profile.nameParts.middle}</span>
            <span style={{ fontSize: 40, color: "#b5451b" }}>{profile.nameParts.last}</span>
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 34, color: "#403d39" }}>{profile.role}</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 24, color: "#625d56" }}>
            Next.js · Node.js · Express · PostgreSQL
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", paddingRight: 72 }}>
          <div style={{ display: "flex", border: "4px solid #eb5e28", borderRadius: 28, padding: 10 }}>
            {/* ImageResponse renders plain <img>; next/image does not apply here. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`data:image/png;base64,${photo}`}
              width={340}
              height={372}
              style={{ borderRadius: 20, objectFit: "cover" }}
              alt=""
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
