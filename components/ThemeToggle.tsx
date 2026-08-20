"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(false);

  // Beim ersten Rendern den Zustand übernehmen, den das Inline-Skript in
  // layout.tsx bereits gesetzt hat — sonst blinkt das Icon kurz falsch.
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Privater Modus o. Ä. — dann gilt die Einstellung nur für diesen Besuch.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[9px] border border-line bg-surface text-muted transition-colors hover:border-muted hover:text-fg"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
