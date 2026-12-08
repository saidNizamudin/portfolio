import { Suspense } from "react";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

type HomePageProps = {
  searchParams: Promise<{ tech?: string | string[] }>;
};

async function HomeProjects({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const techParam = params.tech;
  const tech = Array.isArray(techParam) ? techParam[0] : techParam;
  return <Projects tech={tech} />;
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <main>
      <Hero />
      <Experience />
      <Suspense
        fallback={
          <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-6xl">
              <div className="h-8 w-64 animate-pulse rounded bg-surface" />
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="h-80 animate-pulse rounded-2xl bg-surface" />
                <div className="h-80 animate-pulse rounded-2xl bg-surface" />
              </div>
            </div>
          </section>
        }
      >
        <HomeProjects searchParams={searchParams} />
      </Suspense>
      <Contact />
    </main>
  );
}
