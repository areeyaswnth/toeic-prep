import { finance, logistics, marketing } from "./vocab-data/business";
import { adjectives, part5, phrasal } from "./vocab-data/grammar";
import { dining, health, housing, tech, travel } from "./vocab-data/life";
import { finance2, hr2, meetings2, office2 } from "./vocab-data/more-work";
import { dining2, logistics2, marketing2, travel2 } from "./vocab-data/more-business";
import { adjectives2, health2, housing2, part5b, phrasal2, tech2 } from "./vocab-data/more-life";
import { confuse, edu, green, legal, media, nouns, retail, verbs } from "./vocab-data/new-cats";
import type { Row } from "./vocab-data/types";
import { hr, meetings, office } from "./vocab-data/work";

export interface Word {
  word: string;
  pos: string;
  th: string;
  ex: string;
  cat: CategoryId;
}

export const CATEGORIES = [
  { id: "office", label: "Office & Admin" },
  { id: "hr", label: "Personnel & HR" },
  { id: "meetings", label: "Meetings & Communication" },
  { id: "finance", label: "Finance & Purchasing" },
  { id: "marketing", label: "Marketing & Sales" },
  { id: "retail", label: "Retail & Customer Service" },
  { id: "logistics", label: "Manufacturing & Logistics" },
  { id: "travel", label: "Travel & Events" },
  { id: "dining", label: "Restaurants & Dining" },
  { id: "housing", label: "Housing & Property" },
  { id: "health", label: "Health & Insurance" },
  { id: "tech", label: "Technology & IT" },
  { id: "legal", label: "Banking, Legal & Contracts" },
  { id: "media", label: "Media & Entertainment" },
  { id: "green", label: "Environment & Energy" },
  { id: "edu", label: "Education & Training" },
  { id: "verbs", label: "Verbs ที่ออกบ่อย" },
  { id: "nouns", label: "Nouns ที่ออกบ่อย" },
  { id: "adjectives", label: "Adjectives ที่ออกบ่อย" },
  { id: "part5", label: "Part 5 คำเชื่อม/Adverb" },
  { id: "phrasal", label: "Phrasal Verbs & Collocations" },
  { id: "confuse", label: "คำที่สะกด/ความหมายคล้ายกัน" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

const RAW: Record<CategoryId, Row[]> = {
  office: [...office, ...office2],
  hr: [...hr, ...hr2],
  meetings: [...meetings, ...meetings2],
  finance: [...finance, ...finance2],
  marketing: [...marketing, ...marketing2],
  retail,
  logistics: [...logistics, ...logistics2],
  travel: [...travel, ...travel2],
  dining: [...dining, ...dining2],
  housing: [...housing, ...housing2],
  health: [...health, ...health2],
  tech: [...tech, ...tech2],
  legal,
  media,
  green,
  edu,
  verbs,
  nouns,
  adjectives: [...adjectives, ...adjectives2],
  part5: [...part5, ...part5b],
  phrasal: [...phrasal, ...phrasal2],
  confuse,
};

/** A word appears once, in the first category that lists it (original lists win). */
const seen = new Set<string>();
export const VOCAB: Word[] = CATEGORIES.flatMap(({ id }) =>
  RAW[id].flatMap(([word, pos, th, ex]) => {
    const key = word.toLowerCase();
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ word, pos, th, ex, cat: id }];
  }),
);
