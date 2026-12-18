import { Mail, MapPin } from "lucide-react";
import { contact } from "@/config/site";
import { mailtoLinks } from "@/lib/mailto";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { CvButtonGroup } from "@/components/ui/CvButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      eyebrow="Contact"
      title="Let's talk."
      lead="Whether it's an internship, a junior role or a project you'd like a hand with — the quickest way to reach me is below."
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {/* Details */}
        <Reveal>
          <div className="space-y-6">
            <ul className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
              <li>
                <a
                  href={mailtoLinks.hello}
                  className="group flex items-center gap-3.5 bg-bg px-5 py-4 transition-colors hover:bg-surface"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-faint transition-colors group-hover:border-[var(--accent-line)] group-hover:text-accent">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                      Email
                    </span>
                    <span className="block truncate text-[0.875rem] text-ink">{contact.email}</span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${contact.schoolEmail}`}
                  className="group flex items-center gap-3.5 bg-bg px-5 py-4 transition-colors hover:bg-surface"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-faint transition-colors group-hover:border-[var(--accent-line)] group-hover:text-accent">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                      School email
                    </span>
                    <span className="block truncate text-[0.875rem] text-ink">{contact.schoolEmail}</span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-3.5 bg-bg px-5 py-4 transition-colors hover:bg-surface"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-faint transition-colors group-hover:border-[var(--accent-line)] group-hover:text-accent">
                    <GithubIcon className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                      GitHub
                    </span>
                    <span className="block truncate text-[0.875rem] text-ink">{contact.githubHandle}</span>
                  </span>
                </a>
              </li>

              <li>
                {contact.linkedin ? (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3.5 bg-bg px-5 py-4 transition-colors hover:bg-surface"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-faint transition-colors group-hover:border-[var(--accent-line)] group-hover:text-accent">
                      <LinkedinIcon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                        LinkedIn
                      </span>
                      <span className="block truncate text-[0.875rem] text-ink">View profile</span>
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-3.5 bg-bg px-5 py-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-faint">
                      <LinkedinIcon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                        LinkedIn
                      </span>
                      <span className="block text-[0.875rem] text-faint">Not linked yet</span>
                    </span>
                  </div>
                )}
              </li>

              <li className="flex items-center gap-3.5 bg-bg px-5 py-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-faint">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                    Location
                  </span>
                  <span className="block text-[0.875rem] text-ink">{contact.location}</span>
                </span>
              </li>
            </ul>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-[0.875rem] leading-relaxed text-muted">
                Prefer to read first? Take the CV — it&apos;s the short version of everything on this page.
              </p>
              <CvButtonGroup variant="secondary" size="sm" stack className="mt-4" />
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={1}>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-[1.0625rem] font-semibold tracking-tight">Send me a message</h3>
            <p className="mt-1.5 text-[0.8125rem] text-muted">
              Tell me a little about the role or the project and I&apos;ll come back to you.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
