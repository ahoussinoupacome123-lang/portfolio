import { ArrowUpRight, Target } from "lucide-react";
import { lookingFor } from "@/config/experience";
import { mailtoLinks } from "@/lib/mailto";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CvButton } from "@/components/ui/CvButton";

export function Looking() {
  return (
    <Section
      id="looking"
      index="06"
      eyebrow="What I'm Looking For"
      title="The kind of opportunity I'd do my best work in."
      lead="I'm a third-year student, not a senior engineer — what I bring is momentum, a habit of finishing things, and a real appetite for being reviewed by people better than me."
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {lookingFor.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i % 2}
              className={i === lookingFor.length - 1 && lookingFor.length % 2 === 1 ? "bg-bg sm:col-span-2" : "bg-bg"}
            >
              <div className="group flex h-full gap-3.5 bg-bg p-5 transition-colors duration-300 hover:bg-surface">
                <Target
                  className="mt-0.5 size-4 shrink-0 text-faint transition-colors duration-300 group-hover:text-accent"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-[0.9rem] font-medium text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={1}>
          <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[var(--accent-line)] bg-accent-soft p-6 sm:p-7">
            <div>
              <p className="u-eyebrow">Next step</p>
              <p className="u-pretty mt-3 text-[1.0625rem] font-medium leading-snug tracking-tight">
                If any of that matches a role you&apos;re filling, the fastest thing is to just send me a message.
              </p>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">
                I reply to every genuine enquiry, and I&apos;m happy to walk through any of the projects above in
                detail.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <ButtonLink href={mailtoLinks.interview} variant="primary" size="sm" className="w-full">
                Request an Interview
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <CvButton variant="secondary" size="sm" className="w-full" />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
