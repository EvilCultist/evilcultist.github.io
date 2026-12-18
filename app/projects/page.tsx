import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProjectFilters } from "@/components/ProjectFilters";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Games, graphics engines, path tracers, modelling tools, semantic search, and systems projects by Keshav Singh.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <div className="page">
      <PageIntro
        eyebrow="01 / Work"
        title="Projects"
        intro="Ten projects across games, real-time graphics, path tracing, semantic search, and systems. Each one has a page with the architecture, media, and the parts worth stealing."
      />
      <div className="wrap projects-section">
        <ProjectFilters projects={projects} />
      </div>
    </div>
  );
}
