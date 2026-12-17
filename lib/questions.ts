import { P2_EXTRA } from "./question-data/part2";
import { P5_EXTRA } from "./question-data/part5";
import { PART3_RAW, PART4_RAW } from "./question-data/listening";
import { P6_EXTRA, P7_EXTRA } from "./question-data/reading";
import type { RawSet, ScriptLine } from "./question-data/types";
import { mix } from "./mix";
import { LESSON_QUESTIONS } from "./lessons";

export type { ScriptLine };

export interface Question {
  id: string;
  part: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /** Part 1: text description standing in for the photo */
  scene?: string;
  /** Part 2: the line that is spoken. Part 5–7: the printed question. */
  prompt: string;
  choices: string[];
  answer: number;
  explain: string;
  tag?: string;
}

export interface PassageSet {
  id: string;
  part: 3 | 4 | 6 | 7;
  title: string;
  /** Reading text, or the transcript for Parts 3–4 */
  passage: string;
  /** Parts 3–4: lines spoken by a man (M) or woman (W) */
  script?: ScriptLine[];
  questions: Question[];
}

type Q5 = [prompt: string, choices: string[], answer: number, tag: string, explain: string];

const P5_RAW: Q5[] = [
  ["Ms. Tanaka has been ------- for the marketing director position.", ["consider", "considered", "considering", "consideration"], 1, "Passive", "has been + V3 = Passive (ถูกพิจารณา) เพราะ Ms. Tanaka เป็นผู้ถูกกระทำ"],
  ["All employees must submit their expense reports ------- Friday.", ["by", "until", "since", "within"], 0, "Preposition", "by = ภายใน (เส้นตาย) ส่วน until ใช้กับการกระทำที่ต่อเนื่องไปจนถึงเวลานั้น เช่น work until 6"],
  ["The new software is ------- easier to use than the previous version.", ["very", "much", "more", "most"], 1, "Comparative", "ขยายขั้นกว่า (easier) ใช้ much / far / even / a lot ห้ามใช้ very"],
  ["------- the heavy rain, the outdoor concert went ahead as planned.", ["Although", "Despite", "Because", "However"], 1, "Conjunction vs Prep", "หลังช่องว่างเป็นคำนาม (the heavy rain) จึงใช้ Despite (preposition) ส่วน Although ต้องตามด้วยประโยค"],
  ["The manager requested that the report ------- before the meeting.", ["is finished", "be finished", "was finished", "finishing"], 1, "Subjunctive", "request/suggest/require that + S + V1 (ไม่ผัน) → be finished"],
  ["Our customer service team responds to all inquiries -------.", ["prompt", "promptly", "promptness", "prompted"], 1, "Word form", "ขยายกริยา responds ต้องใช้ adverb → promptly"],
  ["The company's profits increased ------- last quarter.", ["significant", "significance", "significantly", "signify"], 2, "Word form", "increased เป็นกริยาไม่ต้องการกรรม ต้องขยายด้วย adverb → significantly"],
  ["Please contact Mr. Lee, ------- is in charge of the budget.", ["which", "who", "whom", "whose"], 1, "Relative clause", "แทนคน (Mr. Lee) และทำหน้าที่ประธานของ is → who"],
  ["The conference will be held at the Grand Hotel, ------- is located downtown.", ["who", "where", "which", "what"], 2, "Relative clause", "แทนสิ่งของ (the Grand Hotel) และเป็นประธานของ is → which (where ต้องตามด้วยประโยคสมบูรณ์)"],
  ["Neither the manager ------- her assistant was available to answer questions.", ["or", "and", "nor", "but"], 2, "Paired conjunction", "neither ... nor / either ... or / both ... and เป็นคู่ตายตัว"],
  ["Applicants should have at least three years of ------- in sales.", ["experience", "experienced", "experiencing", "experiences"], 0, "Word form", "หลัง of ต้องเป็นคำนาม experience (ประสบการณ์) เป็นคำนามนับไม่ได้"],
  ["If the shipment ------- late, we will contact the customer immediately.", ["arrive", "arrives", "will arrive", "arrived"], 1, "Conditional", "If ประเภทที่ 1: If + Present Simple, will + V1 → arrives (ประธานเอกพจน์)"],
  ["Mr. Garcia ------- at the company since 2015.", ["works", "worked", "has worked", "is working"], 2, "Tense", "since + จุดเวลา → Present Perfect (has worked)"],
  ["The seminar was so ------- that many attendees asked for a second session.", ["inform", "information", "informative", "informatively"], 2, "Word form", "หลัง was so ต้องเป็น adjective → informative (ให้ความรู้)"],
  ["Employees are encouraged ------- the training session on Friday.", ["attend", "attending", "to attend", "attended"], 2, "Gerund/Infinitive", "be encouraged to + V1 (encourage someone to do)"],
  ["The director is considering ------- a new branch in Chiang Mai.", ["open", "to open", "opening", "opened"], 2, "Gerund/Infinitive", "consider + V-ing (เช่นเดียวกับ avoid, suggest, finish, recommend)"],
  ["Ms. Patel prefers to review all contracts -------.", ["she", "her", "hers", "herself"], 3, "Pronoun", "ท้ายประโยคเพื่อเน้นว่า 'ด้วยตัวเอง' ใช้ reflexive pronoun → herself"],
  ["Thanks to careful planning, the team finished the project ahead of -------.", ["schedule", "scheduled", "scheduling", "schedules"], 0, "Collocation", "ahead of schedule = เสร็จก่อนกำหนด (สำนวนตายตัว)"],
  ["------- you need further assistance, please call our help desk.", ["Should", "Would", "Could", "Had"], 0, "Inversion", "Should you need... = If you should need... (inversion ของ If ประเภทที่ 1 พบบ่อยในอีเมลธุรกิจ)"],
  ["The store will be closed next week ------- renovations.", ["because", "due to", "although", "so that"], 1, "Conjunction vs Prep", "หลังช่องว่างเป็นคำนาม (renovations) → due to; because ต้องตามด้วยประโยค"],
  ["Sales of the new model have been ------- higher than expected.", ["consider", "considerable", "considerably", "consideration"], 2, "Word form", "ขยาย adjective (higher) ต้องใช้ adverb → considerably"],
  ["The meeting room is available ------- 2 P.M. and 4 P.M.", ["from", "between", "during", "among"], 1, "Preposition", "between A and B (from A to B) ใช้คู่กันเสมอ"],
  ["Each of the applicants ------- a 30-minute interview with the panel.", ["have", "are having", "has", "were having"], 2, "Agreement", "Each of + พหูพจน์ → กริยาเอกพจน์ → has"],
  ["The client ------- order was delayed has requested a full refund.", ["who", "whom", "whose", "which"], 2, "Relative clause", "ช่องว่างตามด้วยคำนาม (order) แสดงความเป็นเจ้าของ → whose"],
  ["The new dress code policy will take ------- on January 1.", ["effect", "affect", "effective", "effectively"], 0, "Collocation", "take effect = มีผลบังคับใช้ (effect เป็นคำนาม, affect เป็นกริยา)"],
  ["Mr. Wong was ------- to hear that his team had won the award.", ["delight", "delighted", "delighting", "delightful"], 1, "Participle", "ความรู้สึกของคนใช้ -ed (delighted = ดีใจ) ส่วน -ing/-ful ใช้กับสิ่งที่ทำให้รู้สึก"],
  ["The quarterly report must be ------- reviewed before it is published.", ["care", "careful", "carefully", "carefulness"], 2, "Word form", "ระหว่าง be กับ V3 (reviewed) ต้องเป็น adverb → carefully"],
  ["By the time the CEO arrived, the presentation -------.", ["already started", "has already started", "had already started", "will start"], 2, "Tense", "เหตุการณ์ที่เกิดก่อนอีกเหตุการณ์ในอดีต (arrived) → Past Perfect (had + V3)"],
  ["The hotel offers ------- breakfast and Wi-Fi to all guests.", ["complimentary", "complementary", "compliment", "complimenting"], 0, "Vocabulary", "complimentary = ฟรี ส่วน complementary = เติมเต็มกัน (สะกดคล้าย ระวัง!)"],
  ["Our online sales have increased ------- 15 percent this year.", ["by", "at", "on", "for"], 0, "Preposition", "increase/decrease by + จำนวน = เพิ่ม/ลดลงเท่าไร"],
  ["The factory has been operating at full ------- since March.", ["capable", "capacity", "capably", "capability"], 1, "Vocabulary", "at full capacity = เต็มกำลังการผลิต"],
  ["Ms. Rossi is responsible ------- training all new staff members.", ["to", "of", "for", "with"], 2, "Preposition", "be responsible for + V-ing/noun = รับผิดชอบ"],
  ["------- the project is completed, the team will hold a celebration.", ["Once", "During", "Despite", "Unless"], 0, "Conjunction", "Once = ทันทีที่/เมื่อ ตามด้วยประโยค ความหมายเข้ากับบริบท (During/Despite ต้องตามด้วยนาม)"],
  ["The CEO's speech was the ------- of the annual conference.", ["high", "highlight", "highly", "higher"], 1, "Word form", "หลัง the และก่อน of ต้องเป็นคำนาม → highlight (ช่วงที่โดดเด่นที่สุด)"],
  ["Customers may return unused items ------- 30 days of purchase.", ["within", "during", "by", "until"], 0, "Preposition", "within + ระยะเวลา = ภายในช่วงเวลานั้น"],
  ["Please install the security update as soon as -------.", ["possible", "possibly", "possibility", "possibilities"], 0, "Collocation", "as soon as possible (ASAP) สำนวนตายตัว"],
  ["Ms. Chen and Mr. Park presented ------- findings at the board meeting.", ["they", "them", "their", "theirs"], 2, "Pronoun", "หน้าคำนาม (findings) ต้องใช้ possessive adjective → their"],
  ["The new branch manager will be selected from ------- the current employees.", ["between", "among", "along", "across"], 1, "Preposition", "among = ในกลุ่ม (มากกว่า 2) ส่วน between ใช้กับ 2 สิ่ง"],
  ["Visitors are asked to sign in at the front desk ------- entering the building.", ["before", "prior", "ago", "previous"], 0, "Preposition", "before + V-ing ได้เลย ส่วน prior ต้องใช้ prior to"],
  ["The marketing team is working ------- to meet the product launch deadline.", ["diligent", "diligence", "diligently", "more diligent"], 2, "Word form", "ขยายกริยา working → adverb diligently (อย่างขยันขันแข็ง)"],
];

