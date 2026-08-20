import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Gemeinsame Hülle für alle Sektionen: Trennlinie, Abstand, Kopfzeile. */
export function Section({
  id,
  eyebrow,
  heading,
  lede,
  centered = false,
  children,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  lede?: string;
  centered?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-line py-19">
      <div className={`mx-auto max-w-[1080px] px-6 ${centered ? "text-center" : ""}`}>
        <Reveal>
          <div
            className={`mb-3.5 flex items-center gap-2.5 text-[12.5px] font-semibold tracking-[0.14em] text-accent uppercase ${
              centered ? "justify-center" : ""
            }`}
          >
            <span className="h-[1.5px] w-[22px] bg-accent" />
            {eyebrow}
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-4 text-[clamp(1.7rem,4vw,2.25rem)] leading-tight font-bold tracking-[-0.035em]">
            {heading}
          </h2>
        </Reveal>
        {lede && (
          <Reveal delay={0.1}>
            <p className={`mb-11 max-w-[600px] text-muted ${centered ? "mx-auto" : ""}`}>
              {lede}
            </p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
