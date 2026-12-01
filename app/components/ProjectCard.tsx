import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/app/data/projects";

const accents = ["red", "green", "blue", "yellow", "pink"] as const;
const rotations = [-1.1, 0.8, -0.7, 1.2, -0.9];

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
};

export default function ProjectCard({
  project,
  index,
  featured = false,
}: ProjectCardProps) {
  const accent = accents[index % accents.length];
  const rotation = rotations[index % rotations.length];
  const primaryHref = project.live ?? project.github;

  return (
    <article
      className={`project-card project-card--${accent} ${
        featured ? "project-card--featured" : ""
      }`}
      style={{ "--rot": `${rotation}deg` } as CSSProperties}
    >
      <span className="project-card__number" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>

      <a
        className="project-card__image"
        href={primaryHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title}`}
      >
        <span className="project-card__photo">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              priority={featured}
              sizes={
                featured
                  ? "(max-width: 900px) 100vw, 620px"
                  : "(max-width: 700px) 100vw, 400px"
              }
              className={
                project.imageFit === "contain"
                  ? "project-card__img project-card__img--contain"
                  : "project-card__img"
              }
              style={{
                objectPosition: project.imagePosition ?? "center",
                objectFit: project.imageFit ?? "cover",
              }}
            />
          ) : null}
        </span>
        <span className="project-card__peek">take a look ↗</span>
      </a>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__status">
            {project.status ?? "side quest"}
          </span>
          <span className="project-card__type">
            {project.live ? "live" : "open source"}
          </span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        {project.subtitle ? (
          <p className="project-card__subtitle">{project.subtitle}</p>
        ) : null}
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__tags" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__links">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            GitHub ↗
          </a>
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Live demo ↗
            </a>
          ) : null}
          {project.documentation ? (
            <a
              href={project.documentation}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Readme ↗
            </a>
          ) : null}
          {project.downloadApk ? (
            <a
              href={project.downloadApk}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              APK ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