export const PART5: Question[] = [
  ...P5_RAW.map(([prompt, choices, answer, tag, explain], i) => ({ id: `p5-${i + 1}`, prompt, choices, answer, tag, explain })),
  ...P5_EXTRA.map(([prompt, choices, answer, tag, explain], i) => {
    const id = `p5-${P5_RAW.length + i + 1}`;
    return { id, prompt, tag, explain, ...mix(id, choices, answer) };
  }),
  ...LESSON_QUESTIONS.filter((q) => q.part === 5),
].map((q) => ({ ...q, part: 5 as const }));

type Q2 = [prompt: string, choices: [string, string, string], answer: number, explain: string];

const P2_RAW: Q2[] = [
  ["Where is the staff meeting being held?", ["In conference room B.", "At three o'clock.", "Yes, I'll be there."], 0, "ถาม Where → ตอบสถานที่ / ข้อ C ตอบ Yes กับคำถาม WH- ไม่ได้"],
  ["When will the new printer be delivered?", ["On the second floor.", "Sometime next Tuesday.", "It prints in color."], 1, "ถาม When → ตอบเวลา / ข้อ C ใช้คำคล้าย (printer–prints) เป็นกับดัก"],
  ["Who's in charge of the quarterly sales report?", ["About fifty pages.", "In the sales department.", "Ms. Lopez is handling it."], 2, "ถาม Who → ตอบชื่อคน/ตำแหน่ง / ข้อ B ซ้ำคำว่า sales เป็นกับดัก"],
  ["Why was the flight to Seoul delayed?", ["Gate twelve.", "Because of the bad weather.", "Yes, a window seat."], 1, "ถาม Why → ตอบเหตุผล (Because / To ...)"],
  ["Would you like me to send you the file?", ["Yes, that would be helpful.", "It's in the file cabinet.", "I sent it yesterday."], 0, "ข้อเสนอความช่วยเหลือ → ตอบรับ/ปฏิเสธ / ข้อ B ซ้ำคำว่า file"],
  ["How long does it take to get to the airport?", ["It's a long flight.", "About forty minutes by taxi.", "At the airport."], 1, "How long → ระยะเวลา"],
  ["Haven't you finished the budget proposal yet?", ["The budget is limited.", "Yes, I proposed it.", "Not yet, I still need the final figures."], 2, "คำถามปฏิเสธ ให้ตอบเหมือนคำถามปกติ / ข้อ A, B เป็นคำซ้ำ-คำคล้าย"],
  ["Should we take a break now or keep working?", ["Let's finish this section first.", "It broke last week.", "Yes, we should."], 0, "คำถามแบบเลือก (A or B) → ห้ามตอบ Yes/No / ข้อ B ใช้เสียงคล้าย (break–broke)"],
  ["Could you help me move these boxes?", ["They're made of cardboard.", "Sure, where should they go?", "We moved last year."], 1, "คำขอร้อง → ตอบรับ/ปฏิเสธ"],
  ["Which hotel are you staying at?", ["For three nights.", "Yes, I'm staying.", "The one near the convention center."], 2, "Which → เลือกสิ่งใดสิ่งหนึ่ง มักตอบด้วย 'The one...'"],
  ["The client meeting has been moved to Thursday, hasn't it?", ["Yes, the client called this morning.", "I'll move the table.", "On Thursdays."], 0, "Tag question → ยืนยัน/ปฏิเสธข้อมูล / ข้อ B ซ้ำคำ move"],
  ["What time does the store open on weekends?", ["It's open to the public.", "At ten A.M.", "Last weekend."], 1, "What time → บอกเวลา"],
  ["Why don't we order lunch for the team?", ["Good idea, I'll find a menu.", "Because I'm not hungry.", "On the order form."], 0, "Why don't we...? = คำแนะนำ (ไม่ใช่ถามเหตุผล) → ห้ามตอบ Because"],
  ["Has Mr. Davis reviewed the contract yet?", ["A two-year contract.", "He's reading it now.", "Yes, he has a view."], 1, "คำตอบอ้อมที่ถูกบ่อยใน Part 2 คือการบอกสถานะ ไม่จำเป็นต้องมี Yes/No"],
  ["I can't find my access card anywhere.", ["Did you check your desk drawer?", "The card is blue.", "Access is limited."], 0, "ประโยคบอกเล่า → ตอบด้วยคำถามกลับหรือข้อเสนอแนะ"],
  ["Who should I give these documents to?", ["About twenty pages.", "Yes, please give them.", "Leave them with the receptionist."], 2, "Who → คน/ตำแหน่ง หรือคำตอบที่บอกให้ทำอะไรกับใคร"],
];

