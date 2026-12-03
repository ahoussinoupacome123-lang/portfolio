"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Camera } from "lucide-react";
import { alsoBuilt, projectCategories, projects, type Project, type ProjectCategory } from "@/config/projects";
import { ease } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { cn } from "@/lib/cn";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured Projects"
      title="Three things I built, and what each one actually taught me."
      lead="Every screenshot below is the real application, captured running locally — not a mock-up or a stock image. Open a case study for the problem, the architecture and my specific contribution."
    >
      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <LayoutGroup id="project-filter">
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-1.5">
            {projectCategories.map((c) => {
              const selected = filter === c;
              const count = c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "relative rounded-full border px-3.5 py-1.5 text-[0.8125rem] transition-colors duration-200",
                    selected ? "border-[var(--accent-line)] text-ink" : "border-line text-muted hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-accent-soft"
                      transition={{ duration: 0.32, ease }}
                    />
                  )}
                  <span className="relative">
                    {c}
                    <span className="ml-1.5 font-mono text-[0.625rem] text-faint">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <p className="inline-flex items-center gap-1.5 text-[0.75rem] text-faint">
          <Camera className="size-3.5" aria-hidden="true" />
          Authentic screenshots
        </p>
      </div>

      {/* Grid */}
      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.li key={p.slug} layout exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
              <ProjectCard project={p} index={i} onOpen={() => setOpen(p)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <p className="rounded-xl border border-line bg-surface px-5 py-8 text-center text-sm text-muted">
          No projects in this category yet.
        </p>
      )}

      {/* Breadth, without pretending each of these is a case study. */}
      <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <p className="u-eyebrow">Also built</p>
        <p className="mt-2.5 max-w-3xl text-[0.8125rem] leading-relaxed text-muted">
          School and personal projects listed on my CV. They aren&apos;t written up here — the three above are the
          ones I can talk about in depth.
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {alsoBuilt.map((item) => (
            <li
              key={item}
              className="rounded-md border border-line bg-bg px-2.5 py-1.5 font-mono text-[0.6875rem] text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
