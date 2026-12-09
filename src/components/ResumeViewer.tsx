"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import ModalShell from "@/components/ModalShell";
import { SITE } from "@/lib/site";

type ResumeViewerProps = {
  open: boolean;
  onClose: () => void;
};

const emptySubscribe = () => () => {};

function getPdfViewerEnabled() {
  const nav = navigator as Navigator & { pdfViewerEnabled?: boolean };
  if (typeof nav.pdfViewerEnabled === "boolean") {
    return nav.pdfViewerEnabled;
  }
  // Older browsers: assume desktop can embed PDFs; phones usually cannot.
  return !window.matchMedia("(pointer: coarse)").matches;
}

function usePdfViewerEnabled() {
  return useSyncExternalStore(emptySubscribe, getPdfViewerEnabled, () => true);
}

export default function ResumeViewer({ open, onClose }: ResumeViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const pdfEnabled = usePdfViewerEnabled();
  const [loaded, setLoaded] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setLoaded(false);
  }

  const pdfSrc = `${encodeURI(SITE.resumeHref)}#view=FitH&navpanes=0`;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      variant="document"
      initialFocusRef={closeRef}
    >
      <div className="relative flex shrink-0 flex-wrap items-start justify-between gap-3 border-b border-white/10 px-4 py-4 sm:gap-4 sm:px-5">
        <div className="min-w-0">
          <p
            className="resume-header-item font-mono text-[11px] uppercase tracking-[0.2em] text-accent"
            style={{ animationDelay: "40ms" }}
          >
            Resume · PDF
          </p>
          <h2
            id={titleId}
            className="resume-header-item mt-1 truncate text-lg font-semibold tracking-tight"
            style={{ animationDelay: "90ms" }}
          >
            {SITE.name}
          </h2>
        </div>

        <div
          className="resume-header-item flex shrink-0 items-center gap-2"
          style={{ animationDelay: "140ms" }}
        >
          <a
            href={SITE.resumeHref}
            download={SITE.resumeDownloadName}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-3 text-sm font-medium text-white transition duration-200 hover:brightness-110 sm:px-4"
          >
            <Download className="resume-download-icon h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Download</span>
            <span className="sr-only sm:hidden">Download resume</span>
          </a>
          <a
            href={SITE.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition duration-200 hover:border-accent/50 hover:text-accent"
            aria-label="Open resume in a new tab"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="group inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white text-[#111111] transition duration-200 hover:bg-accent hover:text-white"
            aria-label="Close resume"
          >
            <X className="h-5 w-5 transition duration-200 group-hover:rotate-90" />
          </button>
        </div>
      </div>

      <div className="resume-paper-stage flex min-h-0 flex-1 flex-col p-4 sm:p-5">
        {pdfEnabled ? (
          <div className="resume-paper relative min-h-0 flex-1 overflow-hidden rounded-lg">
            {!loaded ? (
              <div
                className="absolute inset-0 z-10 flex flex-col gap-3 p-8 sm:p-10"
                aria-hidden
              >
                <div className="resume-skeleton mb-4 h-8 w-1/3 rounded" />
                <div className="resume-skeleton h-3 w-full rounded" />
                <div className="resume-skeleton h-3 w-[92%] rounded" />
                <div className="resume-skeleton h-3 w-[88%] rounded" />
                <div className="resume-skeleton mt-6 h-3 w-2/5 rounded" />
                <div className="resume-skeleton h-3 w-full rounded" />
                <div className="resume-skeleton h-3 w-[85%] rounded" />
                <div className="resume-skeleton h-3 w-[90%] rounded" />
                <div className="resume-skeleton mt-6 h-3 w-1/3 rounded" />
                <div className="resume-skeleton h-3 w-full rounded" />
                <div className="resume-skeleton h-3 w-[80%] rounded" />
              </div>
            ) : null}
            <iframe
              key={open ? "open" : "closed"}
              src={pdfSrc}
              title={`Resume of ${SITE.name}`}
              className={`resume-iframe absolute inset-0 h-full w-full border-0 ${loaded ? "is-loaded" : ""}`}
              onLoad={() => setLoaded(true)}
            />
          </div>
        ) : (
          <div className="resume-paper flex flex-1 flex-col items-center justify-center gap-6 rounded-lg px-6 py-12 text-center text-[#1a1612]">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-[#1a1612]/10 shadow-md">
              <Image
                src="/avatar.png"
                alt=""
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <div>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                <FileText className="h-5 w-5" aria-hidden />
              </div>
              <p className="font-display text-xl font-semibold tracking-tight">
                {SITE.resumeDownloadName}
              </p>
              <p className="mt-2 max-w-sm text-sm text-[#1a1612]/70">
                Your browser can&apos;t preview PDFs here. Open it in a new tab
                or download a copy.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={SITE.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1a1612] px-5 text-sm font-medium text-white transition duration-200 hover:bg-accent"
              >
                Open
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={SITE.resumeHref}
                download={SITE.resumeDownloadName}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1a1612]/20 bg-white px-5 text-sm font-medium text-[#1a1612] transition duration-200 hover:border-accent hover:text-accent"
              >
                <Download className="resume-download-icon h-4 w-4" aria-hidden />
                Download
              </a>
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
}
