import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaGallery } from "@/components/MediaGallery";
import { ProjectCover } from "@/components/ProjectCover";
import { ProjectFlow } from "@/components/ProjectFlow";
import { ProjectTags } from "@/components/ProjectTags";
import {
  getProject,
  getProjectNeighbours,
  projectFlows,
  projects,
} from "@/data/projects";
import { absoluteUrl } from "@/lib/paths";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: absoluteUrl(`/projects/${project.slug}/`) },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      url: absoluteUrl(`/projects/${project.slug}/`),
      images:
        project.cover.type === "image"
          ? [
              {
                url: absoluteUrl(project.cover.src),
                alt: project.cover.alt,
              },
            ]
          : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getProjectNeighbours(slug);
  const flow = projectFlows[slug];

  return (
    <article className="project-page">
      <header className="project-header wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/projects/">Projects</Link>
          <span aria-hidden="true">/</span>
          <span>{project.title}</span>
        </nav>

        <div className="project-header-grid">
          <div className="project-heading">
            <p className="eyebrow">
              {project.category} / {project.dates}
            </p>
            <ProjectTags project={project} />
            <h1>{project.title}</h1>
            <p className="project-subtitle">{project.subtitle}</p>
            <p className="project-summary">{project.summary}</p>
            <div className="button-row">
              {project.links.map((link) => (
                <a
                  className="button button--primary"
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <dl className="project-meta">
            <div>
              <dt className="mono">Timeline</dt>
              <dd>{project.dates}</dd>
            </div>
            <div>
              <dt className="mono">Focus</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt className="mono">Stack</dt>
              <dd>
                <ul className="tech-list">
                  {project.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="wrap">
        <div className="project-hero-media">
          <ProjectCover cover={project.cover} priority />
        </div>
      </div>

      {flow ? (
        <section className="wrap project-flow-section" aria-label="Project pipeline">
          <p className="eyebrow">Pipeline</p>
          <ProjectFlow steps={flow} />
        </section>
      ) : null}

      <div className="wrap project-shell">
        <div className="project-main">
          {project.sections.map((section, index) => (
            <section className="case-section" key={section.title}>
              <p className="case-label mono">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="case-content">
                <h2>{section.title}</h2>
                {section.body?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul className="bullets">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {section.code ? (
                  <div className="code-block">
                    <div className="code-header mono">{section.code.language}</div>
                    <pre>
                      <code>{section.code.content}</code>
                    </pre>
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <aside className="project-aside">
          <div className="aside-card">
            <p className="eyebrow">At a glance</p>
            <dl className="aside-list">
              <div>
                <dt>Timeline</dt>
                <dd>{project.dates}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{project.tech.join(", ")}</dd>
              </div>
            </dl>
          </div>

          {project.results ? (
            <div className="aside-card">
              <p className="eyebrow">By the numbers</p>
              <ul className="result-list">
                {project.results.map((result) => (
                  <li key={result.label}>
                    <strong>{result.value}</strong>
                    <span>{result.label}</span>
                    {result.note ? <small>{result.note}</small> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="aside-card">
            <p className="eyebrow">Links</p>
            <div className="aside-links">
              {project.links.map((link) => (
                <a
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {project.media.length > 0 ? (
        <section className="wrap project-media">
          <div className="section-heading">
            <p className="eyebrow">Media</p>
            <h2>Frames from the project.</h2>
            <p>Selected stills and recordings. Click an image to open it larger.</p>
          </div>
          <MediaGallery media={project.media} />
        </section>
      ) : null}

      <nav className="wrap project-nav" aria-label="Project navigation">
        {previous ? (
          <Link className="project-nav-link" href={`/projects/${previous.slug}/`}>
            <span className="mono">← Previous</span>
            <strong>{previous.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            className="project-nav-link project-nav-link--next"
            href={`/projects/${next.slug}/`}
          >
            <span className="mono">Next →</span>
            <strong>{next.title}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
