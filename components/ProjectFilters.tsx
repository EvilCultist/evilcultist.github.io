"use client";

import { useState } from "react";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {projectCategories.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((project) => project.category === category)
                  .length;
          return (
            <button
              key={category}
              type="button"
              className={`filter-button${active === category ? " is-active" : ""}`}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
              <span>{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className="project-grid" aria-live="polite">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
