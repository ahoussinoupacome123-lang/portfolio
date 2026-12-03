"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { ease } from "@/lib/motion";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            })
          }
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.28, ease }}
          className="no-print fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full border border-line bg-[color-mix(in_srgb,var(--bg-elevated)_88%,transparent)] text-muted shadow-[var(--shadow-card)] backdrop-blur-xl transition-colors hover:border-[var(--accent-line)] hover:text-accent"
        >
          <ArrowUp className="size-[1.05rem]" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
