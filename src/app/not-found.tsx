import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Monogram } from "@/components/ui/Monogram";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page doesn't exist — but the portfolio does.",
  robots: { index: false, follow: true },
};

const destinations = [
  { href: "/#projects", label: "Featured projects", hint: "Three things I actually built" },
  { href: "/#about", label: "About me", hint: "Who I am and how I work" },
  { href: "/#contact", label: "Contact", hint: "The fastest way to reach me" },
];

export default function NotFound() {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="u-grid-bg u-mask-fade-b absolute inset-0 opacity-70" />
        <div
          className="absolute -top-32 left-1/2 h-[32rem] w-[48rem] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
        />
      </div>

      <div className="w-full max-w-lg text-center">
        <Link href="/" className="group inline-flex items-center gap-2.5">
          <Monogram />
          <span className="text-[0.9rem] font-semibold tracking-tight">{site.name}</span>
        </Link>

        <p className="u-eyebrow mt-12">Error 404</p>
        <h1 className="u-balance mt-4 text-[clamp(1.9rem,7vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          This page doesn&apos;t exist.
        </h1>
        <p className="u-pretty mx-auto mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted">
          The link is broken or the page has moved. Everything worth seeing is one click away.
        </p>

        <ul className="mt-10 space-y-px overflow-hidden rounded-2xl border border-line bg-line text-left">
          {destinations.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="group flex items-center justify-between gap-4 bg-bg px-5 py-4 transition-colors hover:bg-surface">
                <span>
                  <span className="block text-[0.9rem] text-ink">{d.label}</span>
                  <span className="block text-[0.75rem] text-faint">{d.hint}</span>
                </span>
                <span aria-hidden="true" className="text-faint transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-[var(--accent-ink)] transition-[filter] hover:brightness-110"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
