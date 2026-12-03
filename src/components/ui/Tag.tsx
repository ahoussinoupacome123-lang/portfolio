import { cn } from "@/lib/cn";

export function Tag({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-[3px] font-mono text-[0.6875rem] leading-none tracking-tight",
        tone === "accent"
          ? "border-[var(--accent-line)] bg-accent-soft text-accent"
          : "border-line bg-surface text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
