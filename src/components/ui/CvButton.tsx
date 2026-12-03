"use client";

import { Download, Mail } from "lucide-react";
import { cv } from "@/config/site";
import { mailtoLinks } from "@/lib/mailto";
import { withBase } from "@/lib/base-path";
import { useCvAvailable } from "@/components/providers/CvProvider";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Downloads the real PDF when it exists in public/documents/, and otherwise
 * degrades to an honest email request. It never links to a missing file and
 * never pretends a document exists.
 */
export function CvButton({
  variant = "secondary",
  size = "md",
  className,
  label = "Download CV",
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  label?: string;
}) {
  const available = useCvAvailable();

  if (available) {
    return (
      <ButtonLink
        href={withBase(cv.path)}
        variant={variant}
        size={size}
        className={className}
        download={cv.downloadName}
        external
      >
        <Download className="size-4" aria-hidden="true" />
        {label}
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
