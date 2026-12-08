"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, ExternalLink, Images } from "lucide-react";
import type { Project } from "@/lib/projects";
import { getProjectImageUrl } from "@/lib/projects";
import Lightbox from "@/components/Lightbox";
import CaseStudyModal from "@/components/CaseStudyModal";
import Badge from "@/components/Badge";
import ProjectThumbnail from "@/components/ProjectThumbnail";

const actionBase =
  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition duration-200";
const actionSecondary = `${actionBase} border border-border/80 bg-card text-foreground shadow-sm hover:border-accent/30 hover:bg-accent-soft hover:text-accent`;
const actionPrimary = `${actionBase} bg-accent text-white shadow-sm shadow-accent/25 hover:bg-accent/90`;

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [docsOpen, setDocsOpen] = useState(false);
  const [docsContent, setDocsContent] = useState<string | null>(null);
  const [docsLoading, setDocsLoading] = useState(false);
  const screenshotsButtonRef = useRef<HTMLButtonElement>(null);
  const docsButtonRef = useRef<HTMLButtonElement>(null);

  const images = project.images.map((image) => ({
    url: getProjectImageUrl(project.slug, image),
    title: image,
  }));

  const openLightbox = () => {
    setLightboxIndex(0);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    screenshotsButtonRef.current?.focus();
  }, []);

  const openDocs = async () => {
    if (!project.documentation) return;
    setDocsOpen(true);
    if (docsContent) return;
    setDocsLoading(true);
    try {
      const response = await fetch(`/api/docs/${project.slug}`);
      if (!response.ok) throw new Error("Failed to load documentation");
      const text = await response.text();
      setDocsContent(text);
    } catch {
      setDocsContent("Unable to load documentation right now.");
    } finally {
      setDocsLoading(false);
    }
  };

  const closeDocs = useCallback(() => {
    setDocsOpen(false);
    docsButtonRef.current?.focus();
  }, []);

  return (
    <>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden bg-surface"
        >
          <ProjectThumbnail
            name={project.name}
            company={project.company}
            thumbnail={project.thumbnail}
            className="object-cover transition duration-300 hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Link>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div>
            <h3 className="text-xl font-semibold">
              <Link
                href={`/projects/${project.slug}`}
                className="hover:text-accent"
              >
                {project.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-muted">{project.company}</p>
          </div>
          <p className="text-sm leading-relaxed text-foreground/90">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-1.5 border-t border-border/70 pt-3 sm:flex-nowrap">
            <Link href={`/projects/${project.slug}`} className={actionSecondary}>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
              Details
            </Link>
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={actionPrimary}
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
                Live
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {project.images.length > 0 ? (
              <button
                ref={screenshotsButtonRef}
                type="button"
                onClick={openLightbox}
                className={actionSecondary}
              >
                <Images className="h-3.5 w-3.5 shrink-0" aria-hidden />
                Gallery
              </button>
            ) : null}
            {project.documentation ? (
              <button
                ref={docsButtonRef}
                type="button"
                onClick={openDocs}
                className={actionSecondary}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden />
                Docs
              </button>
            ) : null}
          </div>
        </div>
      </article>

      <Lightbox
        open={lightboxOpen}
        images={images}
        index={lightboxIndex}
        title={project.name}
        onClose={closeLightbox}
        onIndexChange={setLightboxIndex}
      />

      <CaseStudyModal
        open={docsOpen}
        title={project.name}
        content={docsContent ?? "No documentation available."}
        loading={docsLoading}
        onClose={closeDocs}
      />
    </>
  );
}
