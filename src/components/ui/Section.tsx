import { cn } from "@/lib/cn";

export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
  className,
  bleed = false,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative scroll-mt-24 border-t border-line py-20 sm:py-28", className)}
    >
      <div className={cn("mx-auto w-full px-5 sm:px-8", bleed ? "max-w-[96rem]" : "max-w-6xl")}>
        <header className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3">
            <span className="u-eyebrow tabular-nums">{index}</span>
            <span className="u-rule w-10" aria-hidden="true" />
            <span className="u-eyebrow">{eyebrow}</span>
          </div>
          <h2
            id={`${id}-title`}
            className="u-balance mt-5 max-w-3xl text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em]"
          >
            {title}
          </h2>
          {lead ? (
            <p className="u-pretty mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-muted">{lead}</p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
