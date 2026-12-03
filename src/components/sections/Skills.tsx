import { skillGroups } from "@/config/skills";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="The tools I reach for, grouped by what they're actually for."
      lead="No percentages or star ratings — those would be numbers I invented. What each of these looks like in practice is visible in the projects below."
    >
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = group.icon;
          return (
            <Reveal as="li" key={group.title} delay={i % 3} className="group bg-bg">
              <div className="flex h-full flex-col gap-4 bg-bg p-6 transition-colors duration-300 hover:bg-surface">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-faint transition-colors duration-300 group-hover:border-[var(--accent-line)] group-hover:text-accent">
                    <Icon className="size-[1.05rem]" aria-hidden="true" />
                  </span>
                  <h3 className="text-[0.95rem] font-semibold tracking-tight">{group.title}</h3>
                </div>

                <p className="text-[0.8125rem] leading-relaxed text-faint">{group.hint}</p>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[0.6875rem] text-muted transition-colors duration-200 group-hover:border-line-strong group-hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
