import { GraduationCap, Languages, MapPin, User } from "lucide-react";
import { interests, profile } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { CvButton } from "@/components/ui/CvButton";

const paragraphs = [
  "I'm in my third year of Computer Science at EPITECH Benin, in Cotonou. EPITECH teaches by making you build: most of what I know comes from shipping projects on a deadline, breaking them, and being told honestly where they fall short. That suits how I learn.",
  "What pulls me toward software engineering is the moment an idea stops being a description and becomes something a person can actually use. I care about the unglamorous parts that decide whether that happens — how the code is structured, whether it holds up when someone unexpected touches it, and whether the thing is genuinely clear to the person in front of it.",
  "Artificial intelligence is where most of my curiosity sits right now, but less for the models themselves than for the engineering around them: retrieval, structured output, evaluation, and knowing when an answer should not be trusted. I'm equally drawn to cybersecurity and to open source, for the same reason — both reward people who read carefully and assume nothing.",
  "I'd like to do that work with an international team. I'm comfortable in French and English, I'm used to collaborating through Git and review rather than over someone's shoulder, and I'm looking for a place where the quality bar is higher than the one I can set for myself.",
];

const facts = [
  { icon: User, label: "Name", value: profile.name },
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: GraduationCap, label: "Education", value: profile.education },
];

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="A student engineer who would rather build the thing than describe it."
    >
      <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
        <div className="space-y-5">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i}>
              <p className="u-pretty text-[1.0125rem] leading-[1.75] text-muted">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={4}>
            <div className="pt-4">
              <p className="u-eyebrow mb-3">Professional interests</p>
              <ul className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Profile panel */}
        <Reveal delay={2}>
          <aside className="sticky top-24 rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)]">
            <p className="u-eyebrow">Profile</p>

            {/* Each wrapper div holds exactly one <dt> + <dd>, as the spec requires. */}
            <dl className="mt-5 space-y-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                    <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1 pl-[1.375rem] text-[0.9rem] text-ink">{value}</dd>
                </div>
              ))}

              <div>
                <dt className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                  <GraduationCap className="size-3.5 shrink-0" aria-hidden="true" />
                  Current level
                </dt>
                <dd className="mt-1 pl-[1.375rem] text-[0.9rem] text-ink">{profile.level}</dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
                  <Languages className="size-3.5 shrink-0" aria-hidden="true" />
                  Languages
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5 pl-[1.375rem]">
                  {profile.languages.map((l) => (
                    <Tag key={l}>{l}</Tag>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-line pt-5">
              <CvButton variant="secondary" size="sm" className="w-full" />
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
