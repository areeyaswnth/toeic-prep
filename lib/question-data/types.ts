/** Part 5: [sentence, choices, answer index, tag, Thai explanation] */
export type Q5Raw = [prompt: string, choices: string[], answer: number, tag: string, explain: string];

/** Part 2 (new items): [spoken question, choices with the CORRECT ONE FIRST, Thai explanation] */
export type Q2Raw = [prompt: string, choices: [string, string, string], explain: string];

/** Question inside a set: [question, choices, answer index, Thai explanation] */
export type SetQRaw = [prompt: string, choices: string[], answer: number, explain: string];

export interface ScriptLine {
  s: "M" | "W";
  t: string;
}

export interface RawSet {
  id: string;
  title: string;
  passage?: string;
  script?: ScriptLine[];
  questions: SetQRaw[];
}
