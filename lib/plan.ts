export interface PlanWeek {
  week: number;
  title: string;
  goal: string;
  days: string[][]; // 7 days × tasks
}

export const PLAN: PlanWeek[] = [
  {
    week: 1,
    title: "วัดระดับ & ปูพื้นฐาน",
    goal: "รู้จุดอ่อนตัวเอง เข้าใจโครงสร้างข้อสอบ เริ่ม Part 1 และชนิดของคำ",
    days: [
      [
        "อ่านหน้า 'เทคนิค' ส่วนภาพรวมข้อสอบให้จบ",
        "ทำข้อสอบเต็ม 1 ชุด (Diagnostic) จับเวลาจริง 2 ชั่วโมง",
        "บันทึกคะแนนในหน้า 'คะแนน'",
      ],
      [
        "ตรวจข้อผิด แยกว่าผิด Part ไหนมากที่สุด จดลงสมุด",
        "คำศัพท์หมวด Office & Admin (Flashcards)",
        "อ่านเทคนิค Part 1",
      ],
      [
        "Part 1: ฝึก 15–20 ข้อ และจดคำกริยาที่ใช้บรรยายภาพ",
        "Grammar: ชนิดของคำ (noun / verb / adj / adv) และ suffix ที่พบบ่อย",
        "ฝึก Part 5 สุ่ม 10 ข้อ",
      ],
      [
        "Part 5: เน้นข้อเลือกรูปคำ (word form) + อ่านคำอธิบายทุกข้อ",
        "Part 1: แยกให้ออก 'is being + V3' กับ 'has been + V3'",
        "ทบทวน Flashcards 15 นาที",
      ],
      [
        "คำศัพท์หมวด Personnel & HR (Flashcards)",
        "Part 1: ฝึกอีก 20 ข้อ",
        "Listening: ฟังข่าว/พอดแคสต์ภาษาอังกฤษ 15 นาที",
      ],
      ["Mini test: Part 1 + Part 5 จับเวลา", "ทบทวนข้อที่ผิด (หน้า 'ฝึกทำข้อสอบ' แท็บ 'ข้อที่ผิด')"],
      ["ทบทวนศัพท์ของสัปดาห์ (เฉพาะคำที่ยังไม่จำ)", "พักผ่อน: ดูซีรีส์/YouTube แบบซับอังกฤษ 30 นาที"],
    ],
  },
  {
    week: 2,
    title: "Part 2 & Tenses",
    goal: "จับคำถาม WH- ได้ตั้งแต่วินาทีแรก และใช้ tense ได้ถูก",
    days: [
      [
        "อ่านเทคนิค Part 2 (กับดักคำซ้ำ / เสียงคล้าย)",
        "ฝึก Part 2 ในเว็บ 10 ข้อ (ฟังอย่างเดียว ไม่ดู transcript)",
        "คำศัพท์หมวด Personnel & HR ต่อ",
      ],
      [
        "Grammar: Present Simple / Continuous / Perfect",
        "ฝึก Part 5 สุ่ม 10 ข้อ",
        "Part 2: ฝึก 15 ข้อจากหนังสือหรือแหล่งอื่น",
      ],
      [
        "Grammar: Past Perfect, Future และประโยค If (Conditionals)",
        "Part 2: ฝึกคำถาม Yes/No และ Tag question",
        "ทบทวน Flashcards 15 นาที",
      ],
      [
        "คำศัพท์หมวด Finance & Purchasing",
        "Part 2: ทำ 25 ข้อ (เท่าข้อสอบจริง) ต่อเนื่อง",
        "จดคำตอบแบบอ้อม เช่น 'I'll check.' / 'Ask Mr. Kim.'",
      ],
      ["Grammar: Active vs Passive voice", "ฝึก Part 5 สุ่ม 10 ข้อ", "Shadowing: พูดตามเสียง 10 นาที"],
      ["Mini test: Part 1–2 + Part 5", "ทบทวนข้อที่ผิด และเขียนเหตุผลว่าทำไมผิด"],
      ["ทบทวนศัพท์ของสัปดาห์", "พัก / ฟังพอดแคสต์ภาษาอังกฤษสบาย ๆ"],
    ],
  },
  {
    week: 3,
    title: "Part 3 & คำบุพบท/คำเชื่อม",
    goal: "อ่านคำถามล่วงหน้าก่อนฟัง และแยก preposition กับ conjunction ได้",
    days: [
      [
        "อ่านเทคนิค Part 3 (อ่านคำถามล่วงหน้า)",
        "Part 3: ฝึกในเว็บ 3 ชุด (9 ข้อ) ฟังก่อนแล้วค่อยดู transcript",
        "คำศัพท์หมวด Finance & Purchasing ต่อ",
      ],
      [
        "Grammar: Preposition เวลา/สถานที่ (in/on/at, by/until, within/during)",
        "ฝึก Part 5 สุ่ม 10 ข้อ",
        "Part 3: ฝึกในเว็บอีก 5 ชุดที่เหลือ",
      ],
      [
        "Grammar: Conjunction vs Preposition (although/despite, because/due to)",
        "Part 3: ฝึกข้อที่มีกราฟิก (ตาราง/แผนผัง)",
        "ทบทวน Flashcards 15 นาที",
      ],
      ["คำศัพท์หมวด Marketing & Sales", "Part 3: 5 บทสนทนาจับเวลา", "ฝึก Part 5 สุ่ม 10 ข้อ"],
      [
        "Part 3: ฝึกข้อ 'What does the man mean when he says...?'",
        "ฝึก Part 6 ในเว็บ 1 ชุด",
        "Listening 15 นาที",
      ],
      ["Mini test: Part 3 (13 บทสนทนา) + Part 5 (30 ข้อ)", "ทบทวนข้อที่ผิด"],
      ["ทบทวนศัพท์ของสัปดาห์", "พักผ่อน"],
    ],
  },
  {
    week: 4,
    title: "Part 4 & Mock Test กลางทาง",
    goal: "ฟังประกาศ/สุนทรพจน์ให้จับใจความได้ และวัดผลครึ่งทาง",
    days: [
      ["อ่านเทคนิค Part 4", "Part 4: ฝึกในเว็บ 3 ชุด (9 ข้อ)", "คำศัพท์หมวด Marketing & Sales ต่อ"],
      [
        "Grammar: Pronoun และ Relative clause (who / which / whose / that)",
        "ฝึก Part 5 สุ่ม 10 ข้อ",
        "Part 4: ฝึกในเว็บอีก 3 ชุด (ประกาศ/ข้อความฝากเสียง)",
      ],
      [
        "Part 4: ฝึกโฆษณา/รายงานข่าว 3 talks",
        "Grammar: Subject-verb agreement (each / every / neither...nor)",
        "ทบทวน Flashcards 15 นาที",
      ],
      ["คำศัพท์หมวด Travel & Events", "Part 4: 5 talks จับเวลา", "Shadowing 10 นาที"],
      ["ทบทวนข้อผิดทั้งหมดของ 3 สัปดาห์ที่ผ่านมา", "นอนให้พอ เตรียมทำ Mock พรุ่งนี้"],
      ["Mock Test เต็มชุด #2 จับเวลา 2 ชั่วโมง", "บันทึกคะแนนในหน้า 'คะแนน'"],
      ["วิเคราะห์ Mock #2: Part ไหนดีขึ้น/แย่ลง แล้วปรับแผนครึ่งหลัง", "ทบทวนศัพท์ของสัปดาห์"],
    ],
  },
  {
    week: 5,
    title: "Part 5–6 เจาะลึก",
    goal: "Part 5 ให้เฉลี่ยไม่เกิน 20 วินาทีต่อข้อ",
    days: [
      [
        "Grammar: Comparative & Superlative (much/far + -er)",
        "ฝึก Part 5 สุ่ม 10 ข้อ (ดูเวลาเฉลี่ยต่อข้อ)",
        "คำศัพท์หมวด Travel & Events ต่อ",
      ],
      [
        "Grammar: Gerund vs Infinitive (consider + V-ing, plan + to V)",
        "ฝึก Part 5 สุ่ม 10 ข้อ",
        "ฝึก Part 6 ในเว็บ 1 ชุด",
      ],
      [
        "Grammar: Participle (-ing / -ed adjective) และ Subjunctive",
        "อ่านเทคนิค Part 6 (ข้อเติมประโยค)",
        "ทบทวน Flashcards 15 นาที",
      ],
      [
        "คำศัพท์หมวด Manufacturing & Logistics",
        "Part 6: 4 passages จับเวลา 8 นาที",
        "Part 5: 30 ข้อภายใน 10 นาที",
      ],
      [
        "คำศัพท์หมวด Part 5 Favorites (adverb / คำเชื่อม)",
        "Part 5: ทำข้อที่เคยผิดซ้ำจนถูก",
        "ทบทวน Listening Part 2–3 อีก 20 นาที",
      ],
      ["Mini test: Part 5 + 6 (46 ข้อ) ภายใน 18 นาที", "ทบทวนข้อที่ผิด"],
      ["ทบทวนศัพท์ของสัปดาห์", "พักผ่อน"],
    ],
  },
  {
    week: 6,
    title: "Part 7: Single passages",
    goal: "Skimming/Scanning และอ่านคำถามก่อนอ่านเนื้อเรื่อง",
    days: [
      ["อ่านเทคนิค Part 7", "ฝึก Part 7 ในเว็บ 1 ชุด", "คำศัพท์หมวด Meetings & Communication"],
      [
        "Part 7: อีเมล/จดหมาย 4 passages",
        "ฝึกข้อ NOT true และข้อที่ต้องอนุมาน (inference)",
        "ฝึก Part 5 สุ่ม 10 ข้อ",
      ],
      [
        "Part 7: แชท/ข้อความ และข้อ 'What does X mean when...'",
        "Part 7: ข้อแทรกประโยคตำแหน่ง [1]–[4]",
        "ทบทวน Flashcards 15 นาที",
      ],
      ["Part 7: บทความ/ประกาศ 4 passages จับเวลา", "ทบทวน Listening Part 3–4 อีก 20 นาที"],
      ["Part 7: single passages ทั้งหมด (ข้อ 147–175) ภายใน 25 นาที", "Shadowing 10 นาที"],
      ["Mini test: Reading เต็มชุด 75 นาที", "ทบทวนข้อที่ผิด"],
      ["ทบทวนศัพท์ทั้งหมด (เฉพาะคำที่ยังไม่จำ)", "พักผ่อน"],
    ],
  },
  {
    week: 7,
    title: "Part 7: Multiple passages + Mock",
    goal: "บริหารเวลา Reading ให้ทันทุกข้อ",
    days: [
      [
        "Part 7: double passages 2 ชุด (หาข้อมูลที่โยงกันระหว่าง 2 บทความ)",
        "ฝึก Part 5 สุ่ม 10 ข้อ",
        "ทบทวน Flashcards 15 นาที",
      ],
      ["Part 7: triple passages 2 ชุด", "Listening: ข้อกราฟิกของ Part 3–4 อีก 10 ข้อ"],
      [
        "วางแผนเวลา: Part 5 ไม่เกิน 10 นาที, Part 6 ไม่เกิน 8 นาที, Part 7 อย่างน้อย 55 นาที",
        "Reading เต็มชุดจับเวลาตามแผน",
      ],
      ["Listening เต็มชุด 45 นาที", "ทบทวนข้อผิดของ Listening"],
      ["ทบทวนข้อผิดทั้งหมด", "พักให้พอ"],
      ["Mock Test เต็มชุด #3 จับเวลา 2 ชั่วโมง", "บันทึกคะแนน"],
      ["วิเคราะห์ Mock #3 แล้วเลือก 2 จุดอ่อนที่จะแก้ในสัปดาห์สุดท้าย", "ทบทวนศัพท์"],
    ],
  },
  {
    week: 8,
    title: "สัปดาห์สุดท้าย",
    goal: "อุดจุดอ่อน ซ้อมให้เหมือนวันจริง และดูแลร่างกาย",
    days: [
      ["เจาะจุดอ่อน #1 (จาก Mock #3) 60 นาที", "ฝึก Part 5 สุ่ม 10 ข้อ", "ทบทวน Flashcards 15 นาที"],
      ["เจาะจุดอ่อน #2 60 นาที", "ฝึก Part 2 ในเว็บ 10 ข้อ"],
      ["Mock Test เต็มชุด #4 (ทำในช่วงเวลาเดียวกับเวลาสอบจริง)", "บันทึกคะแนน"],
      ["ทบทวนข้อผิดของ Mock #4", "ทบทวนศัพท์ทั้งหมด"],
      ["อ่านเทคนิคทุก Part อีกรอบ รวมถึงหัวข้อ 'วันสอบ'", "ฝึกเบา ๆ: Part 5 10 ข้อ + Part 2 10 ข้อ"],
      ["เตรียมบัตรประชาชน/เอกสาร เช็คสถานที่สอบและการเดินทาง", "พักผ่อน นอนเร็ว"],
      ["วันสอบ 🎯 กินข้าวเช้า ไปถึงสนามสอบก่อนเวลา 30 นาที", "ทำให้เต็มที่!"],
    ],
  },
];

