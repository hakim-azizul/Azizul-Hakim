# Azizul Hakim — Developer Portfolio

A static, frontend-only personal portfolio for Azizul Hakim, a Junior Full-Stack Web Developer. It showcases real projects, technical skills, education, a short about section and contact links. There is **no backend, no form, no API route and no environment variable** — the whole site prerenders as static files and deploys directly to Vercel.

## Stack

- Next.js 16 (App Router, Turbopack, React Compiler)
- React 19, TypeScript (strict)
- Tailwind CSS v4 with design tokens in `src/app/globals.css`
- shadcn/ui primitives with `@base-ui/react`
- next-themes, motion, lenis, sonner
- Geist Sans / Geist Mono via `geist`
- lucide-react (UI icons) and `@icons-pack/react-simple-icons` (brand icons)

## Scripts

```bash
npm run dev        # development server
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm run start      # serve the production build
```

## Folder structure

```text
src/
  app/                 # layout, page, globals.css, metadata files
    layout.tsx         # metadata, JSON-LD, providers, theme
    page.tsx           # section composition
    globals.css        # design tokens + utilities
    opengraph-image.tsx / twitter-image.tsx
    sitemap.ts / robots.ts
  components/
    page/              # one file per section + small client parts
    providers/         # Lenis smooth-scroll provider
    ui/                # shadcn primitives + shared primitives
    ThemeProvider.tsx
  data/                # ALL editable content lives here
    about.ts, hero.ts, nav.ts, projects.ts,
    skills.ts, socials.ts, timeline.ts
  lib/hooks/           # reduced motion and tilt helpers
public/
  hero_profile.png
  projects/            # project screenshots
  Azizul-Hakim-Resume.pdf
```

## Editing content

Change text and links in `src/data/*` — not in components:

- `socials.ts` — name, email, GitHub, LinkedIn, resume path, `siteUrl`, contact copy
- `hero.ts` — name, roles, pitch, availability, floating labels, code-card facts
- `projects.ts` — project titles, descriptions, tags, links, screenshot paths
- `skills.ts` — categories, skills, icon keys
- `timeline.ts` — journey entries (fill the `TODO(azizul)` comments)
- `about.ts` — bio paragraphs, education, focus points, languages
- `nav.ts` — primary navigation links (hashes must match section ids)

### Adding a project

1. Add an object to `projects` in `src/data/projects.ts` with a unique `slug`, a `problem` line, tags, `liveLink`, `githubLink`, and `image`/`imageWidth`/`imageHeight`.
2. Put the screenshot in `public/projects/your-project.png` (local files only — no remote image domains).
3. If no screenshot exists, omit `image`; the UI renders a gradient placeholder with the project initials.
4. Set `isShowcase: true` to make a project the large featured card.

## Theme and accessibility

Dark is the default; the toggle persists the choice with next-themes. All motion respects `prefers-reduced-motion`. Every section uses the shared `page-container` utility and tokenized colours.

## Deploy on Vercel

1. Push the repo to GitHub.
2. Import it in Vercel; the framework preset is detected automatically.
3. No build command, output directory or environment variables need overriding.
4. Deploy. Replace `siteUrl` in `src/data/socials.ts` with the live URL before the final deploy so metadata, sitemap and JSON-LD are correct.

## Known TODOs

- Replace `siteUrl` in `src/data/socials.ts`.
- Add the bootcamp provider and dates in `src/data/timeline.ts`.
- Optionally add a dedicated public email in `src/data/socials.ts`.
- Add a real `src/app/icon.*` if you want a branded favicon; currently only `favicon.ico` exists.
