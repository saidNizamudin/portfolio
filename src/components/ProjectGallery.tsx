"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { getProjectImageUrl } from "@/lib/projects";
import Lightbox from "@/components/Lightbox";

type ProjectGalleryProps = {
  project: Project;
};

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const images = project.images.map((image) => ({
    url: getProjectImageUrl(project.slug, image),
    title: image,
  }));

  const close = useCallback(() => {
    setOpen(false);
    triggerRefs.current[index]?.focus();
  }, [index]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, imageIndex) => (
          <button
            key={image.title}
            ref={(node) => {
              triggerRefs.current[imageIndex] = node;
            }}
            type="button"
            onClick={() => {
              setIndex(imageIndex);
              setOpen(true);
            }}
            className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md focus-visible:-translate-y-0.5"
            aria-label={`View ${image.title} full size`}
          >
            <Image
              src={image.url}
              alt=""
              fill
              className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <span className="absolute left-2.5 top-2.5 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur-sm">
              {String(imageIndex + 1).padStart(2, "0")}
            </span>
            <span className="absolute inset-x-2.5 bottom-2.5 translate-y-1 truncate rounded-lg bg-card/95 px-2.5 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-sm backdrop-blur transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100">
              {image.title}
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        open={open}
        images={images}
        index={index}
        title={project.name}
        onClose={close}
        onIndexChange={setIndex}
      />
    </>
  );
}
