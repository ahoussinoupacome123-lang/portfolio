import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/** Initials in a hairline square — the personal mark used in nav and footer. */
export function Monogram({ className, size = 34 }: { className?: string; size?: number }) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center rounded-[9px] border border-line-strong bg-surface",
        "font-mono text-[0.6875rem] font-semibold tracking-[0.06em] text-ink",
        "transition-colors duration-200 group-hover:border-[var(--accent-line)] group-hover:text-accent",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {site.initials}
      <span className="absolute -right-px -top-px size-1 rounded-full bg-accent" />
    </span>
  );
}
