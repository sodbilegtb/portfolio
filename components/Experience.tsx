import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { timeline, type Copy, type Lang } from "@/lib/content";

export function Experience({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <Section
      id="experience"
      eyebrow={t.experience.eyebrow}
      heading={t.experience.heading}
      lede={t.experience.lede}
    >
      <div className="relative pl-[26px]">
        {/* Senkrechte Linie der Timeline. */}
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[5px] w-[1.5px] bg-line"
        />
        {timeline.map((item, i) => (
          <Reveal key={i} delay={i * 0.06}>
            {/* last:pb-0 funktioniert hier nicht: jedes Element ist einziges
                Kind seines Animations-Wrappers und damit immer :last-child. */}
            <div
              className={`relative ${i === timeline.length - 1 ? "" : "pb-9"}`}
            >
              <span
                aria-hidden
                className={`absolute top-[7px] -left-[26px] h-[11px] w-[11px] rounded-full border-2 ${
                  item.current ? "border-accent bg-accent" : "border-line bg-bg"
                }`}
              />
              <div className="mb-1.5 font-mono text-[12.5px] font-medium text-muted">
                {item.date[lang]}
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em]">
                {item.role[lang]}
              </h3>
              <div className="mb-2.5 text-[14.5px] font-medium text-accent">
                {item.org}
              </div>
              <p className="max-w-[640px] text-[15px] text-muted">
                {item.description[lang]}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
