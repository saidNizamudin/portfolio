"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import ModalShell from "@/components/ModalShell";

type LightboxImage = {
  url: string;
  title: string;
};

type LightboxProps = {
  open: boolean;
  images: LightboxImage[];
  index: number;
  title: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export default function Lightbox({
  open,
  images,
  index,
  title,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const labelId = useId();
  const prevIndexRef = useRef(index);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const current = images[index];

  useEffect(() => {
    if (index === prevIndexRef.current) return;
    const prev = prevIndexRef.current;
    const last = images.length - 1;
    const wrappedNext = prev === last && index === 0;
    const wrappedPrev = prev === 0 && index === last;
    setDirection(
      wrappedPrev || (index < prev && !wrappedNext) ? "prev" : "next",
    );
    prevIndexRef.current = index;
  }, [index, images.length]);

  useEffect(() => {
    if (!open) return;
    thumbRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [index, open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange((index + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange((index - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, images.length, index, onIndexChange]);

  const goPrev = () =>
    onIndexChange((index - 1 + images.length) % images.length);
  const goNext = () => onIndexChange((index + 1) % images.length);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      labelledBy={labelId}
      variant="cinema"
      initialFocusRef={closeRef}
    >
      {current ? (
        <>
          <div className="flex items-start justify-between gap-4 text-white">
            <div className="min-w-0">
              <h2 id={labelId} className="truncate text-lg font-semibold">
                {title}
              </h2>
              <p
                className="mt-0.5 font-mono text-xs tracking-wide text-white/70"
                aria-live="polite"
              >
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
                <span className="ml-2 text-white/50">· {current.title}</span>
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="group inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition duration-200 hover:bg-white/20"
              aria-label="Close screenshot viewer"
            >
              <X className="h-5 w-5 transition duration-200 group-hover:rotate-90" />
            </button>
          </div>

          <div className="relative">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black shadow-[0_0_60px_-12px_rgb(244_91_15_/_0.45)]">
              <div
                key={current.url}
                className="modal-image absolute inset-0"
                data-dir={direction}
              >
                <Image
                  src={current.url}
                  alt={current.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  priority
                />
              </div>
            </div>

            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 z-10 hidden min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-accent md:inline-flex"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-3 top-1/2 z-10 hidden min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-accent md:inline-flex"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </>
            ) : null}
          </div>

          {images.length > 1 ? (
            <div className="flex items-center justify-between gap-3 md:hidden">
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20"
                onClick={goPrev}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
                Previous
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20"
                onClick={goNext}
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          ) : null}

          {images.length > 1 ? (
            <div
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
              role="listbox"
              aria-label="Gallery thumbnails"
            >
              {images.map((image, imageIndex) => {
                const active = imageIndex === index;
                return (
                  <button
                    key={image.url}
                    ref={(node) => {
                      thumbRefs.current[imageIndex] = node;
                    }}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => onIndexChange(imageIndex)}
                    className={`relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg border transition duration-200 sm:w-24 ${
                      active
                        ? "border-accent ring-2 ring-accent/50"
                        : "border-white/15 opacity-60 hover:opacity-100"
                    }`}
                    aria-label={`View ${image.title}`}
                  >
                    <Image
                      src={image.url}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </button>
                );
              })}
            </div>
          ) : null}
        </>
      ) : null}
    </ModalShell>
  );
}
