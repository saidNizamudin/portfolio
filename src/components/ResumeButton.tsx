"use client";

import { useState, type MouseEvent } from "react";
import { FileText } from "lucide-react";
import ResumeViewer from "@/components/ResumeViewer";
import { SITE } from "@/lib/site";

export default function ResumeButton() {
  const [open, setOpen] = useState(false);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <a
        href={SITE.resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-6 text-base font-medium text-background shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-accent/30"
      >
        <FileText className="h-4 w-4" aria-hidden />
        Resume
      </a>
      <ResumeViewer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
