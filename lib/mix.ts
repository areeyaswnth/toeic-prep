/** Deterministic PRNG seeded by an id, so shuffled choices stay the same across builds. */
function seeded(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** Choices that read as an ordered list (times, amounts, [1]–[4]) keep their order. */
const isOrdered = (c: string[]) => c.every((x) => /^(\[|\$|\d|Every |Five|Fifteen|Twenty)/.test(x));

/** Shuffle choices so the answer isn't always in the same position. */
export function mix(id: string, choices: string[], answer: number): { choices: string[]; answer: number } {
  if (isOrdered(choices)) return { choices, answer };
  const rand = seeded(id);
  const order = choices.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { choices: order.map((i) => choices[i]), answer: order.indexOf(answer) };
}
