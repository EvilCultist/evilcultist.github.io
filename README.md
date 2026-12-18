# Portfolio

The personal portfolio of Keshav Singh. It is a multi-page Next.js 15 site: a
minimal landing hub, a project index with case studies, a small blog, about,
and contact.

The site is statically exported, so it deploys to GitHub Pages without a server.

## Run

Use Deno as the task runner.

```sh
deno install          # installs package.json deps into node_modules
deno task dev         # http://localhost:3000
deno task build       # type-check + production build + static export to out/
deno task start       # serve the production build
```

`deno task build` writes the static site to `out/`. `deno task start` serves that
folder with a small Deno static server. Use `PORT=3200` to change the port, and
set `NEXT_PUBLIC_BASE_PATH` to the same value used at build time to preview a
project-site build. `python3 -m http.server 3200 --directory out` also works for
the default build.

There is no test suite. Verify changes with `deno task build` and by checking the
routes in a browser.

## Content

- `data/site.ts` — name, tagline, email, social links, resume path.
- `data/resume.ts` — experience, education, skills, positions, awards. The
  phone number is intentionally not rendered.
- `data/projects.ts` — all project pages: copy, tech, links, media, sections,
  results, AI/team tags, and cover variants.
- `content/blog/*.mdx` — posts. Add frontmatter (`title`, `description`, `date`,
  `tags`, optional `cover` and `coverAlt`) and write the post body in MDX.
- `public/resume.pdf` — the downloadable resume. Keep it in sync with the PDF in
  `data/`.
- `public/projects/<slug>/` — project images and videos.

The resume PDF `data/resume_latest_SEPT26.pdf` is the source download; it is
copied to `public/resume.pdf` for the site.

## Design

`theme.json` is the authoritative caelestia palette: background `#0a0f0f`,
primary `#9bd0cc`, and the terminal colors used in code. The tokens are mapped
to CSS variables at the top of `app/globals.css`. Do not introduce a light theme
or copy colors from an older palette.

Type is Bricolage Grotesque for display and JetBrains Mono for labels, tags, and
metadata, loaded with `next/font`.

## Structure

```
app/
  page.tsx                 landing link hub
  projects/page.tsx        project index + filters
  projects/[slug]/page.tsx  project case-study template
  blog/page.tsx            post index
  blog/[slug]/page.tsx     MDX post
  about/page.tsx
  contact/page.tsx
  not-found.tsx
  sitemap.ts, robots.ts
components/                header, footer, cards, gallery, contact form
content/blog/              MDX posts
data/                      site, resume, projects
lib/                       static paths, MDX loading, post metadata
public/                    resume, media, .nojekyll
```

## Media notes

- Urban Scene renders came from the HPG Drive folder and were converted to WebP.
- Patient Intake uses the provided demo recording, transcoded to MP4 with a
  poster frame.
- 3D Modelling Software uses the five real screenshots from the repo README.
- ZigWasm uses an actual checkerboard render produced by the compiled wasm
  module.
- SlowGold uses cover art and screenshots from its itch.io page.
- Vulkan Engine has three intentionally blank JPEG slots labelled `INSERT
  PICTURE HERE`. Replace those files with real screenshots when available; the
  page copy already points to the placeholders.
- Semantic search and RV32I use generated UI covers because those repos do not
  include screenshots. Do not replace them with stock images or invented
  screenshots.

## GitHub Pages

The config uses `output: "export"`, `trailingSlash: true`, unoptimized images,
and a configurable base path. `.nojekyll` is included so the `_next` directory is
served.

For a project site (`https://<user>.github.io/<repo>/`), the workflow computes
`NEXT_PUBLIC_BASE_PATH=/<repo>` automatically. For a user site or a custom
domain, set the repository variable `BASE_PATH` to an empty value (or the custom
subpath) and `SITE_URL` to the public origin. The deploy workflow is
`.github/workflows/deploy.yml`.

Local production check with a project-site base path:

```sh
NEXT_PUBLIC_BASE_PATH=/portfolio-next \
NEXT_PUBLIC_SITE_URL=https://evilcultist.github.io \
deno task build
```

## Adding a project

1. Add an object to `projects` in `data/projects.ts`, including a category,
   required `ai` tag, and optional `team` tag.
2. Put media under `public/projects/<slug>/`.
3. Add an entry to `projectFlows` if the project has a useful pipeline diagram.
4. Update the project count in the `app/projects/page.tsx` intro.
5. Run `deno task build`; the route and sitemap entry are generated from the
   data.
