type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <div>
      <p
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] ${
          isDark ? "text-white/50" : "text-muted"
        }`}
      >
        <span className="text-accent font-bold">{index}</span>
        <span
          className={`h-[2px] w-8 bg-accent`}
          aria-hidden
        />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 max-w-2xl text-sm sm:text-base ${
            isDark ? "text-white/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
