import type { ReactNode } from "react";

/** Tiny inline markup: **bold**, *italic*, ~~wrong example~~. Markers toggle, so they can nest. */
export function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let bold = false;
  let ital = false;
  let strike = false;
  let buf = "";
  const flush = () => {
    if (!buf) return;
    const cls = [
      bold ? "font-semibold text-slate-900" : "",
      ital ? "italic" : "",
      strike ? "text-rose-500 line-through decoration-rose-400" : "",
    ]
      .filter(Boolean)
      .join(" ");
    out.push(
      <span key={out.length} className={cls || undefined}>
        {buf}
      </span>,
    );
    buf = "";
  };
  for (let i = 0; i < text.length; i++) {
    if (text.startsWith("**", i)) {
      flush();
      bold = !bold;
      i++;
    } else if (text.startsWith("~~", i)) {
      flush();
      strike = !strike;
      i++;
    } else if (text[i] === "*") {
      flush();
      ital = !ital;
    } else buf += text[i];
  }
  flush();
  return out;
}
