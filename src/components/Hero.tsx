import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { SITE } from "@/lib/site";
import { WORKS } from "@/lib/work";

const currentWork = WORKS.find((work) => work.endDate === "Present");

export default function Hero() {
  return (
    <section
      id="about-me"
      className="grain relative isolate scroll-mt-24 overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24"
      aria-labelledby="hero-heading"
    >
      <div className="hero-backdrop absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div>
          <p
            className="inline-flex animate-rise items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-muted backdrop-blur"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {SITE.role}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 animate-rise text-5xl font-bold leading-[0.95] sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Hi, I&apos;m{" "}
            <span className="relative whitespace-nowrap text-accent">
              {SITE.name}
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-accent/40"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2 9C60 3 140 2 298 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            className="mt-8 max-w-2xl animate-rise text-lg leading-relaxed text-balance text-muted sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            I build intuitive{" "}
            <span className="font-semibold text-foreground">UI/UX</span> with
            JavaScript and TypeScript, and reach for Python when the backend
            needs it.
          </p>

          {currentWork ? (
            <p
              className="mt-4 animate-rise font-mono text-sm text-muted"
              style={{ animationDelay: "220ms" }}
            >
              Currently {currentWork.position} @{" "}
              <span className="text-foreground">{currentWork.company}</span>
            </p>
          ) : null}

          <div
            className="mt-10 flex animate-rise flex-wrap gap-3"
            style={{ animationDelay: "280ms" }}
          >
            <a
              href={SITE.resumeHref}
              download={SITE.resumeDownloadName}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-6 text-base font-medium text-background shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-accent/30"
            >
              <Download className="h-4 w-4" aria-hidden />
              Resume
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card/80 px-6 text-base font-medium text-foreground backdrop-blur transition duration-300 hover:border-accent/40 hover:text-accent"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-base font-medium text-muted transition duration-300 hover:text-accent"
            >
              Get in touch
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>

        <div
          className="relative mx-auto hidden animate-rise sm:block"
          style={{ animationDelay: "200ms" }}
        >
          <div
            className="absolute -inset-4 rotate-6 rounded-[2.5rem] border border-dashed border-accent/40"
            aria-hidden
          />
          <div className="relative h-56 w-56 overflow-hidden rounded-[2rem] border border-border bg-accent-soft shadow-xl shadow-accent/10 lg:h-72 lg:w-72">
            <Image
              src="/avatar.png"
              alt={`Portrait of ${SITE.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 224px, 288px"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
