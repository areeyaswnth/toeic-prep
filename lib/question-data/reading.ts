import type { RawSet } from "./types";

export const P6_EXTRA: RawSet[] = [
  {
    id: "p6-3",
    title: "Letter: Job offer",
    passage: `Dear Ms. Nguyen,

We are pleased to offer you the position of Marketing Coordinator at Bluewave Media. Your experience in social media marketing ___(1)___ impressed our hiring team.

As discussed, your starting salary will be $48,000 per year. You will also be ___(2)___ for our health insurance plan after a three-month probation period.

___(3)___ Please sign the attached contract and return it to us by June 10. We look forward to ___(4)___ you to our team.

Sincerely,
Alan Brooks
Human Resources Manager`,
    questions: [
      ["(1)", ["particular", "particularly", "particularity", "particulars"], 1, "ขยายกริยา impressed → adverb particularly"],
      ["(2)", ["eligible", "possible", "capable", "available"], 0, "be eligible for = มีสิทธิ์ได้รับ"],
      ["(3)", ["Your first day of work will be Monday, June 16.", "Our company was founded in 2005.", "The interview will last one hour.", "Please submit your application online."], 0, "จดหมายเสนองานแล้ว ข้อมูลที่เข้ากับบริบทคือวันเริ่มงาน (การสัมภาษณ์/สมัครงานผ่านไปแล้ว)"],
      ["(4)", ["welcome", "welcoming", "welcomed", "be welcomed"], 1, "look forward to + V-ing"],
    ],
  },
  {
    id: "p6-4",
    title: "Article: City bike-sharing program",
    passage: `MAPLETON (August 3) — The city's new bike-sharing program has proven more popular than expected. Since its launch in April, ___(5)___ 40,000 rides have been taken.

Residents can rent bikes from any of the 30 stations located ___(6)___ the downtown area. A single ride costs $2, and monthly passes are also available.

Because of the high demand, the city ___(7)___ 15 additional stations next spring. ___(8)___`,
    questions: [
      ["(5)", ["over", "above all", "more", "most"], 0, "over + ตัวเลข = มากกว่า"],
      ["(6)", ["throughout", "between", "among", "beside"], 0, "throughout the area = ทั่วทั้งพื้นที่"],
      ["(7)", ["adds", "added", "will add", "has added"], 2, "next spring → อนาคต"],
      ["(8)", ["Officials have not yet announced their exact locations.", "The program was canceled in May.", "Bikes are not allowed downtown.", "Mapleton is known for its museums."], 0, "ต่อจากเรื่องสถานีใหม่ 15 แห่ง → their = สถานีใหม่"],
    ],
  },
  {
    id: "p6-5",
    title: "Memo: E-mail system upgrade",
    passage: `To: All Employees
From: IT Department
Re: E-mail System Upgrade

Our e-mail system will be upgraded this weekend. The work will begin on Saturday at 8 P.M. and ___(9)___ by Sunday at noon. During this period, you will not be able to send or receive e-mails. ___(10)___ If you are expecting an important message, please inform your contacts in advance.

After the upgrade, you will be asked to create a new password. ___(11)___ your new password must contain at least ten characters. We thank you for your ___(12)___.`,
    questions: [
      ["(9)", ["completes", "completing", "should be completed", "has completed"], 2, "งานถูกทำให้เสร็จ (passive) + คาดการณ์อนาคต → should be completed"],
      ["(10)", ["The new system was purchased last year.", "We apologize for any inconvenience this may cause.", "Please turn off your computers every night.", "Our office will move next month."], 1, "หลังแจ้งว่าใช้อีเมลไม่ได้ → ขออภัยในความไม่สะดวก"],
      ["(11)", ["Note that", "Even if", "Unless", "As though"], 0, "Note that + ประโยค = โปรดทราบว่า"],
      ["(12)", ["patient", "patience", "patiently", "patients"], 1, "หลัง your ต้องเป็นนาม; patience = ความอดทน (patients = ผู้ป่วย)"],
    ],
  },
  {
    id: "p6-6",
    title: "E-mail: Damaged furniture",
    passage: `Dear Mr. Silva,

Thank you for contacting Homestyle Furniture regarding your recent order. We are sorry to hear that the dining table you received was ___(13)___ during delivery.

We will send a replacement table at no cost to you. ___(14)___, our driver will collect the damaged table when the new one is delivered.

The replacement is scheduled to arrive on Thursday, March 3. ___(15)___ If this date is not convenient, please call our customer service team at 555-0147.

___(16)___ for the inconvenience, we have also enclosed a $50 gift card.`,
    questions: [
      ["(13)", ["damage", "damaged", "damaging", "damages"], 1, "โต๊ะถูกทำให้เสียหาย → passive was damaged"],
      ["(14)", ["However", "In addition", "Otherwise", "Instead"], 1, "เพิ่มข้อมูลบริการ (ส่งของใหม่ + เก็บของเก่า) → In addition"],
      ["(15)", ["Someone must be home to sign for the delivery.", "Our showroom is open on weekends.", "The table is made of solid oak.", "We have stores in five cities."], 0, "อยู่ระหว่างวันส่งของกับ 'ถ้าวันนี้ไม่สะดวก' → เงื่อนไขการรับของ"],
      ["(16)", ["Apologize", "To apologize", "Apologized", "Apology"], 1, "To + V1 แสดงจุดประสงค์ไว้ต้นประโยค (เพื่อเป็นการขออภัย...)"],
    ],
  },
];

