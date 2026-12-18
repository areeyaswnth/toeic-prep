function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === "en-US" && /Samantha|Google US|Aria|Jenny|Ava/i.test(v.name)) ??
    voices.find((v) => v.lang === "en-US") ??
    voices.find((v) => v.lang.startsWith("en"))
  );
}

export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** Speak one or more lines in order (cancels anything already playing). */
export function speak(lines: string | string[], rate = 0.92): void {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const voice = pickVoice();
  for (const text of Array.isArray(lines) ? lines : [lines]) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    if (voice) u.voice = voice;
    synth.speak(u);
  }
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}

const FEMALE = /Samantha|Ava|Allison|Susan|Zira|Aria|Jenny|Karen|Moira|Tessa|Victoria|Female/i;
const MALE = /Alex|Daniel|Fred|Tom|Aaron|Guy|David|Mark|Rishi|Arthur|Male/i;

/** Speak a Part 3/4 script, using a male/female voice per line where the browser has them. */
export function speakScript(lines: { s: "M" | "W"; t: string }[], rate = 0.95): void {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const en = synth.getVoices().filter((v) => v.lang.startsWith("en"));
  const woman = en.find((v) => FEMALE.test(v.name)) ?? en[0];
  const man = en.find((v) => MALE.test(v.name) && v !== woman) ?? en.find((v) => v !== woman) ?? woman;
  for (const line of lines) {
    const u = new SpeechSynthesisUtterance(line.t);
    u.lang = "en-US";
    u.rate = rate;
    const voice = line.s === "M" ? man : woman;
    if (voice) u.voice = voice;
    // Same voice for both speakers? Separate them by pitch instead.
    if (man === woman) u.pitch = line.s === "M" ? 0.7 : 1.3;
    synth.speak(u);
  }
}
