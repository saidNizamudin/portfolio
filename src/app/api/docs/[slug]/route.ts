import { NextResponse } from "next/server";
import { getProjectBySlug } from "@/lib/projects";
import { getProjectDocumentation } from "@/lib/markdown";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const project = getProjectBySlug(slug);

  if (!project?.documentation) {
    return new NextResponse("Not found", { status: 404 });
  }

  const content = await getProjectDocumentation(project.documentation);
  if (!content) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
