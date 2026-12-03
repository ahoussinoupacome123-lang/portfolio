import { GraduationCap, Users } from "lucide-react";
import { experiences } from "@/config/experience";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Experience & Leadership"
      title="Responsibility I've actually held."
      lead="Not a career history — I'm still a student. What I can point to is a leadership role I hold at school and two teaching posts in Ghana, which are the reason I can explain technical work to people who don't write code."
    >
      <div className="space-y-6">
        {experiences.map((x, i) => (
          <Reveal key={x.role + x.organisation} delay={i}>
            <article className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <span className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[var(--accent-line)] to-transparent" aria-hidden="true" />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-bg-elevated text-accent">
                    {x.kind === "Leadership" ? (
                      <Users className="size-[1.1rem]" aria-hidden="true" />
                    ) : (
                      <GraduationCap className="size-[1.1rem]" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <h3 className="text-[1.0625rem] font-semibold tracking-tight">
                      {x.role} <span className="text-muted">—</span> {x.organisation}
                    </h3>
                    <p className="mt-1 text-[0.8125rem] text-muted">{x.context}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Tag tone="accent">{x.kind}</Tag>
                  <Tag>{x.period}</Tag>
                </div>
              </div>

              <p className="u-pretty mt-6 max-w-3xl text-[0.9375rem] leading-[1.75] text-muted">{x.summary}</p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {x.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                    <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>

              <ul className="mt-7 flex flex-wrap gap-1.5 border-t border-line pt-5">
                {x.skills.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