export const P7_EXTRA: RawSet[] = [
  {
    id: "p7-3",
    title: "Text messages: Running late",
    passage: `Kevin Hart (9:12 A.M.)
Hi Anna, I'm stuck in traffic on Route 5. There's been an accident.

Anna Lee (9:13 A.M.)
Oh no. The client from Tokyo arrives at 10.

Kevin Hart (9:14 A.M.)
I know. Could you meet her in the lobby and take her to the conference room?

Anna Lee (9:15 A.M.)
No problem. Should I start the presentation?

Kevin Hart (9:16 A.M.)
Let's not. Just offer her some coffee and show her the new product samples. I should be there by 10:30.

Anna Lee (9:17 A.M.)
Got it. Drive safely.`,
    questions: [
      ["Why is Mr. Hart late?", ["His car broke down.", "He is stuck in traffic.", "His flight was delayed.", "He went to the wrong office."], 1, "'I'm stuck in traffic on Route 5'"],
      ["At 9:16 A.M., what does Mr. Hart most likely mean when he writes, \"Let's not\"?", ["He does not want Ms. Lee to start the presentation.", "He wants to cancel the meeting.", "He does not want any coffee.", "He will not show the samples."], 0, "ตอบคำถาม 'Should I start the presentation?' → อย่าเพิ่งเริ่ม"],
      ["What will Ms. Lee most likely do next?", ["Drive to Route 5", "Greet a visitor", "Call the client", "Prepare a report"], 1, "เธอจะไปรับลูกค้าที่ล็อบบี้ = greet a visitor (Paraphrase)"],
    ],
  },
  {
    id: "p7-4",
    title: "Job advertisement: Sunrise Bakery",
    passage: `NOW HIRING — Sunrise Bakery

Sunrise Bakery, a family-owned business with five locations in the Portland area, is looking for a full-time Assistant Store Manager for our new Lakeview branch, opening in September.

Responsibilities:
• Supervise a team of 8–10 employees
• Manage inventory and place orders with suppliers
• Ensure excellent customer service

Requirements:
• At least two years of experience in retail or food service
• Ability to work early mornings and weekends
• Management experience preferred but not required

We offer competitive pay, paid vacation, and free bread every day! To apply, send your résumé through our Web site by August 15. Interviews will be held the following week.`,
    questions: [
      ["What is indicated about Sunrise Bakery?", ["It has stores in several cities.", "It is opening a new location.", "It was founded last year.", "It sells only bread."], 1, "'our new Lakeview branch, opening in September' / มี 5 สาขาในพื้นที่ Portland (เมืองเดียว)"],
      ["What is NOT listed as a responsibility of the position?", ["Supervising staff", "Ordering supplies", "Baking bread", "Providing customer service"], 2, "ข้อ NOT: ตัดข้อที่มีในรายการ Responsibilities ออก เหลือ Baking bread"],
      ["What is required for the job?", ["A management degree", "Experience in retail or food service", "The ability to work evenings", "Previous experience at Sunrise Bakery"], 1, "'At least two years of experience in retail or food service' / ประสบการณ์บริหาร 'preferred but not required'"],
      ["When will interviews most likely take place?", ["In early August", "In the week after August 15", "In September", "At the end of the year"], 1, "สมัครภายใน 15 ส.ค. + 'Interviews will be held the following week'"],
    ],
  },
  {
    id: "p7-5",
    title: "Memo: Parking lot repairs",
    passage: `MEMO
To: All Staff
From: Facilities Manager
Date: October 3
Subject: Parking Lot Repairs

The main parking lot will be repaved from October 10 to October 14. —[1]— During this time, employees will need to park in the overflow lot on Elm Street. —[2]— A free shuttle bus will run between the Elm Street lot and the main entrance every fifteen minutes from 7 A.M. to 7 P.M. —[3]— Visitors will still be able to use the ten spaces in front of the building. —[4]— Thank you for your understanding.`,
    questions: [
      ["What is the purpose of the memo?", ["To announce a new parking fee", "To inform staff about parking changes", "To introduce a new shuttle company", "To request volunteers"], 1, "ทั้งเมโมพูดถึงการปิดลานจอดและที่จอดชั่วคราว"],
      ["How often will the shuttle bus run?", ["Every 7 minutes", "Every 10 minutes", "Every 15 minutes", "Every hour"], 2, "'every fifteen minutes'"],
      ["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Please do not park there, as these spaces are reserved for guests.\"", ["[1]", "[2]", "[3]", "[4]"], 3, "there / these spaces = ที่จอด 10 คันหน้าอาคารสำหรับผู้มาติดต่อ → ต้องอยู่หลังประโยคนั้น [4]"],
    ],
  },
  {
    id: "p7-6",
    title: "Article: New organic supermarket",
    passage: `LOCAL BUSINESS NEWS
Greenway Foods to Open Organic Supermarket

HAMILTON (May 2) — Greenway Foods, a regional grocery chain, announced yesterday that it will open its first organic supermarket in Hamilton this fall. The store will be located in the former Carter Department Store building on Main Street, which has been empty for two years.

"Our customers have been asking for more organic options," said CEO Patricia Moore. "This new store will offer over 3,000 organic products, many from local farms."

Renovation of the building will begin in June. Greenway expects to hire about 60 employees, and a job fair will be held at the Hamilton Community Center on July 12. The company currently operates 25 stores in the region.`,
    questions: [
      ["What is the article mainly about?", ["A store closing", "The opening of a new supermarket", "A local farm", "A change in company leadership"], 1, "หัวข้อข่าว + ย่อหน้าแรก"],
      ["What is suggested about the Carter Department Store building?", ["It is currently not in use.", "It will be torn down.", "It is owned by Ms. Moore.", "It was built two years ago."], 0, "'has been empty for two years' = ไม่ได้ใช้งาน"],
      ["According to the article, what will happen on July 12?", ["The store will open.", "Renovation will begin.", "A job fair will take place.", "Ms. Moore will retire."], 2, "'a job fair will be held ... on July 12'"],
      ["The word \"operates\" in paragraph 3, line 3, is closest in meaning to", ["performs", "runs", "repairs", "treats"], 1, "operate stores = ดำเนินกิจการร้าน = run"],
    ],
  },
  {
    id: "p7-7",
    title: "Double passage: Order confirmation + E-mail",
    passage: `[ORDER CONFIRMATION]
Bright Print Co. — Order #B-5521
Customer: Lena Fischer, Orion Consulting
Order date: April 1

Item                          Qty    Price
Business cards (standard)     500    $45
Brochures (full color)        200    $160
Banner (2 m × 1 m)            1      $75
Total                                $280

Estimated delivery: April 8

──────────────────────────────

To: Bright Print Co. Customer Service
From: Lena Fischer
Date: April 4
Subject: Order #B-5521

Hello,

I placed an order on April 1, and I just noticed that I chose the wrong size for one item. We need a 3 m × 1 m version for the trade show on April 12. Could you change it? I am happy to pay the price difference.

Also, could the order still arrive by April 8? Our team needs a few days to prepare.

Thank you,
Lena Fischer`,
    questions: [
      ["What is the purpose of the e-mail?", ["To cancel an order", "To change an item in an order", "To complain about quality", "To ask for a refund"], 1, "'I chose the wrong size ... Could you change it?'"],
      ["What is the price of the item Ms. Fischer wants to change?", ["$45", "$160", "$75", "$280"], 2, "ต้องโยง 2 บทความ: ขนาด 2 m × 1 m เป็นของ Banner ราคา $75"],
      ["What is indicated about Orion Consulting?", ["It will take part in a trade show.", "It is a printing company.", "It placed the order on April 4.", "It ordered 500 brochures."], 0, "'for the trade show on April 12' / สั่งวันที่ 1 เมษา ส่งอีเมลวันที่ 4"],
      ["What does Ms. Fischer ask about?", ["Whether she can get a discount", "Whether the delivery date can stay the same", "Whether the banner can be printed in color", "Whether she can pick up the order"], 1, "'could the order still arrive by April 8?' = วันส่งเดิม"],
    ],
  },
  {
    id: "p7-8",
    title: "Double passage: Conference schedule + E-mail",
    passage: `Westbrook Business Conference — Saturday, November 8

9:00 – 9:30     Registration and coffee (Main Lobby)
9:30 – 10:30    Keynote: "The Future of Remote Work" — Dr. Helen Park (Hall A)
10:45 – 12:00   Workshop: Social Media Marketing — Tom Reyes (Room 201)
12:00 – 1:00    Lunch (Dining Hall)
1:00 – 2:15     Panel: Financing Small Businesses (Hall A)
2:30 – 3:30     Workshop: Effective Negotiation — Maria Silva (Room 105)

──────────────────────────────

To: Conference Organizers
From: Tom Reyes
Date: November 3
Subject: My session

Dear organizers,

My flight on November 8 has been changed, and I will not be able to arrive at the venue until 1:30 P.M. Would it be possible to switch my session with Ms. Silva's? I have already spoken with her, and she is happy to present in the morning instead.

Please let me know if the change can be made.

Best regards,
Tom Reyes`,
    questions: [
      ["Why did Mr. Reyes write the e-mail?", ["To request a schedule change", "To register for the conference", "To ask about lunch", "To cancel his workshop"], 0, "'Would it be possible to switch my session...'"],
      ["If the change is approved, what time will Mr. Reyes's workshop begin?", ["9:30", "10:45", "1:00", "2:30"], 3, "โยง 2 บทความ: สลับกับ Ms. Silva ซึ่งเดิมสอน 2:30–3:30"],
      ["What is suggested about Ms. Silva?", ["She is giving the keynote speech.", "She has agreed to present earlier.", "She will lead the panel.", "She organized the conference."], 1, "'she is happy to present in the morning instead'"],
      ["Where will lunch be served?", ["Main Lobby", "Hall A", "Room 201", "Dining Hall"], 3, "ตารางระบุ Lunch (Dining Hall)"],
    ],
  },
];
