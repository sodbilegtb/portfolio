import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Globe,
  Layers,
  Mic,
  Package,
  Zap,
} from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { projects, type Copy, type Lang, type Project } from "@/lib/content";

const icons = {
  calendar: Calendar,
  mic: Mic,
  box: Package,
  book: BookOpen,
  globe: Globe,
  zap: Zap,
  layers: Layers,
} as const;

function Card({ p, t, lang }: { p: Project; t: Copy; lang: Lang }) {
  const Icon = icons[p.icon];
  // Ohne hinterlegten Link wird die Karte nicht klickbar gerendert.
  const Wrapper = p.href ? "a" : "div";
  const linkProps = p.href
    ? { href: p.href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className="group flex h-full flex-col gap-[11px] rounded-[14px] border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-lg"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent">
          <Icon size={19} />
        </span>
        <span className="text-[11.5px] font-semibold tracking-[0.08em] text-muted uppercase">
          {p.tag[lang]}
        </span>
      </div>

      <h3 className="text-[17.5px] font-semibold tracking-[-0.02em]">
        {p.title[lang]}
      </h3>
      <p className="flex-1 text-[14.5px] text-muted">{p.description[lang]}</p>

      <ul className="mt-1 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <li
            key={s}
            className="rounded-[7px] bg-soft px-2.5 py-[3.5px] text-[11.5px] font-medium text-muted"
          >
            {s}
          </li>
        ))}
      </ul>

      {p.href && (
        <span className="mt-1.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent">
          {t.projects.view}
          <ArrowUpRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      )}
    </Wrapper>
  );
}

export function Projects({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <Section
      id="projects"
      eyebrow={t.projects.eyebrow}
      heading={t.projects.heading}
      lede={t.projects.lede}
    >
      <div className="grid gap-[18px] md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.06} className="flex">
            <Card p={p} t={t} lang={lang} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
