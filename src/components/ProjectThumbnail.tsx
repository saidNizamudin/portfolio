import Image from "next/image";

type ProjectThumbnailProps = {
  name: string;
  company: string;
  thumbnail?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export default function ProjectThumbnail({
  name,
  company,
  thumbnail,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "object-cover",
}: ProjectThumbnailProps) {
  if (thumbnail) {
    return (
      <Image
        src={thumbnail}
        alt={`${name} thumbnail`}
        fill
        className={className}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  return (
    <div
      className="project-thumb-fallback absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center"
      aria-hidden
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-card/80 font-mono text-lg font-semibold tracking-wide text-accent shadow-sm">
        {getInitials(name)}
      </span>
      <div className="max-w-[90%]">
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
        <p className="mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          {company}
        </p>
      </div>
    </div>
  );
}
