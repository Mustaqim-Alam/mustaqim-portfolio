# Md Mustaqim Alam: portfolio

A one-page portfolio built with Next.js 16, TypeScript and Tailwind CSS, with light and dark themes. It builds to a fully static site, so hosting is free.

## 1. Run it on your laptop

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Change the content

All the text is in one file: `src/data/profile.ts`. Edit these before you publish:

- `links.github` and `links.linkedin`: your real profile URLs.
- `links.resume`: save your corrected CV as `public/resume.pdf`. The "Download CV" buttons point to it.
- `projects[].code` and `projects[].demo`: your GitHub repo and live demo links. An empty string `""` hides that link.
- `links.showPhone`: set it to `true` to show your phone number in the Contact section.
- `learning`: update it as you finish Docker and AWS.

## 3. Publish it free on Vercel

1. Push this folder to a new GitHub repository.
2. Sign in at https://vercel.com with GitHub and choose **Add New > Project**.
3. Pick the repository and click **Deploy**. Vercel detects Next.js on its own.
4. You get a link such as `mustaqim-alam.vercel.app`. Put it on your CV, Naukri and LinkedIn.

Every push to GitHub redeploys the site automatically.

## Project structure

```
src/
  app/
    layout.tsx        fonts, page title, theme script
    page.tsx          the whole page layout
    globals.css       colours for light and dark themes
    fonts/            Schibsted Grotesk and IBM Plex Sans (open licence)
  components/
    LogoMark.tsx      the <Ma/> logo in the header
    StackPath.tsx     the "From click to database" card in the hero
    ThemeToggle.tsx   the light/dark switch
    Section.tsx       the two-column section layout
  data/
    profile.ts        all your text and links
```

## Colours

Change the colours in `src/app/globals.css`. The palette is #fffcf2, #ccc5b9, #403d39, #252422 and #eb5e28. Each theme has the same names (`--bg`, `--ink`, `--accent` and so on), so one edit changes the whole page.

Logo files (SVG) are in `public/brand`.
