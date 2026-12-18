/** Text supports **bold**, *italic* and ~~strikethrough~~ (for wrong examples); markers may nest. */
export type Block =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "tip"; text: string }
  | { type: "trap"; text: string };

/** [prompt, choices, answer index, Thai explanation]. For Part 1 the first item is the scene description. */
export type ExRaw = [prompt: string, choices: string[], answer: number, explain: string];

export interface Lesson {
  slug: string;
  group: "grammar" | "listening" | "reading";
  title: string;
  en: string;
  summary: string;
  week: number;
  blocks: Block[];
  exercises?: { part: 1 | 2 | 5; items: ExRaw[] };
  practice?: { href: string; label: string };
}
