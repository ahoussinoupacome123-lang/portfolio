"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Info, X } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import type { Project } from "@/config/projects";
import { ease } from "@/lib/motion";
import { Tag } from "@/components/ui/Tag";
import { ButtonLink } from "@/components/ui/Button";
import { withBase } from "@/lib/base-path";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [shot, setShot] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const open = Boolean(project);

  // Reset the gallery when a different project is opened. Adjusting state
  // during render (rather than in an effect) avoids a wasted second pass.
  const [shownSlug, setShownSlug] = useState(project?.slug);
  if (project?.slug !== shownSlug) {
    setShownSlug(project?.slug);
    setShot(0);
  }

  const next = useCallback(() => {
    if (project) setShot((s) => (s + 1) % project.shots.length);
  }, [project]);
  const prev = useCallback(() => {
    if (project) setShot((s) => (s - 1 + project.shots.length) % project.shots.length);
  }, [project]);

  // Escape to close, arrows to move through the gallery, scroll lock,
  // and focus moved into the dialog then restored on close.
  useEffect(() => {
    if (!open) return;
    const restore = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Focus without letting the browser scroll the tall panel into view, then
    // make sure the dialog opens at its own top rather than mid-content.
    panelRef.current?.focus({ preventScroll: true });
    overlayRef.current?.scrollTo({ top: 0 });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      restore?.focus?.();
    };
  }, [open, onClose, next, prev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          ref={overlayRef}
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto overscroll-contain p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <button
            aria-label="Close case study"
            onClick={onClose}
            className="fixed inset-0 h-full w-full cursor-default bg-[color-mix(in_srgb,var(--bg-sunken)_82%,transparent)] backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.38, ease }}
            className="relative z-10 my-0 w-full max-w-5xl overflow-hidden border border-line bg-bg-elevated shadow-[0_40px_120px_-40px_rgba(0,0,0,.85)] outline-none sm:my-4 sm:rounded-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-line bg-[color-mix(in_srgb,var(--bg-elevated)_88%,transparent)] px-5 py-4 backdrop-blur-xl sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="size-1.5 rounded-full" style={{ background: project.accent }} aria-hidden="true" />
                  <h2 id="case-title" className="text-[1.0625rem] font-semibold tracking-tight">
                    {project.name}
                  </h2>
                  <span className="font-mono text-[0.6875rem] text-faint">{project.year}</span>
                </div>
                <p className="mt-1 truncate text-[0.8125rem] text-muted">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
              >
                <X className="size-[1.05rem]" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 pb-10 pt-6 sm:px-8">
              {/* Gallery */}
              <figure>
                <div className="relative overflow-hidden rounded-xl border border-line bg-bg-sunken">
                  <div className="relative aspect-[16/10] w-full">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={project.shots[shot].src}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={withBase(project.shots[shot].src)}
                          alt={project.shots[shot].alt}
                          fill
                          sizes="(min-width: 1024px) 60rem, 100vw"
                          className="object-contain"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {project.shots.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous screenshot"
                        className="absolute left-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] text-muted backdrop-blur-md transition-colors hover:text-ink"
                      >
                        <ChevronLeft className="size-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        aria-label="Next screenshot"
                        className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] text-muted backdrop-blur-md transition-colors hover:text-ink"
                      >
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-muted">
                  <span>{project.shots[shot].caption}</span>
                  <span className="font-mono text-[0.6875rem] text-faint">
                    {shot + 1} / {project.shots.length}
                  </span>
                </figcaption>
              </figure>

              {/* Thumbnails */}
              {project.shots.length > 1 && (
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                  {project.shots.map((s, i) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setShot(i)}
                      aria-label={`Show screenshot ${i + 1}: ${s.caption}`}
                      aria-current={i === shot}
                      className={
                        "relative h-14 w-24 shrink-0 overflow-hidden rounded-md border transition-opacity " +
                        (i === shot ? "border-[var(--accent-line)] opacity-100" : "border-line opacity-55 hover:opacity-85")
                      }
                    >
                      <Image src={withBase(s.src)} alt="" fill sizes="96px" className="object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}

              {/* Content */}
              <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
                <div className="space-y-9">
                  <Block title="The problem">{project.problem}</Block>
                  <Block title="What it does">{project.solution}</Block>

                  <div>
                    <h3 className="u-eyebrow mb-4">Main features</h3>
                    <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                      {project.features.map((f) => (
                        <li key={f.title} className="bg-bg-elevated p-4">
                          <p className="text-[0.875rem] font-medium text-ink">{f.title}</p>
                          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{f.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="u-eyebrow mb-4">My contribution</h3>
                    <div className="rounded-xl border border-line bg-surface p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag tone="accent">{project.contribution.role}</Tag>
                        <Tag>{project.contribution.commits}</Tag>
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {project.contribution.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                            <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="u-eyebrow mb-4">What I took from it</h3>
                    <ul className="space-y-2.5">
                      {project.learned.map((l) => (
                        <li key={l} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                          <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-[var(--line-strong)]" aria-hidden="true" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sidebar */}
                <aside className="space-y-7">
                  {project.metrics && (
                    <div>
                      <h3 className="u-eyebrow mb-3">Measured</h3>
                      <dl className="space-y-px overflow-hidden rounded-xl border border-line bg-line">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="bg-bg-elevated px-4 py-3">
                            <dt className="text-[0.75rem] text-faint">{m.label}</dt>
                            <dd className="mt-0.5">
                              <span className="block font-mono text-[0.9375rem] text-ink">{m.value}</span>
                              {m.note && <span className="mt-0.5 block text-[0.6875rem] text-faint">{m.note}</span>}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  <div>
                    <h3 className="u-eyebrow mb-3">Built with</h3>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <li key={s}>
                          <Tag>{s}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="u-eyebrow mb-3">Category</h3>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.categories.map((c) => (
                        <li key={c}>
                          <Tag tone="accent">{c}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.disclosure && (
                    <div className="rounded-xl border border-line bg-surface p-4">
                      <p className="flex items-center gap-2 u-eyebrow">
                        <Info className="size-3.5" aria-hidden="true" />
                        Scope &amp; honesty
                      </p>
                      <p className="mt-2.5 text-[0.75rem] leading-relaxed text-muted">{project.disclosure}</p>
                    </div>
                  )}

                  <div className="flex flex-col gap-2">
                    <ButtonLink href={project.repo} variant="secondary" size="sm" className="w-full">
                      <Github className="size-4" aria-hidden="true" />
                      View repository
                    </ButtonLink>
                    {project.demo ? (
                      <ButtonLink href={project.demo} variant="primary" size="sm" className="w-full">
                        Live demo
                      </ButtonLink>
                    ) : (
                      <p className="px-1 text-[0.6875rem] leading-relaxed text-faint">
                        No public live demo — this project runs locally, so the screenshots above are from the real
                        application running on a machine.
                      </p>
                    )}
                  </div>
                </aside>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="u-eyebrow mb-3">{title}</h3>
      <p className="u-pretty text-[0.9375rem] leading-[1.75] text-muted">{children}</p>
    </div>
  );
}