export const PART2: Question[] = [
  ...P2_RAW.map(([prompt, choices, answer, explain], i) => ({ id: `p2-${i + 1}`, prompt, choices: [...choices], answer, explain })),
  ...P2_EXTRA.map(([prompt, choices, explain], i) => {
    const id = `p2-${P2_RAW.length + i + 1}`;
    return { id, prompt, explain, ...mix(id, [...choices], 0) };
  }),
  ...LESSON_QUESTIONS.filter((q) => q.part === 2),
].map((q) => ({ ...q, part: 2 as const }));

export const PART1: Question[] = LESSON_QUESTIONS.filter((q) => q.part === 1).map((q) => ({ ...q, part: 1 as const }));

function fromRaw(raw: RawSet, part: PassageSet["part"]): PassageSet {
  const passage =
    raw.passage ?? (raw.script ?? []).map((l) => `${l.s === "M" ? "Man" : "Woman"}: ${l.t}`).join("\n\n");
  return {
    id: raw.id,
    part,
    title: raw.title,
    passage,
    script: raw.script,
    questions: raw.questions.map(([prompt, choices, answer, explain], i) => {
      const id = `${raw.id}-q${i + 1}`;
      return { id, part, prompt, explain, ...mix(id, choices, answer) };
    }),
  };
}

