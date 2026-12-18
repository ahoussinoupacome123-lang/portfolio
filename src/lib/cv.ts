import fs from "node:fs";
import path from "node:path";
import { cvDocs, type CvLang } from "@/config/site";

export type CvAvailability = Record<CvLang, boolean>;

/**
 * Server-only check, evaluated at build time, for each language's PDF.
 *
 * Drop a real PDF at `public/documents/<file>` and the next build turns that
 * language's "Download CV" control into a genuine download. While a file is
 * absent its control degrades to an honest "Request CV by email" action
 * rather than linking to a 404 — nothing fake is ever generated.
 */
export function cvAvailability(): CvAvailability {
  const exists = (file: string) => {
    try {
      return fs.statSync(path.join(process.cwd(), "public", "documents", file)).isFile();
    } catch {
      return false;
    }
  };
  return { en: exists(cvDocs.en.file), fr: exists(cvDocs.fr.file) };
}
