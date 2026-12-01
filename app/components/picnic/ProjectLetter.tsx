"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { projects } from "@/app/data/projects";
import { Postmark } from "../Doodles";

type ProjectLetterProps = {
  index: number | null;
  onClose: () => void;
};

export default function ProjectLetter({ index, onClose }: ProjectLetterProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const project = index === null ? null : projects[index];

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((element) => element.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => closeRef.current?.focus(), 60);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  if (!project || index === null) return null;

  const links = [
    { label: project.live ? "visit the live thing" : null, href: project.live },
    { label: "read the code", href: project.github },
    { label: project.documentation ? "read the readme" : null, href: project.documentation },
    { label: project.downloadApk ? "download the apk" : null, href: project.downloadApk },
  ].filter((link) => link.href);

  return (
    <div
      className="pw-letter-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="pw-letter"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-letter-title"
      >
        <span className="pw-airmail pw-letter__airmail" aria-hidden="true" />

        <button
          ref={closeRef}
          type="button"
          className="pw-letter__close"
          onClick={onClose}
          aria-label="Close the project letter"
        >
          <FiX aria-hidden="true" />
        </button>

        <div className="pw-letter__top">
          <div>
            <p className="pw-kicker">
              project letter · no. {String(index + 1).padStart(2, "0")}
            </p>
            <h2 id="project-letter-title" className="pw-letter__title">
              {project.title}
            </h2>
            {project.subtitle ? (
              <p className="pw-letter__subtitle">{project.subtitle}</p>
            ) : null}
          </div>

          <div className="pw-letter__mini-stamp" aria-hidden="true">
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                sizes="130px"
                style={{
                  objectPosition: project.imagePosition ?? "center",
                  objectFit: project.imageFit ?? "cover",
                }}
              />
            ) : null}
          </div>
        </div>

        <div className="pw-letter__photo">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 760px) 90vw, 640px"
              style={{
                objectPosition: project.imagePosition ?? "center",
                objectFit: project.imageFit ?? "cover",
              }}
            />
          ) : null}
          <span className="pw-letter__photo-caption">
            {project.live ? "live on the internet" : "made in a terminal, mostly"}
          </span>
        </div>

        <p className="pw-letter__body">{project.description}</p>

        <div className="pw-letter__tags" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="pw-letter__links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pw-letter__link"
            >
              {link.label} <FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="pw-letter__sign">
          <p className="pw-hand">good things take a few commits.</p>
          <span>— tanushree</span>
        </div>

        <Postmark className="pw-letter__postmark" id="letter-postmark" />
      </div>
    </div>
  );
}
