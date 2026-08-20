import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { skillGroups, type Copy, type Lang } from "@/lib/content";

export function Skills({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <Section
      id="skills"
      eyebrow={t.skills.eyebrow}
      heading={t.skills.heading}
      lede={t.skills.lede}
    >
      <div className="grid gap-3.5 md:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title.en} delay={(i % 2) * 0.06}>
            <div className="h-full rounded-[14px] border border-line bg-surface px-5.5 py-5">
              <h3 className="mb-3.5 text-[12.5px] font-semibold tracking-[0.12em] text-muted uppercase">
                {g.title[lang]}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-[7px] border border-transparent bg-soft px-2.5 py-[5px] text-[12.5px] font-medium transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
