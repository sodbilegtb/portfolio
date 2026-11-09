import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { profile, type Copy } from "@/lib/content";

export function Contact({ t }: { t: Copy }) {
  return (
    <section id="contact" className="border-t border-line py-23 text-center">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal>
          <div className="mb-3.5 flex items-center justify-center gap-2.5 text-[12.5px] font-semibold tracking-[0.14em] text-accent uppercase">
            <span className="h-[1.5px] w-[22px] bg-accent" />
            {t.contact.eyebrow}
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-3.5 text-[clamp(1.7rem,4vw,2.25rem)] leading-tight font-bold tracking-[-0.035em]">
            {t.contact.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mb-8 max-w-[480px] text-muted">{t.contact.lede}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="flex flex-wrap justify-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2.5 rounded-[11px] bg-accent px-5 py-2.5 text-[14.5px] font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
            >
              <Mail size={16} />
              {profile.email}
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
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-[11px] border border-line bg-surface px-5 py-2.5 text-[14.5px] font-semibold transition-all hover:-translate-y-0.5 hover:border-muted"
            >
              <LinkedinIcon size={16} />
              LinkedIn
            </a>
            {profile.resume && (
              <a
                href={profile.resume}
                className="inline-flex items-center gap-2.5 rounded-[11px] border border-line bg-surface px-5 py-2.5 text-[14.5px] font-semibold transition-all hover:-translate-y-0.5 hover:border-muted"
              >
                <Download size={16} />
                {t.contact.resume}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
