import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";
import { ProjectTags } from "./ProjectTags";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link className="project-card-link" href={`/projects/${project.slug}/`}>
        <div className="project-card-cover">
          <ProjectCover cover={project.cover} />
          <span className="project-card-year mono">{project.year}</span>
        </div>
        <div className="project-card-body">
          <div className="project-card-kicker mono">
            <span>{project.category}</span>
            <span>{project.dates}</span>
          </div>
          <ProjectTags project={project} />
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
          <div className="project-card-footer">
            <ul className="tech-list" aria-label="Technologies">
              {project.tech.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="card-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
