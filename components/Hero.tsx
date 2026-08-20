import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { rich } from "@/lib/rich";
import { profile, type Copy } from "@/lib/content";

export function Hero({ t }: { t: Copy }) {
  return (
    <div id="top" className="relative overflow-hidden pt-24 pb-21">
      {/* Weicher Farbschimmer hinter der Überschrift. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-56 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="mb-[26px] inline-flex items-center gap-2 rounded-full border border-line bg-surface px-[13px] py-1.5 text-[13px] font-medium text-muted">
            <span className="relative h-1.5 w-1.5 rounded-full bg-accent">
              <span className="absolute -inset-[3px] animate-ping rounded-full bg-accent opacity-30" />
            </span>
            {t.hero.badge}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mb-[22px] text-[clamp(2.75rem,7.5vw,5rem)] leading-[1.02] font-bold tracking-[-0.045em]">
            {profile.name}
            <span className="mt-3.5 block text-[clamp(1.25rem,3vw,1.875rem)] leading-tight font-semibold tracking-[-0.03em] text-muted">
              {t.hero.role}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mb-[34px] max-w-[620px] text-[clamp(1.03rem,2vw,1.16rem)] leading-relaxed text-muted">
            {rich(t.hero.lede)}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-[11px] bg-accent px-5 py-2.5 text-[14.5px] font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
            >
              {t.hero.ctaProjects}
              <ArrowRight size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-[11px] border border-line bg-surface px-5 py-2.5 text-[14.5px] font-semibold transition-all hover:-translate-y-0.5 hover:border-muted"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-[11px] border border-line bg-surface px-5 py-2.5 text-[14.5px] font-semibold transition-all hover:-translate-y-0.5 hover:border-muted"
            >
              <Mail size={16} />
              {t.hero.ctaContact}
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
