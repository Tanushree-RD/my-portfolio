import Link from "next/link";
import { projects } from "@/app/data/projects";
import PageHeader from "./PageHeader";
import ProjectCard from "./ProjectCard";

export default function ProjectsArchive() {
  return (
    <main className="page-shell inner-page">
      <PageHeader
        kicker="the archive"
        title="Projects"
        description="A collection of things I've built — from full-stack apps to weird little side quests. Each one taught me something new, and a few of them taught me patience."
        stampLabel={`${projects.length} projects`}
        stampNote="built & broken"
      />

      <div className="archive-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            featured={index === 0}
          />
        ))}
      </div>

      <div className="page-back">
        <Link href="/" className="btn btn--ghost">
          ← back to the picnic
        </Link>
      </div>
    </main>
  );
}
