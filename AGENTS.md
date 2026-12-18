# AGENTS.md

## Project

Multi-page Next.js 15 portfolio (App Router, React 19, TypeScript), statically exported for GitHub Pages. Content is data-driven:

- `data/site.ts` — identity, email, social links, resume path
- `data/resume.ts` — experience, education, skills, awards, positions
- `data/projects.ts` — all project case studies: copy, media, tech, links, sections, category, `ai`, optional `team`
- `content/blog/*.mdx` — MDX posts with frontmatter
- `public/` — resume PDF, project media, `.nojekyll`

The resume PDF is `data/resume_latest_SEPT26.pdf`; it is published as `public/resume.pdf`. Keep the TS content and PDF in sync. The phone number in `data/resume.ts` is intentionally not rendered.

## Commands

Use Deno as the task runner. Do not introduce npm/yarn/pnpm workflows.

- `deno install` — install `package.json` dependencies into `node_modules` (lockfile: `deno.lock`)
- `deno task dev` — dev server at http://localhost:3000
- `deno task build` — production build, type-check, and static export to `out/`
- `deno task start` — serve `out/` with `scripts/serve.ts`; `PORT=3200` changes the port
- `deno task lint` — script exists, but no ESLint config is checked in, so it may prompt for setup; don't treat it as a reliable check

There is no test suite. Verify changes with `deno task build` and manual route checks. For a default (empty base path) export, `python3 -m http.server 3200 --directory out` also works. For a project-site build, serve with the same `NEXT_PUBLIC_BASE_PATH` used at build time.

Do not run `deno task dev` and `deno task build` at the same time; both use `.next`. If a build fails with missing chunk/module errors, stop dev, remove `.next` and `out`, and rebuild.

## Layout

- `app/` — App Router routes; there is no `src/`
  - `/` is a minimal link hub, intentionally not the full portfolio
  - `/projects` filters all projects; `/projects/[slug]` is the case-study template
  - `/blog` and `/blog/[slug]` render MDX from `content/blog/`
  - `/about`, `/contact`, 404, sitemap, and robots
- `components/` — shared UI (header, footer, cards, filters, tags, gallery, contact form)
- `data/` — typed content modules; project routes, sitemap entries, and previous/next navigation are generated from `projects`
- `content/blog/` — MDX posts; frontmatter is `title`, `description`, `date`, `tags`, optional `cover`, `coverAlt`
- `lib/paths.ts` — `basePath`, `asset()`, `siteUrl`, `absoluteUrl()`
- `lib/posts.ts` — build-time MDX loading and post metadata
- `scripts/serve.ts` — local static server for `out/`, used by `deno task start`; `scripts/` is excluded from `tsconfig.json` because it uses Deno globals
- `app/globals.css` — all styling
- `theme.json` — authoritative design palette (caelestia, dark: background `#0a0f0f`, primary `#9bd0cc`). Map tokens into `globals.css`; do not copy colors from older light palettes.
- `@/*` maps to the repository root (`tsconfig.json`).

## Adding a project

1. Add an object to `projects` in `data/projects.ts`. Set `category` to one of `Graphics`, `AI & Data`, `Systems`, or `Games`; `ai` is required and `team` is optional. `ProjectTags` renders both consistently on cards and detail pages.
2. Put media under `public/projects/<slug>/` and reference it with a root-relative path.
3. Add an entry to `projectFlows` if the project has a useful pipeline diagram.
4. Keep the hard-coded count in the `app/projects/page.tsx` intro in sync, then run `deno task build`.

Project routes and sitemap entries come from the data; no route file is needed per project.

## Deployment constraints

Target is GitHub Pages, so keep the site statically exportable:

- `next.config.mjs` has `output: "export"`, `trailingSlash: true`, and `images.unoptimized`
- avoid server-only features: server actions, runtime route handlers, server-side image optimization
- use `mailto:` for contact flows; no backend is planned
- use `asset()` from `lib/paths.ts` for raw `public/` assets and native `<img>`/`<video>`; do not switch to `next/image`
- use `absoluteUrl()` for metadata/sitemap URLs
- internal navigation uses `next/link`, which applies the base path automatically
- the Pages workflow computes `NEXT_PUBLIC_BASE_PATH` for project sites; `NEXT_PUBLIC_SITE_URL` is the public origin. Override with repository variables `BASE_PATH` and `SITE_URL`.
- `.nojekyll` is copied from `public/` so `_next` is served

## Working rules

- Use mise-managed toolchains explicitly: `mise exec zig -- zig build`, `mise exec python -- python ...`, `mise exec cmake -- cmake ...`. Avoid bare `mise x`; with this mise config it activates and may install the full configured toolset.
- Keep temporary clones, downloads, screenshots, and local preview servers inside the repo (for example `.repos/`, `.assets/`), and clean them up. Do not scan or write to parent directories or other project folders.
- Do not invent screenshots. Missing media uses generated covers or clearly labelled placeholders. Vulkan Engine intentionally has blank JPEGs labelled `INSERT PICTURE HERE`; Semantic Search and RV32I intentionally use generated covers.
- The phone number is private and must not be rendered.
