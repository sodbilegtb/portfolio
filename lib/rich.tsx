import { Fragment, type ReactNode } from "react";

/**
 * Wandelt **fett** aus den Texten in lib/content.ts in <strong>-Elemente um.
 * So bleiben die Inhalte reiner Text und enthalten kein HTML.
 */
export function rich(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-fg">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
