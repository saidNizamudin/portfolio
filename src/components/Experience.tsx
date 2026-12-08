import Image from "next/image";
import { CalendarDays, ExternalLink, MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { WORKS, type WorkLink } from "@/lib/work";

const visitLinkClass =
  "inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground shadow-sm transition hover:border-accent/30 hover:bg-accent-soft hover:text-accent";

function VisitLink({ link }: { link: WorkLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={visitLinkClass}
    >
      {link.label}
      <ExternalLink className="h-3 w-3" aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Experience() {
  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-border bg-surface px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="work-heading"
          index="01"
          eyebrow="Experience"
          title="Where I've worked"
        />
        <ul className="mt-8 space-y-4">
          {WORKS.map((work) => {
            const isCurrent = work.endDate === "Present";
            return (
              <li
                key={work.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border"
                    style={{
                      backgroundColor: work.isBlackedOut ? "#212121" : "#ffffff",
                    }}
                  >
                    {work.url ? (
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${work.company}`}
                        className="flex h-full w-full items-center justify-center"
                      >
                        <Image
                          src={work.logo}
                          alt=""
                          width={56}
                          height={56}
                          className="h-12 w-12 object-contain"
                        />
                      </a>
                    ) : (
                      <Image
                        src={work.logo}
                        alt={`${work.company} logo`}
                        width={56}
                        height={56}
                        className="h-12 w-12 object-contain"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold sm:text-xl">
                        {work.position}{" "}
                        {work.url ? (
                          <a
                            href={work.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline"
                          >
                            @{work.company}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ) : (
                          <span className="font-medium text-accent">
                            @{work.company}
                          </span>
                        )}
                      </h3>
                      {isCurrent ? (
                        <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4" aria-hidden />
                        {work.startDate} – {work.endDate}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" aria-hidden />
                        {work.location}
                      </span>
                    </div>
                    {work.responsibilities.length > 0 ? (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-foreground/85 sm:text-base">
                        {work.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {work.projects?.length ? (
                      <div className="mt-5 flex flex-col gap-3">
                        {work.projects.map((project) => (
                          <section
                            key={project.name}
                            className="rounded-xl border border-border bg-surface/60 p-4"
                            aria-label={project.name}
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2">
                              <h4 className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-sans text-base sm:text-[17px]">
                                <span className="font-semibold text-foreground">
                                  {project.name}
                                </span>
                                {project.context ? (
                                  <span className="font-medium text-accent">
                                    {project.context}
                                  </span>
                                ) : null}
                              </h4>
                              {project.links?.length ? (
                                <div className="flex flex-wrap gap-1.5">
                                  {project.links.map((link) => (
                                    <VisitLink key={link.href} link={link} />
                                  ))}
                                </div>
                              ) : null}
                            </div>
                            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/85 sm:text-base">
                              {project.highlights.map((highlight) => (
                                <li
                                  key={highlight.text}
                                  className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent/60"
                                >
                                  {highlight.label && highlight.links?.length ? (
                                    <>
                                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                                        <span className="font-semibold text-foreground">
                                          {highlight.label}
                                        </span>
                                        {highlight.links.map((link) => (
                                          <VisitLink key={link.href} link={link} />
                                        ))}
                                      </div>
                                      <p className="mt-1">{highlight.text}</p>
                                    </>
                                  ) : (
                                    <>
                                      {highlight.label ? (
                                        <span className="font-semibold text-foreground">
                                          {highlight.label}:{" "}
                                        </span>
                                      ) : null}
                                      {highlight.text}
                                    </>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </section>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
