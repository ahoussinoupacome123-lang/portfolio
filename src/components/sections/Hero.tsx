"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import { contact, positioning, site } from "@/config/site";
import { ease, fadeUp, riseWord } from "@/lib/motion";
import { mailtoLinks } from "@/lib/mailto";
import { ButtonLink } from "@/components/ui/Button";
import { CvButtonGroup } from "@/components/ui/CvButton";
import { HeroVisual } from "@/components/sections/HeroVisual";

const line1 = ["Building", "thoughtful", "software."];
const line2 = ["Exploring", "the", "possibilities", "of", "AI."];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Restrained backdrop: a fine grid that fades out, plus one soft accent wash. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="u-grid-bg u-mask-fade-b absolute inset-0 opacity-70" />
        <div
          className="absolute -top-40 left-1/2 h-[42rem] w-[70rem] -translate-x-1/2 rounded-full opacity-[0.22] blur-[120px]"
          style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-[72rem] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        {/* ── Left: the message ── */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pl-2.5 pr-4"
          >
            <span className="relative grid size-2 place-items-center text-[var(--ok)]">
              <span className="u-pulse-ring absolute inset-0 rounded-full" />
              <span className="relative size-2 rounded-full bg-current" />
            </span>
            <span className="text-[0.8125rem] text-muted">{site.availability}</span>
          </motion.div>

          {/* The animated words carry the heading visually and are aria-hidden, so the
              accessible name comes from aria-label. Using a label rather than a second
              sr-only copy keeps the headline from appearing twice to anything reading
              the raw text, such as an ATS or a link preview. */}
          <h1
            id="hero-title"
            aria-label={site.headline}
            className="mt-7 max-w-[15ch] text-[clamp(2.05rem,5vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em]"
          >
            {[line1, line2].map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.08em]">
                {line.map((word, wi) => (
                  <motion.span
                    key={word + wi}
                    aria-hidden="true"
                    className="inline-block"
                    variants={riseWord}
                    custom={li * line1.length + wi}
                    initial="hidden"
                    animate="show"
                  >
                    <span className={li === 1 && wi >= 3 ? "text-accent" : undefined}>{word}</span>
                    {wi < line.length - 1 ? <span>&nbsp;</span> : null}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            variants={fadeUp}
            custom={7}
            initial="hidden"
            animate="show"
            className="u-pretty mt-6 max-w-xl text-[1.0125rem] leading-relaxed text-muted"
          >
            {site.intro}
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={8.5}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="#projects" variant="primary">
              Explore My Projects
              <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
            <CvButtonGroup variant="secondary" label="Download My CV" />
            <ButtonLink href={mailtoLinks.hello} variant="ghost">
              Let&apos;s Talk
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={10}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-faint"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" />
              {site.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-3.5" aria-hidden="true" />
              EPITECH Benin · 3rd year
            </span>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <Github className="size-3.5" aria-hidden="true" />
              {contact.githubHandle}
            </a>
          </motion.div>
        </div>

        {/* ── Right: the visual ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.35 }}
          className="relative hidden lg:block"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Role marquee along the bottom edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-line py-3">
        <div className="u-mask-fade-x flex overflow-hidden">
          <div className="u-marquee flex shrink-0 items-center gap-8 pr-8">
            {/* The marquee needs four copies to scroll seamlessly, but only the first
                is readable: the rest are aria-hidden so each role is read once, not
                four times, by screen readers and by anything extracting page text. */}
            {[...positioning, ...positioning, ...positioning, ...positioning].map((p, i) => (
              <span
                key={i}
                aria-hidden={i >= positioning.length ? true : undefined}
                className="flex shrink-0 items-center gap-8 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-faint"
              >
                {p}
                <span className="size-1 rounded-full bg-[var(--line-strong)]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
