"use client";

import { Download, Mail } from "lucide-react";
import { cvDocs, cvPath, type CvLang } from "@/config/site";
import { mailtoLinks } from "@/lib/mailto";
import { withBase } from "@/lib/base-path";
import { useCvAvailability } from "@/components/providers/CvProvider";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Downloads the real PDF when it exists in public/documents/, and otherwise
 * degrades to an honest email request. It never links to a missing file and
 * never pretends a document exists.
 */
export function CvButton({
  variant = "secondary",
  size = "md",
  className,
  label,
  lang = "en",
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  label?: string;
  lang?: CvLang;
}) {
  const availability = useCvAvailability();
  const doc = cvDocs[lang];

  if (availability[lang]) {
    return (
      <ButtonLink
        href={withBase(cvPath(lang))}
        variant={variant}
        size={size}
        className={className}
        download={doc.file}
        external
      >
        <Download className="size-4" aria-hidden="true" />
        {label ?? doc.action}
      </ButtonLink>
    );
  }

  return (
    <ButtonLink
      href={mailtoLinks.cvRequest}
      variant={variant}
      size={size}
      className={className}
      title="The CV file is not published yet — this opens an email requesting it."
    >
      <Mail className="size-4" aria-hidden="true" />
      Request CV
    </ButtonLink>
  );
}

/**
 * The English CV as the primary action, with the French edition offered beside
 * it. The second control only appears when that PDF is actually published, so
 * a visitor is never shown a language that would 404.
 */
export function CvButtonGroup({
  variant = "secondary",
  size = "md",
  className,
  label,
  stack = false,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  label?: string;
  stack?: boolean;
}) {
  const availability = useCvAvailability();

  return (
    <div className={cn("flex items-center gap-2", stack && "w-full flex-col", className)}>
      <CvButton variant={variant} size={size} label={label} className={stack ? "w-full" : undefined} />
      {availability.fr && (
        <a
          href={withBase(cvPath("fr"))}
          download={cvDocs.fr.file}
          hrefLang="fr"
          lang="fr"
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-3 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-muted transition-colors hover:border-[var(--accent-line)] hover:text-accent",
            stack && "w-full justify-center",
          )}
        >
          <Download className="size-3.5" aria-hidden="true" />
          CV français
        </a>
      )}
    </div>
  );
}