export const PART3: PassageSet[] = PART3_RAW.map((r) => fromRaw(r, 3));
export const PART4: PassageSet[] = PART4_RAW.map((r) => fromRaw(r, 4));

function setQ(
  setId: string,
  part: 6 | 7,
  items: [prompt: string, choices: string[], answer: number, explain: string][],
): Question[] {
  return items.map(([prompt, choices, answer, explain], i) => ({
    id: `${setId}-q${i + 1}`,
    part,
    prompt,
    choices,
    answer,
    explain,
  }));
}

const PART6_BASE: PassageSet[] = [
  {
    id: "p6-1",
    part: 6,
    title: "E-mail: Office Renovation",
    passage: `To: All Staff
From: Facilities Department
Subject: Office Renovation

Please be advised that the third-floor offices will be ___(1)___ from March 3 to March 14. During this time, employees who work on the third floor will temporarily move to the conference rooms on the fifth floor. ___(2)___

We ask that you pack your personal belongings ___(3)___ Friday, February 28. Boxes will be provided by the facilities team. We apologize for any inconvenience and appreciate your ___(4)___.`,
    questions: setQ("p6-1", 6, [
      ["(1)", ["renovate", "renovated", "renovating", "renovation"], 1, "will be + V3 = Passive (สำนักงานถูกปรับปรุง)"],
      [
        "(2)",
        [
          "The new desks were delivered last month.",
          "Internet and phone access will be available there.",
          "The cafeteria menu has also changed.",
          "Please submit your vacation requests early.",
        ],
        1,
        "ประโยคก่อนหน้าพูดถึงการย้ายไปห้องประชุมชั้น 5 ประโยคที่ต่อได้คือข้อมูลเกี่ยวกับสถานที่ชั่วคราวนั้น (there = ชั้น 5)",
      ],
      ["(3)", ["by", "since", "during", "among"], 0, "by + วันที่ = ภายในวันที่ (เส้นตาย)"],
      ["(4)", ["cooperate", "cooperative", "cooperation", "cooperatively"], 2, "หลัง your (possessive) ต้องเป็นคำนาม → cooperation"],
    ]),
  },
  {
    id: "p6-2",
    part: 6,
    title: "Notice: Lakeside Fitness Center",
    passage: `Lakeside Fitness Center is pleased to announce the opening of its second location on Park Avenue. ___(5)___ members can use both locations at no extra cost.

The new center features a 25-meter swimming pool, a yoga studio, and ___(6)___ exercise equipment. To celebrate the opening, we are offering a 20 percent discount on annual memberships ___(7)___ the end of June. ___(8)___`,
    questions: setQ("p6-2", 6, [
      ["(5)", ["Exist", "Existing", "Existed", "Existence"], 1, "ขยายคำนาม members ต้องเป็น adjective → Existing (สมาชิกปัจจุบัน)"],
      ["(6)", ["modernly", "modernize", "modern", "modernity"], 2, "ขยายคำนาม exercise equipment → adjective modern"],
      ["(7)", ["until", "by", "since", "at"], 0, "ข้อเสนอมีผลต่อเนื่องไปจนถึงปลายเดือนมิถุนายน → until"],
      [
        "(8)",
        [
          "Visit our Web site to sign up today.",
          "The pool was closed for repairs last year.",
          "Our first location opened in a shopping mall.",
          "Membership fees are paid by the city.",
        ],
        0,
        "ประโยคปิดท้ายประกาศโปรโมชั่นมักเป็น call to action (เชิญชวนให้สมัคร)",
      ],
    ]),
  },
];

