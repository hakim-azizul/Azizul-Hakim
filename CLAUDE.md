Personal portfolio of Azizul Hakim (Junior Full-Stack Web Developer). Static, frontend-only
Next.js 16 site (App Router, Turbopack, React Compiler, React 19, TypeScript strict,
Tailwind v4). No backend, API routes, env vars or contact form. Full design brief: `AGENTS.md`.
Next.js 16 differs from older versions: check `node_modules/next/dist/docs/` before using an API.

## Commands
- `npm run dev` · `npm run lint` · `npm run typecheck` · `npm run build` · `npm run start`
- `npm run build` first runs `check:assets` (scripts/check-assets.mjs): every `/...png|pdf` path
  in `src/data` and `src/components` must exist in `public/` with exact case.

## Folder map
- `src/app/` layout (metadata, JSON-LD, providers, Navbar/Footer), `page.tsx` (Hero → Projects →
  Skills → AboutEducation → Contact), `globals.css` (all design tokens), icon/OG/sitemap files
- `src/components/page/` section components and their client pieces (kebab-case files)
- `src/components/ui/` shared primitives: Button, Badge, Card, Section, Reveal, SpotlightCard,
  TechBadge, BrandIcon, social icons, Toaster, CircuitBackground
- `src/data/` all content: projects, skills, hero, about, nav, socials, timeline, background
- `src/lib/` `circuit-engine.ts`, `utils.ts` (`cn`), hooks `use-reduced-motion`, `use-tilt`
- `public/` resume PDF, profile images, `projects/*.png` screenshots

## Editing projects
- Only `src/data/projects.ts`. The one `isShowcase: true` project renders as the Featured card
  (`project-showcase.tsx`); the rest are `gridProjects` in "More projects" (`project-filters.tsx`
  → `project-card.tsx`). Filters are All / Full-Stack / Frontend, from `category`.
  Card widths come from position (`spanClass`), not data. Cards show `problem` and the first 4 `tags`.
- There is no All Projects page: "View All Projects" links to `socials.repositories` (GitHub).
- Screenshots: `public/projects/<slug>.png`, PNG, ~1740–1900 × 880–940 (about 2:1). Set
  `imageWidth`/`imageHeight` to the real pixel size; it drives the aspect ratio. No image → initials placeholder.
- Never invent features, claims or links.

## Editing skills
- Only `src/data/skills.ts` (`skillStages`, rendered by `skill-path.tsx`). "Used in" comes from
  project `tags` (`aliases` = other spellings). New icon: `SkillIconKey` + entry in `ui/brand-icon.tsx`.

## Circuit background
- `ui/circuit-background.tsx` mounts one fixed canvas in `layout.tsx` and runs
  `createCircuitEngine` from `src/lib/circuit-engine.ts` (framework-free, all state in a closure).
- Tune it in `src/data/background.ts` (`circuitConfig`). Colors come from `--fx-dot-rgb` /
  `--fx-acc-rgb`; a MutationObserver redraws on theme change. It respects reduced motion,
  pauses when the tab is hidden and ignores pointers over interactive elements.

## Design rules
- Use tokens only (`bg-background`, `bg-surface`, `bg-elevated`, `text-foreground`,
  `text-muted-foreground`, `border-border`, `text-accent`, `bg-accent`). No raw hex in components.
- Accent is emerald (`#047857` light, `#10b981` dark); use it sparingly for actions and highlights.
- Dark is the default theme (next-themes, class attribute, system off); check both themes.
- Fonts: Geist Sans for text, Geist Mono for eyebrows, badges and metadata.
- Section shell: `page-container py-16 md:py-24`, mono uppercase accent eyebrow, then
  `text-3xl md:text-4xl font-semibold tracking-tight` heading.
- Interactive elements use `focus-ring`; transitions use `duration-fast` / `duration-base`.
- Motion: `motion/react` with ease `[0.22, 1, 0.36, 1]`, `Reveal` for scroll fades; every
  animation must honour `useReducedMotion` or the CSS reduced-motion rules.

## Working rules
- Keep the existing theme, components and patterns. Add no new dependencies without asking.
- After each finished step run `npm run lint`, `npm run typecheck` and `npm run build`,
  report the results, then stop and give the commit commands.
- The user commits. Give `git add ...` and `git commit -m "..."` commands ending with
  `git push`. No Co-Authored-By line. Never commit or push yourself.
