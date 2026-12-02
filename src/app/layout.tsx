import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { links } from "@/data/profile";
import "./globals.css";

const schibsted = localFont({
  src: "./fonts/SchibstedGrotesk-Variable.woff2",
  variable: "--font-schibsted",
  weight: "400 900",
  display: "swap",
});

const plex = localFont({
  src: [
    { path: "./fonts/IBMPlexSans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexSans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IBMPlexSans-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(links.site),
  title: "Md Mustaqim Alam | Full Stack Developer (Next.js, Node.js)",
  description:
    "Full stack developer in Chandigarh, India, building web applications with Next.js, React, Node.js, PostgreSQL and MongoDB. Open to full-time roles, freelance work and relocation in India or abroad.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Md Mustaqim Alam | Full Stack Developer",
    description:
      "Next.js, React, Node.js, PostgreSQL and MongoDB. Open to full-time roles, freelance work and relocation in India or abroad.",
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffcf2" },
    { media: "(prefers-color-scheme: dark)", color: "#252422" },
  ],
};

// Runs before first paint:
// - theme: saved choice first, otherwise the device setting;
// - data-js: lets CSS hide sections that fade in on scroll (only with JS);
// - data-intro="skip": the opening animation plays once per browser session.
const headScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","");try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t)}catch(e){}try{if(sessionStorage.getItem("intro-seen")){d.setAttribute("data-intro","skip")}else{sessionStorage.setItem("intro-seen","1")}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning className={`${schibsted.variable} ${plex.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
