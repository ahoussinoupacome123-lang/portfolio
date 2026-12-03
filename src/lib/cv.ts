import fs from "node:fs";
import path from "node:path";
import { cv } from "@/config/site";

/**
 * Server-only check, evaluated at build time.
 *
 * Drop the real PDF at `public/documents/<cv.file>` and the next build turns
 * every "Download CV" control into a genuine download. While the file is
 * absent the UI degrades to an honest "Request CV by email" action rather
 * than linking to a 404 — nothing fake is ever generated.
 */
export function isCvAvailable(): boolean {
  try {
    const target = path.join(process.cwd(), "public", "documents", cv.file);
    return fs.statSync(target).isFile();
  } catch {
    return false;
  }
}
