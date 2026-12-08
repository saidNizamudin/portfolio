import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import MarkdownContent from "@/components/MarkdownContent";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectThumbnail from "@/components/ProjectThumbnail";
import SectionHeading from "@/components/SectionHeading";
import Badge from "@/components/Badge";
import { getProjectDocumentation } from "@/lib/markdown";
import { getProjectBySlug, PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: `Project not found · ${SITE.name}` };
  }

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} · ${SITE.name}`,
      description: project.description,
      ...(project.thumbnail ? { images: [project.thumbnail] } : {}),
    },
  };
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const documentation = project.documentation
    ? await getProjectDocumentation(project.documentation)
    : null;

  return (
    <article className="mx-auto box-content max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/#project"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to projects
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {project.company}
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Badge size="sm">{tech}</Badge>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-white shadow-sm shadow-accent/25 transition hover:bg-accent/90"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                View live
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {documentation ? (
              <a
                href="#documentation"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground shadow-sm transition hover:border-accent/30 hover:bg-accent-soft hover:text-accent"
              >
                <BookOpen className="h-4 w-4" aria-hidden />
                Read docs
              </a>
            ) : null}
          </div>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface">
          <ProjectThumbnail
            name={project.name}
            company={project.company}
            thumbnail={project.thumbnail}
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
          />
        </div>
      </div>

      {project.images.length > 0 ? (
        <section className="mt-16" aria-labelledby="screenshots-heading">
          <SectionHeading
            id="screenshots-heading"
            index="01"
            eyebrow="Gallery"
            title="Screens"
            description={`${project.images.length} screens. Click any to view full size.`}
          />
          <div className="mt-6">
            <ProjectGallery project={project} />
          </div>
        </section>
      ) : null}

      {documentation ? (
        <section
          id="documentation"
          className="mt-16 scroll-mt-24"
          aria-labelledby="documentation-heading"
        >
          <SectionHeading
            id="documentation-heading"
            index="02"
            eyebrow="Docs"
            title="How it works"
          />
          <div className="mt-6 rounded-2xl bg-[#26272c] p-5 text-white sm:p-8">
            <MarkdownContent content={documentation} />
          </div>
        </section>
      ) : null}
    </article>
  );
}

function ProjectFallback() {
  return (
    <div className="mx-auto box-content max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="h-4 w-40 animate-pulse rounded bg-surface" />
      <div className="mt-8 h-10 w-2/3 animate-pulse rounded bg-surface" />
      <div className="mt-4 h-24 w-full animate-pulse rounded bg-surface" />
    </div>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
