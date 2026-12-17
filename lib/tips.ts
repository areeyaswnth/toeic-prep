export const FORMAT = [
  { section: "Listening", part: "Part 1", name: "Photographs (บรรยายภาพ)", count: 6 },
  { section: "Listening", part: "Part 2", name: "Question–Response (ถาม-ตอบ)", count: 25 },
  { section: "Listening", part: "Part 3", name: "Conversations (บทสนทนา)", count: 39 },
  { section: "Listening", part: "Part 4", name: "Talks (พูดคนเดียว)", count: 30 },
  { section: "Reading", part: "Part 5", name: "Incomplete Sentences (เติมประโยค)", count: 30 },
  { section: "Reading", part: "Part 6", name: "Text Completion (เติมบทความ)", count: 16 },
  { section: "Reading", part: "Part 7", name: "Reading Comprehension (อ่านจับใจความ)", count: 54 },
];

export interface TipSection {
  id: string;
  title: string;
  subtitle: string;
  tips: string[];
}

export const TIPS: TipSection[] = [
  {
    id: "part1",
    title: "Part 1 · Photographs",
    subtitle: "6 ข้อ · ดูภาพแล้วเลือกประโยคที่บรรยายภาพถูกต้องที่สุด",
    tips: [
      "ก่อนเสียงเริ่ม ให้กวาดตาดูภาพ: ใคร/กี่คน ทำอะไร อยู่ที่ไหน มีสิ่งของอะไรเด่น ๆ",
      "ภาพคนเดียว: โฟกัสที่การกระทำ (is holding / is typing / is reaching for)",
      "ภาพไม่มีคน: คำตอบมักเป็น passive เช่น 'Chairs have been stacked' / 'Some boxes are piled up'",
      "ระวัง 'is being + V3' หมายถึงกำลังมีคนทำอยู่ ถ้าในภาพไม่มีคนทำ มักเป็นตัวเลือกผิด",
      "ตัวเลือกที่พูดถึงสิ่งที่ไม่อยู่ในภาพ หรือใช้คำที่เสียงคล้ายสิ่งในภาพ มักเป็นกับดัก",
    ],
  },
  {
    id: "part2",
    title: "Part 2 · Question–Response",
    subtitle: "25 ข้อ · ฟังคำถาม 1 ประโยค แล้วเลือกคำตอบจาก 3 ตัวเลือก (ไม่มีอะไรพิมพ์ในกระดาษ)",
    tips: [
      "คำแรกของคำถามสำคัญที่สุด (Where / When / Who / Why / How) ฟังให้ทันแล้วรอคำตอบที่ตรงประเภท",
      "คำถาม WH- ห้ามตอบ Yes/No ตัดตัวเลือกที่ขึ้นต้นด้วย Yes/No ทิ้งได้ทันที",
      "กับดักยอดนิยม: ตัวเลือกที่ซ้ำคำหรือมีเสียงคล้ายคำในคำถาม (copy–coffee, meeting–meat) มักผิด",
      "คำตอบอ้อมมักถูก: 'I'll check.' / 'Ask Ms. Kim.' / 'It hasn't been decided yet.'",
      "Why don't we/you...? เป็นการชวน/แนะนำ ไม่ใช่ถามเหตุผล อย่าเลือกคำตอบที่ขึ้นด้วย Because",
      "ถ้าพลาดข้อไหน ให้เดาแล้วไปต่อทันที อย่าคิดค้างจนพลาดข้อถัดไป",
    ],
  },
  {
    id: "part3",
    title: "Part 3 · Conversations",
    subtitle: "39 ข้อ (13 บทสนทนา × 3 ข้อ) · บางชุดมีกราฟิกประกอบ",
    tips: [
      "ช่วงที่ผู้บรรยายอ่าน Direction และระหว่างข้อ ให้อ่านคำถาม 3 ข้อของชุดถัดไปล่วงหน้าเสมอ",
      "ขีดเส้นใต้คำสำคัญในคำถาม: who / what problem / what will … do next",
      "ลำดับคำตอบมักเรียงตามลำดับเนื้อเรื่อง: ข้อ 1 อยู่ช่วงต้น ข้อ 3 อยู่ช่วงท้าย",
      "คำตอบที่ถูกมักเป็นการ Paraphrase (พูดความหมายเดียวกันด้วยคำอื่น) ไม่ใช่คำเดิมเป๊ะ",
      "ข้อกราฟิก: ดูตาราง/แผนผังก่อน แล้วฟังข้อมูลอีกคอลัมน์ที่ไม่ได้อยู่ในตัวเลือก",
      "ข้อ 'What does the woman mean when she says...?' ต้องดูบริบทก่อนและหลังประโยคนั้น",
    ],
  },
  {
    id: "part4",
    title: "Part 4 · Talks",
    subtitle: "30 ข้อ (10 talks × 3 ข้อ) · ประกาศ โฆษณา ข้อความฝากเสียง ข่าว สุนทรพจน์",
    tips: [
      "ใช้เทคนิคเดียวกับ Part 3: อ่านคำถามล่วงหน้าเสมอ",
      "ประโยคแรก ๆ มักบอกว่าใครพูด/พูดกับใคร/ที่ไหน (Welcome to... / Attention passengers...)",
      "ข้อ 'What are listeners asked to do?' คำตอบมักอยู่ท้าย talk (Please... / Be sure to...)",
      "จำประเภท talk ที่พบบ่อย: ข้อความโทรศัพท์, ประกาศในสนามบิน/ร้านค้า, แนะนำวิทยากร, ทัวร์, รายงานจราจร/อากาศ",
    ],
  },
  {
    id: "part5",
    title: "Part 5 · Incomplete Sentences",
    subtitle: "30 ข้อ · เติมคำในช่องว่าง เป้าหมายเฉลี่ย 20 วินาที/ข้อ",
    tips: [
      "ดูตัวเลือกก่อน: ถ้าเป็นคำเดียวกันคนละรูป (inform / informative / informatively) = ข้อ word form ดูตำแหน่งช่องว่างอย่างเดียวพอ ไม่ต้องแปลทั้งประโยค",
      "ตำแหน่งช่องว่าง: หลัง a/the/your → นาม, หน้านาม → adj, ขยายกริยา/adj → adv, ระหว่าง be กับ V3 → adv",
      "ข้อ Preposition vs Conjunction: ดูว่าหลังช่องว่างเป็นคำนาม (despite / due to) หรือประโยค (although / because)",
      "ข้อคำศัพท์ล้วน ต้องอาศัยการจำ collocation เช่น take effect, ahead of schedule, at full capacity",
      "ถ้าข้อไหนเกิน 30 วินาที ให้เดาแล้วข้าม เวลาที่ประหยัดได้ไปใช้กับ Part 7",
    ],
  },
  {
    id: "part6",
    title: "Part 6 · Text Completion",
    subtitle: "16 ข้อ (4 บทความ × 4 ข้อ) · มีข้อเติมประโยคทั้งประโยค 1 ข้อต่อบทความ",
    tips: [
      "ต่างจาก Part 5 ตรงที่ต้องดูบริบทก่อน/หลัง โดยเฉพาะข้อ tense และคำเชื่อม (However, Therefore, In addition)",
      "ข้อเติมประโยค: ดูประโยคก่อนและหลังช่องว่าง หาคำเชื่อมโยง เช่น this / these / there / it ที่อ้างถึงสิ่งที่พูดไปแล้ว",
      "ให้เวลา Part 6 ประมาณ 2 นาทีต่อบทความ (รวม 8 นาที)",
    ],
  },
  {
    id: "part7",
    title: "Part 7 · Reading Comprehension",
    subtitle: "54 ข้อ · single passages (29 ข้อ) + double/triple passages (25 ข้อ)",
    tips: [
      "อ่านคำถามก่อน แล้ว scan หาคีย์เวิร์ดในบทความ ไม่จำเป็นต้องอ่านทุกคำ",
      "คำถามจุดประสงค์ (Why was … written? / What is the purpose…?) มักตอบได้จากย่อหน้าแรก",
      "ข้อ NOT true: ใช้วิธีตัดตัวเลือกที่ 'มี' ในบทความออกทีละข้อ",
      "ข้อแทรกประโยค [1]–[4]: ทำหลังสุดของชุด เพราะต้องเข้าใจเนื้อหาทั้งหมดก่อน",
      "double/triple passages: มักมี 1–2 ข้อต่อชุดที่ต้องเอาข้อมูลจาก 2 บทความมารวมกัน (เช่น ราคาในตาราง + จำนวนในอีเมล)",
      "อย่าเลือกคำตอบเพราะมี 'คำเดียวกับในบทความ' คำตอบที่ถูกมักถูก Paraphrase",
      "ถ้าเหลือเวลาน้อย ทำ single passages สั้น ๆ ก่อน และอย่าเว้นข้อว่างเพราะผิดไม่ติดลบ",
    ],
  },
  {
    id: "exam-day",
    title: "วันสอบ",
    subtitle: "เตรียมตัวให้พร้อมทั้งเอกสารและร่างกาย",
    tips: [
      "เตรียมบัตรประชาชนหรือพาสปอร์ตตัวจริง และเอกสารที่ศูนย์สอบกำหนด (เช็คจากอีเมลยืนยันการสอบ)",
      "ไปถึงศูนย์สอบก่อนเวลาอย่างน้อย 30 นาที",
      "ใน Listening ไม่สามารถย้อนกลับไปฟังซ้ำได้ ถ้าไม่แน่ใจ ให้เดาแล้วอ่านคำถามชุดถัดไปทันที",
      "แผนเวลา Reading (75 นาที): Part 5 ≤ 10 นาที → Part 6 ≤ 8 นาที → Part 7 ≥ 55 นาที",
      "ฝนคำตอบให้ครบทุกข้อ เพราะผิดไม่ติดลบ",
      "นอนให้พอคืนก่อนสอบ ไม่ต้องอัดเนื้อหาใหม่ในวันสุดท้าย",
    ],
  },
];

/** TOEIC certificate colour bands (total score). */
export const CERT_BANDS = [
  { min: 860, label: "Gold", range: "860–990", dot: "#c9a227" },
  { min: 730, label: "Blue", range: "730–855", dot: "#2a78d6" },
  { min: 470, label: "Green", range: "470–725", dot: "#008300" },
  { min: 220, label: "Brown", range: "220–465", dot: "#8a5a2b" },
  { min: 10, label: "Orange", range: "10–215", dot: "#eb6834" },
];

export function bandFor(total: number) {
  return CERT_BANDS.find((b) => total >= b.min) ?? CERT_BANDS[CERT_BANDS.length - 1];
}
