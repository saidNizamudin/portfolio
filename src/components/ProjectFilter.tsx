"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

type ProjectFilterProps = {
  techs: string[];
  activeTech?: string | null;
};

export default function ProjectFilter({
  techs,
  activeTech,
}: ProjectFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const setTech = (tech: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tech) {
      params.set("tech", tech);
    } else {
      params.delete("tech");
    }
    const query = params.toString();
    const href = query ? `${pathname}?${query}` : pathname;

    startTransition(() => {
      router.replace(href, { scroll: false });
      window.requestAnimationFrame(() => {
        const section = document.getElementById("project");
        if (!section) return;
        const top =
          section.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  };

  const pillClass = (isActive: boolean) =>
    `inline-flex min-h-9 shrink-0 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition ${
      isActive
        ? "bg-foreground text-background shadow-sm"
        : "border border-border bg-card text-muted hover:border-accent/40 hover:text-accent"
    }`;

  return (
    <div className="-mx-4 sm:mx-0">
      <div
        className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-4 pb-1 [mask-image:linear-gradient(to_right,black_85%,transparent)] sm:flex-wrap sm:overflow-visible sm:px-0 sm:[mask-image:none]"
        role="group"
        aria-label="Filter projects by technology"
        aria-busy={isPending}
      >
        <button
          type="button"
          onClick={() => setTech(null)}
          aria-pressed={!activeTech}
          className={`snap-start ${pillClass(!activeTech)}`}
        >
          All
        </button>
        {techs.map((tech) => {
          const isActive = activeTech?.toLowerCase() === tech.toLowerCase();
          return (
            <button
              key={tech}
              type="button"
              onClick={() => setTech(tech)}
              aria-pressed={isActive}
              className={`snap-start ${pillClass(isActive)}`}
            >
              {tech}
            </button>
          );
        })}
      </div>
    </div>
  );
}