export interface PlanTask {
  id: string;
  text: string;
}

export function taskId(week: number, day: number, i: number): string {
  return `w${week}-d${day}-${i}`;
}

/** Lesson tasks, keyed "week-dayIndex". Appended after each day's own tasks so existing ids stay stable. */
const LESSON_TASKS: Record<string, string> = {
  "1-1": "📘 บทเรียน Part 1: บรรยายภาพ + ทำแบบฝึกหัด 12 ข้อ",
  "1-2": "📘 บทเรียน Word Form (ชนิดของคำ) + ทำแบบฝึกหัดท้ายบท",
  "2-0": "📘 บทเรียน Part 2: ถาม-ตอบ + ทำแบบฝึกหัดท้ายบท",
  "2-1": "📘 บทเรียน Tense + ทำแบบฝึกหัดท้ายบท",
  "2-2": "📘 บทเรียน If-clause + ทำแบบฝึกหัดท้ายบท",
  "2-4": "📘 บทเรียน Passive Voice + ทำแบบฝึกหัดท้ายบท",
  "3-0": "📘 บทเรียน Part 3–4: บทสนทนาและ Talks",
  "3-1": "📘 บทเรียน Preposition + ทำแบบฝึกหัดท้ายบท",
  "3-2": "📘 บทเรียน Conjunction & Transition + ทำแบบฝึกหัดท้ายบท",
  "4-1": "📘 บทเรียน Pronoun และ Relative Clause + ทำแบบฝึกหัดท้ายบท",
  "4-2": "📘 บทเรียน Subject–Verb Agreement + ทำแบบฝึกหัดท้ายบท",
  "5-0": "📘 บทเรียน Comparative & Superlative + ทำแบบฝึกหัดท้ายบท",
  "5-1": "📘 บทเรียน Gerund/Infinitive + ทำแบบฝึกหัดท้ายบท",
  "5-2": "📘 บทเรียน Participle และ Part 6 Strategy",
  "5-3": "📘 บทเรียน Collocation + ทำแบบฝึกหัดท้ายบท",
  "6-0": "📘 บทเรียน Part 7: อ่านจับใจความ",
  "7-0": "📘 บทเรียน Part 7: Double และ Triple Passages",
};

export function tasksFor(week: PlanWeek, dayIdx: number): PlanTask[] {
  const lesson = LESSON_TASKS[`${week.week}-${dayIdx}`];
  const texts = lesson ? [...week.days[dayIdx], lesson] : week.days[dayIdx];
  return texts.map((text, i) => ({ id: taskId(week.week, dayIdx + 1, i), text }));
}

/** dayIndex: 0-based offset from start date */
export function getDay(dayIndex: number) {
  if (dayIndex < 0 || dayIndex >= PLAN.length * 7) return null;
  const week = PLAN[Math.floor(dayIndex / 7)];
  const dayIdx = dayIndex % 7;
  return { week, dayNum: dayIdx + 1, tasks: tasksFor(week, dayIdx) };
}

export const ALL_TASK_IDS: string[] = PLAN.flatMap((w) => w.days.flatMap((_, d) => tasksFor(w, d).map((t) => t.id)));
