import { Suspense } from "react";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import ProjectFilter from "@/components/ProjectFilter";
import SectionHeading from "@/components/SectionHeading";
import {
  filterProjectsByTech,
  getAllTechs,
  getFeaturedTechs,
} from "@/lib/projects";

type ProjectsProps = {
  tech?: string | null;
};

export default function Projects({ tech }: ProjectsProps) {
  const projects = filterProjectsByTech(tech);
  const activeTech =
    getAllTechs().find((item) => item.toLowerCase() === tech?.toLowerCase()) ??
    null;
  const techs = getFeaturedTechs(activeTech);

  return (
    <section
      id="project"
      className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      aria-labelledby="project-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="project-heading"
          index="02"
          eyebrow="Projects"
          title="Things I've built"
          description="Filter by stack, browse the gallery, or read the docs behind each build."
        />

        <div className="mt-6">
          <Suspense
            fallback={
              <div className="h-9 animate-pulse rounded-full bg-surface" />
            }
          >
            <ProjectFilter techs={techs} activeTech={activeTech} />
          </Suspense>
        </div>

        {projects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface px-6 py-10 text-center">
            <p className="text-base font-medium">
              No projects match{" "}
              <span className="text-accent">{tech}</span>.
            </p>
            <Link
              href="/#project"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white hover:bg-accent/90"
            >
              Clear filter
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="animate-rise"
                style={{ animationDelay: `${Math.min(index, 5) * 70}ms` }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
