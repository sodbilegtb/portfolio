import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { rich } from "@/lib/rich";
import type { Copy } from "@/lib/content";

export function About({ t }: { t: Copy }) {
  return (
    <Section id="about" eyebrow={t.about.eyebrow} heading={t.about.heading}>
      <div className="mt-10 grid items-start gap-14 lg:grid-cols-[1.35fr_0.95fr]">
        <Reveal>
          <div className="space-y-4">
            {t.about.paragraphs.map((p, i) => (
              <p key={i} className="text-muted">
                {rich(p)}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="rounded-[14px] border border-line bg-surface px-5 py-1.5 shadow-sm">
            {t.about.facts.map((f) => (
              <div
                key={f.k}
                className="flex justify-between gap-4 border-b border-line py-3.5 text-[14.5px] last:border-b-0"
              >
                <dt className="text-muted">{f.k}</dt>
                <dd className="text-right font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
