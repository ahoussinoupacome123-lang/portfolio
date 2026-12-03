import { Mail } from "lucide-react";
import { contact, navItems, site } from "@/config/site";
import { mailtoLinks } from "@/lib/mailto";
import { Monogram } from "@/components/ui/Monogram";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line">
      <div className="u-grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="group flex items-center gap-2.5">
              <Monogram />
              <span className="text-[0.95rem] font-semibold tracking-tight">{site.name}</span>
            </div>
            <p className="u-pretty mt-4 max-w-xs text-[0.875rem] leading-relaxed text-muted">
              Computer Science student at EPITECH Benin, building full-stack web applications and AI-powered tools.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-2 pr-3.5">
              <span className="size-1.5 rounded-full bg-[var(--ok)]" aria-hidden="true" />
              <span className="text-[0.75rem] text-muted">{site.availability}</span>
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="u-eyebrow">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-[0.875rem] text-muted transition-colors hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="u-eyebrow">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[0.875rem] text-muted transition-colors hover:text-ink"
                >
                  <GithubIcon className="size-3.5" />
                  GitHub
                </a>
              </li>
              <li>
                {contact.linkedin ? (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-[0.875rem] text-muted transition-colors hover:text-ink"
                  >
                    <LinkedinIcon className="size-3.5" />
                    LinkedIn
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-[0.875rem] text-faint">
                    <LinkedinIcon className="size-3.5" />
                    LinkedIn — not linked yet
                  </span>
                )}
              </li>
              <li>
                <a
                  href={mailtoLinks.hello}
                  className="inline-flex items-center gap-2 text-[0.875rem] text-muted transition-colors hover:text-ink"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-faint">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.6875rem] text-faint">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
