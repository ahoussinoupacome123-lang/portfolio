import { Award, GraduationCap, MapPin } from "lucide-react";
import { certificates, education } from "@/config/experience";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export function EducationSection() {
  return (
    <Section
      id="education"
      index="05"
      eyebrow="Education"
      title="Where I'm learning, and how."
    >
      <ol className="relative">
        {/* timeline rail */}
        <span
          className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent-line)] via-line to-transparent sm:left-[23px]"
          aria-hidden="true"
        />
        {education.map((e, i) => (
          <Reveal as="li" key={e.institution} delay={i} className="relative pl-14 sm:pl-[4.5rem]">
            <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-xl border border-line bg-bg-elevated text-accent sm:size-12">
              <GraduationCap className="size-[1.15rem]" aria-hidden="true" />
            </span>

            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[1.0625rem] font-semibold tracking-tight">{e.institution}</h3>
                  <p className="mt-1 text-[0.9rem] text-muted">{e.credential}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Tag tone="accent">{e.status}</Tag>
                  <Tag>{e.period}</Tag>
                </div>
              </div>

              <p className="mt-3 inline-flex items-center gap-1.5 text-[0.8125rem] text-faint">
                <MapPin className="size-3.5" aria-hidden="true" />
                {e.location}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                    <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-[var(--line-strong)]" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>

      {/* Certificates — exactly as listed on the CV, nothing added. */}
      <Reveal delay={1}>
        <div className="mt-10 rounded-2xl border border-line bg-surface p-6 sm:p-7">
          <p className="u-eyebrow flex items-center gap-2">
            <Award className="size-3.5" aria-hidden="true" />
            Certificates
          </p>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {certificates.map((c) => (
              <li key={c.title} className="flex h-full flex-col bg-bg-elevated p-4">
                <p className="text-[0.875rem] font-medium leading-snug text-ink">{c.title}</p>
                <p className="mt-auto pt-3 font-mono text-[0.6875rem] text-faint">
                  {c.issuer} · {c.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
