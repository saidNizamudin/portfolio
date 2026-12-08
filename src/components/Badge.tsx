type BadgeProps = {
  children: string;
  size?: "sm" | "md";
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-2.5 py-1 text-xs",
} as const;

export default function Badge({ children, size = "sm" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-accent/20 bg-accent-soft font-medium text-foreground/80 ${sizeClasses[size]}`}
    >
      {children}
    </span>
  );
}
