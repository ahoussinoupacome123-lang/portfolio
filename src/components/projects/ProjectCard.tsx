"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Maximize2 } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import type { Project } from "@/config/projects";
import { ease } from "@/lib/motion";
import { Tag } from "@/components/ui/Tag";
import { withBase } from "@/lib/base-path";

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease, delay: (index % 3) * 0.08 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-[var(--shadow-card)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong"
    >
      {/* Screenshot */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open details for ${project.name}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg-sunken text-left"
      >
        <Image
          src={withBase(project.cover)}
          alt={`${project.name} — real screenshot of the running application`}
          fill
          sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035]"
          priority={index === 0}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[var(--bg-elevated)] via-transparent to-transparent opacity-55" />

        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-line bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] px-2.5 py-1 font-mono text-[0.625rem] text-muted opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="size-3" aria-hidden="true" />
          View details
        </span>

        <span
          className="absolute left-3 top-3 size-1.5 rounded-full"
          style={{ background: project.accent }}
          aria-hidden="true"
        />
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[1.0625rem] font-semibold tracking-tight">{project.name}</h3>
          <span className="font-mono text-[0.6875rem] text-faint">{project.year}</span>
        </div>

        <p className="u-pretty mt-2.5 text-[0.875rem] leading-relaxed text-muted">{project.tagline}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
          {project.stack.length > 5 && (
            <li>
              <Tag>+{project.stack.length - 5}</Tag>
            </li>
          )}
        </ul>

        <div className="mt-6 flex items-center gap-1 border-t border-line pt-4">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-surface px-3.5 py-2 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-surface-hover"
          >
            Case study
            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
          {/* Only rendered for a project that really has a reachable demo. */}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.8125rem] font-medium text-accent transition-colors hover:text-ink"
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              Live demo
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.8125rem] text-muted transition-colors hover:text-ink"
          >
            <Github className="size-3.5" aria-hidden="true" />
            Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}
