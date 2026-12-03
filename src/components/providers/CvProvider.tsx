"use client";

import { createContext, useContext } from "react";

/**
 * Whether the real CV PDF exists in `public/documents/`. Computed on the
 * server at build time (src/lib/cv.ts) and passed down, so client components
 * never link to a file that is not there.
 */
const CvContext = createContext<boolean>(false);

export function CvProvider({ available, children }: { available: boolean; children: React.ReactNode }) {
  return <CvContext.Provider value={available}>{children}</CvContext.Provider>;
}

export const useCvAvailable = () => useContext(CvContext);
