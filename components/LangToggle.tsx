import Link from "next/link";
import type { Lang } from "@/lib/content";

/**
 * Die beiden Sprachfassungen sind eigene, vorgerenderte Seiten
 * (/ für Englisch, /de/ für Deutsch) — gut für Suchmaschinen und
 * teilbar per Link.
 */
export function LangToggle({ lang, label }: { lang: Lang; label: string }) {
  return (
    <Link
      href={lang === "de" ? "/" : "/de/"}
      aria-label={label}
      className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] border border-line bg-surface text-xs font-semibold text-muted transition-colors hover:border-muted hover:text-fg"
    >
      {lang === "de" ? "EN" : "DE"}
    </Link>
  );
}