const PART7_BASE: PassageSet[] = [
  {
    id: "p7-1",
    part: 7,
    title: "E-mail: Order #4471",
    passage: `From: Daniel Moore, Brightline Office Supplies
To: Sarah Kim
Date: May 12
Subject: Your order #4471

Dear Ms. Kim,

Thank you for your recent order of 20 ergonomic office chairs. Unfortunately, the model you selected, the ComfortPro 300, is currently out of stock due to high demand. Our supplier expects to restock it by May 28.

We can offer you two options. First, you can wait for the ComfortPro 300, and we will ship it as soon as it arrives at no extra charge. Alternatively, you can choose the ComfortPro 350, an upgraded model, at the same price as your original order. This model is available now and can be delivered within three business days.

Please let me know your choice by replying to this e-mail by May 15.

Sincerely,
Daniel Moore
Customer Service Manager`,
    questions: setQ("p7-1", 7, [
      [
        "Why did Mr. Moore write to Ms. Kim?",
        ["To confirm a delivery date", "To report a problem with an order", "To request a payment", "To advertise a new product"],
        1,
        "ย่อหน้าแรกบอกว่าสินค้าที่สั่ง out of stock = ปัญหาเกี่ยวกับคำสั่งซื้อ (คำถามจุดประสงค์ มักตอบได้จากย่อหน้าแรก)",
      ],
      [
        "What is indicated about the ComfortPro 350?",
        ["It is more expensive than the ComfortPro 300.", "It will be available on May 28.", "It can be delivered quickly.", "It has been discontinued."],
        2,
        "'can be delivered within three business days' = ส่งได้เร็ว (Paraphrase) / ราคาเท่าเดิม ไม่ใช่แพงกว่า",
      ],
      [
        "By when should Ms. Kim respond?",
        ["May 12", "May 15", "May 28", "Within three business days"],
        1,
        "'replying to this e-mail by May 15' / ระวังตัวเลือกที่เป็นวันที่อื่นในเนื้อเรื่อง",
      ],
    ]),
  },
  {
    id: "p7-2",
    part: 7,
    title: "Notice: Riverside City Library",
    passage: `RIVERSIDE CITY LIBRARY — NOTICE

Beginning July 1, the Riverside City Library will extend its weekday hours. The library will open at 8:00 A.M. instead of 9:00 A.M. and will close at 9:00 P.M. Monday through Thursday. Weekend hours will remain unchanged.

In addition, the library will launch a free "Career Corner" program on Wednesday evenings. Library staff will help visitors write résumés and prepare for job interviews. Space is limited to 15 participants per session, so registration is required. Visitors can register at the front desk or on the library's Web site.

The extended hours are made possible by a grant from the Riverside Community Foundation.`,
    questions: setQ("p7-2", 7, [
      [
        "What is the purpose of the notice?",
        ["To announce changes to library services", "To request donations", "To introduce new staff members", "To explain a temporary closure"],
        0,
        "ประกาศพูดถึงเวลาเปิดที่ขยาย + โปรแกรมใหม่ = การเปลี่ยนแปลงบริการ",
      ],
      [
        "What is true about the Career Corner program?",
        ["It costs a small fee.", "It is held on weekends.", "Participants must sign up in advance.", "It is run by the Community Foundation."],
        2,
        "'registration is required' = ต้องลงทะเบียนล่วงหน้า / โปรแกรมฟรี จัดวันพุธ และดำเนินการโดย library staff",
      ],
      [
        "According to the notice, what will NOT change?",
        ["The opening time on weekdays", "The closing time on Mondays", "The weekend hours", "The number of programs offered"],
        2,
        "'Weekend hours will remain unchanged' / ข้อ NOT ให้หาสิ่งที่ไม่เปลี่ยน ตัดตัวเลือกที่เปลี่ยนออก",
      ],
    ]),
  },
];

export const PART6: PassageSet[] = [...PART6_BASE, ...P6_EXTRA.map((r) => fromRaw(r, 6))];
export const PART7: PassageSet[] = [...PART7_BASE, ...P7_EXTRA.map((r) => fromRaw(r, 7))];

export interface Located {
  q: Question;
  set?: PassageSet;
}

export const QUESTION_INDEX: Record<string, Located> = Object.fromEntries([
  ...PART1.map((q) => [q.id, { q }]),
  ...PART2.map((q) => [q.id, { q }]),
  ...PART5.map((q) => [q.id, { q }]),
  ...[...PART3, ...PART4, ...PART6, ...PART7].flatMap((set) => set.questions.map((q) => [q.id, { q, set }])),
]);
