import { ArrowRight, Database, Globe, MapPin, Workflow } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { pipeline, type Copy, type Lang } from "@/lib/content";

const icons = {
  github: GithubIcon,
  workflow: Workflow,
  database: Database,
  globe: Globe,
  pin: MapPin,
} as const;

export function Infrastructure({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <Section
      id="infra"
      eyebrow={t.infra.eyebrow}
      heading={t.infra.heading}
      lede={t.infra.lede}
    >
      <Reveal>
        <div className="rounded-[14px] border border-line bg-surface p-7 shadow-sm">
          <ol className="flex flex-col items-stretch gap-2.5 lg:flex-row">
            {pipeline.map((node, i) => {
              const Icon = icons[node.icon];
              const title =
                typeof node.title === "string" ? node.title : node.title[lang];
              return (
                <li key={i} className="contents">
                  <div className="flex-1 rounded-[11px] border border-line bg-soft px-3.5 py-4 text-center transition-colors hover:border-accent hover:bg-accent-soft">
                    <span className="mb-[7px] flex justify-center text-accent">
                      <Icon size={19} />
                    </span>
                    <div className="text-[13.5px] font-semibold tracking-[-0.01em]">
                      {title}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-muted">
                      {node.sub[lang]}
                    </div>
                  </div>
                  {i < pipeline.length - 1 && (
                    <div
                      aria-hidden
                      className="flex shrink-0 items-center justify-center text-muted"
                    >
                      <ArrowRight size={16} className="rotate-90 lg:rotate-0" />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}
