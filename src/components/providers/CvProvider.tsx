"use client";

import { createContext, useContext } from "react";
import type { CvLang } from "@/config/site";

export type CvAvailability = Record<CvLang, boolean>;

/**
 * Which CV PDFs exist in `public/documents/`. Computed on the server at build
 * time (src/lib/cv.ts) and passed down, so client components never link to a
 * file that is not there.
 */
const CvContext = createContext<CvAvailability>({ en: false, fr: false });

export function CvProvider({
  available,
  children,
}: {
  available: CvAvailability;
  children: React.ReactNode;
}) {
  return <CvContext.Provider value={available}>{children}</CvContext.Provider>;
}

export const useCvAvailability = () => useContext(CvContext);
export const useCvAvailable = (lang: CvLang = "en") => useContext(CvContext)[lang];
