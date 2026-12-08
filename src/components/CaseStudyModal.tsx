"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import MarkdownContent from "@/components/MarkdownContent";
import ModalShell from "@/components/ModalShell";

type CaseStudyModalProps = {
  open: boolean;
  title: string;
  content: string;
  loading?: boolean;
  onClose: () => void;
};

export default function CaseStudyModal({
  open,
  title,
  content,
  loading = false,
  onClose,
}: CaseStudyModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [progress, setProgress] = useState(0);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setProgress(0);
  }

  useEffect(() => {
    if (!open) return;
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = 0;
  }, [open, loading, content]);

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? el.scrollTop / max : 0);
  }, []);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      variant="sheet"
      initialFocusRef={closeRef}
    >
      <div className="relative flex shrink-0 flex-col border-b border-white/10">
        <div className="flex items-start justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              Documentation
            </p>
            <h2
              id={titleId}
              className="mt-1 truncate text-lg font-semibold tracking-tight"
            >
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="group inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] transition duration-200 hover:bg-accent hover:text-white"
            aria-label="Close documentation"
          >
            <X className="h-5 w-5 transition duration-200 group-hover:rotate-90" />
          </button>
        </div>
        <div
          className="h-0.5 w-full bg-white/5"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Reading progress"
        >
          <div
            className="h-full origin-left bg-accent transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="relative min-h-0 flex-1 overflow-y-auto px-5 py-5 [mask-image:linear-gradient(to_bottom,transparent,black_12px,black_calc(100%-16px),transparent)]"
      >
        {loading ? (
          <div className="flex flex-col gap-3 py-2" aria-busy="true" aria-live="polite">
            <span className="sr-only">Loading documentation…</span>
            <div className="modal-skeleton w-[72%]" />
            <div className="modal-skeleton w-full" />
            <div className="modal-skeleton w-[88%]" />
            <div className="modal-skeleton w-[55%]" />
          </div>
        ) : (
          <MarkdownContent content={content} />
        )}
      </div>
    </ModalShell>
  );
}
