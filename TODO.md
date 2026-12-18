# TODO

All items are complete. The site builds as a static export, and the temporary
`.repos/` and `.assets/` working folders have been removed.

## 0. Assets and content sources

- [x] Clone portfolio repos into `.repos/` and inspect READMEs/source
- [x] Download HPG renders from Google Drive into `.assets/hpg/`
- [x] Download patient-intake recording into `.assets/patient-intake/`
- [x] Copy 3D modelling screenshots into `public/projects/3d-modelling-software/`
- [x] Generate Vulkan "INSERT PICTURE HERE" JPEGs
- [x] Build/capture ZigWasm checkerboard, or make a labelled fallback
- [x] Reconcile `data/resume.ts` with `data/resume_latest_SEPT26.pdf`
- [x] Fix project links and MariaDB tech tag
- [x] Copy resume PDF to `public/resume.pdf`

## 1. Foundation

- [x] Add GitHub Pages static export config and base-path helper
- [x] Add `.nojekyll`
- [x] Install blog/MDX dependencies
- [x] Replace `globals.css` with `theme.json` tokens and base styles
- [x] Update root layout metadata and fonts
- [x] Build shared header/footer/page shell

## 2. Data layer

- [x] Create `data/site.ts`
- [x] Create `data/projects.ts` with 7 projects and media
- [x] Create `lib/posts.ts` and MDX loader
- [x] Create project diagrams/covers for missing media

## 3. Pages

- [x] Landing link hub
- [x] Projects index with filters
- [x] Project detail template and 7 pages
- [x] Blog index and seed post
- [x] About page
- [x] Contact page with mailto form
- [x] 404 page

## 4. Deployment and verification

- [x] Add GitHub Actions Pages workflow
- [x] Add sitemap/robots
- [x] Run `deno task build`
- [x] Test export with a project-site base path
- [x] Check routes, responsive layout, links, media, and accessibility
- [x] Remove temporary `.repos/` and `.assets/` after copying assets
