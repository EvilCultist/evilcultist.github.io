import type { Project } from "@/data/projects";

export function ProjectTags({ project }: { project: Project }) {
  return (
    <ul className="project-tags" aria-label="Project tags">
      <li className={`project-tag${project.ai ? " project-tag--ai" : ""}`}>
        {project.ai ? "AI" : "NO AI"}
      </li>
      {project.team ? (
        <li className="project-tag project-tag--team">Team Project</li>
      ) : null}
    </ul>
  );
}
