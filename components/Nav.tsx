"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { profile, type Copy, type Lang } from "@/lib/content";

export function Nav({ lang, t }: { lang: Lang; t: Copy }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menü mit Escape schließen — sonst sitzt man auf dem Handy fest.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#infra", label: t.nav.infra },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md backdrop-saturate-150 transition-colors ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
      style={{ backgroundColor: "color-mix(in srgb, var(--bg) 82%, transparent)" }}
    >
      <div className="mx-auto flex h-[66px] max-w-[1080px] items-center justify-between gap-5 px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center whitespace-nowrap text-[17px] font-bold tracking-tight"
        >
          {profile.name}
          <span className="mb-px ml-[3px] inline-block h-[7px] w-[7px] rounded-full bg-accent" />
        </a>

        <nav className="hidden gap-[26px] text-[14.5px] font-medium text-muted lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative whitespace-nowrap transition-colors hover:text-fg">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle lang={lang} label={t.nav.langLabel} />
          <ThemeToggle label={t.nav.themeLabel} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t.nav.menuLabel}
            className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[9px] border border-line bg-surface text-muted transition-colors hover:text-fg lg:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Ausklappmenü für schmale Bildschirme. */}
      <nav
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-bg lg:hidden"
      >
        <ul className="mx-auto max-w-[1080px] px-6 py-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-3 text-[15px] font-medium text-muted transition-colors last:border-b-0 hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
