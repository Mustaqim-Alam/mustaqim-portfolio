import type { MetadataRoute } from "next";
import { links } from "@/data/profile";

// Built once into /sitemap.xml (the site is a static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: links.site, changeFrequency: "monthly", priority: 1 }];
}
