import { cn } from "@/lib/cn";

/**
 * Wraps a real application screenshot in restrained browser chrome, so a
 * recruiter reads it as software rather than as a decorative image.
 */
export function BrowserFrame({
  children,
  label,
  className,
}: {
  children: React.ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-bg-elevated shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-[var(--line-strong)]" />
          <span className="size-2 rounded-full bg-[var(--line-strong)]" />
          <span className="size-2 rounded-full bg-[var(--line-strong)]" />
        </span>
        {label ? (
          <span className="mx-auto truncate rounded px-2 font-mono text-[0.6875rem] text-faint">{label}</span>
        ) : null}
      </div>
      {children}
    </div>
  );
}
