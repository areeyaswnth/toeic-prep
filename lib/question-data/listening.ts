import type { RawSet } from "./types";

export const PART3_RAW: RawSet[] = [
  {
    id: "p3-1",
    title: "Conversation: Office supply order",
    script: [
      { s: "W", t: "Hi Daniel, I'm putting together this month's office supply order. Do we need more printer paper?" },
      { s: "M", t: "Yes, we're almost out. We used a lot for the training materials last week. Could you order ten boxes?" },
      { s: "W", t: "Sure. Oh, and the supplier is offering free delivery on orders over two hundred dollars this month." },
      { s: "M", t: "Great. In that case, let's also order new ink cartridges. I'll send you the model number after lunch." },
    ],
    questions: [
      ["What are the speakers mainly discussing?", ["An office supply order", "A training session", "A new printer", "A delivery problem"], 0, "ประโยคแรกบอกหัวข้อ: putting together this month's office supply order"],
      ["What does the woman say about the supplier?", ["It has changed its prices.", "It is offering free delivery.", "It has opened a new store.", "It delivers only on weekends."], 1, "'offering free delivery on orders over two hundred dollars'"],
      ["What will the man do after lunch?", ["Visit a store", "Lead a training session", "Send a model number", "Call the supplier"], 2, "'I'll send you the model number after lunch' / ข้อ 'will do next' มักอยู่ท้ายบทสนทนา"],
    ],
  },
  {
    id: "p3-2",
    title: "Conversation: Hotel reservation",
    script: [
      { s: "M", t: "Good afternoon, Harbor View Hotel. How can I help you?" },
      { s: "W", t: "Hi, I have a reservation for three nights starting on the fifteenth, but my business trip has been extended. Could I stay until the nineteenth instead?" },
      { s: "M", t: "Let me check. Yes, we have a room available, but it's a different room type, a suite with an ocean view. It's thirty dollars more per night." },
      { s: "W", t: "That's fine. My company is paying for it anyway." },
      { s: "M", t: "Great. I'll update your reservation and send you a confirmation e-mail." },
    ],
    questions: [
      ["Where does the man work?", ["At a hotel", "At a travel agency", "At an airline", "At a restaurant"], 0, "'Good afternoon, Harbor View Hotel.'"],
      ["Why is the woman calling?", ["To cancel a booking", "To extend her stay", "To complain about a room", "To ask for directions"], 1, "'Could I stay until the nineteenth instead?' = ขอพักนานขึ้น"],
      ["Why does the woman say, \"My company is paying for it anyway\"?", ["To ask for a receipt", "To explain why she accepts a higher price", "To request a discount", "To correct a mistake"], 1, "ผู้ชายบอกว่าแพงขึ้น 30 ดอลลาร์ เธอตอบว่าบริษัทจ่ายอยู่แล้ว = ยอมรับราคาที่สูงขึ้น"],
    ],
  },
  {
    id: "p3-3",
    title: "Conversation: Projector problem",
    script: [
      { s: "W", t: "Kevin, the projector in Conference Room B isn't working, and I'm presenting to our clients at ten." },
      { s: "M", t: "Oh no. The IT department is replacing some equipment today, so they might be busy. Why don't you use Room D? Its projector was just installed." },
      { s: "W", t: "Is it free at ten?" },
      { s: "M", t: "Let me check the booking system. Yes, it's available until noon. I'll reserve it for you now." },
    ],
    questions: [
      ["What problem does the woman mention?", ["A client canceled a meeting.", "Some equipment is not working.", "A room is too small.", "She lost her notes."], 1, "'the projector ... isn't working' → Paraphrase เป็น equipment"],
      ["What does the man suggest?", ["Calling the IT department", "Rescheduling the meeting", "Using a different room", "Borrowing a laptop"], 2, "'Why don't you use Room D?'"],
      ["What will the man most likely do next?", ["Reserve a room", "Fix a projector", "Contact the clients", "Print some documents"], 0, "'I'll reserve it for you now.'"],
    ],
  },
  {
    id: "p3-4",
    title: "Conversation: Hiring a designer",
    script: [
      { s: "M", t: "Linda, have you finished reviewing the applications for the graphic designer position?" },
      { s: "W", t: "Almost. There are two strong candidates. One has more experience, but the other has a really impressive portfolio." },
      { s: "M", t: "Why don't we invite both of them for interviews next week?" },
      { s: "W", t: "Good idea. I'll e-mail them this afternoon. Could you ask Mr. Patel from the design team to join the interviews?" },
      { s: "M", t: "Sure. I'll talk to him at the staff meeting tomorrow." },
    ],
    questions: [
      ["What position are the speakers trying to fill?", ["Sales manager", "Graphic designer", "Accountant", "Receptionist"], 1, "'applications for the graphic designer position'"],
      ["What does the man suggest?", ["Hiring the more experienced candidate", "Interviewing both candidates", "Posting the job again", "Asking for more references"], 1, "'Why don't we invite both of them for interviews'"],
      ["When will the man talk to Mr. Patel?", ["This afternoon", "Tomorrow", "Next week", "During an interview"], 1, "'at the staff meeting tomorrow' / this afternoon คือเวลาที่ผู้หญิงจะส่งอีเมล (กับดัก)"],
    ],
  },
  {
    id: "p3-5",
    title: "Conversation: Ordering lunch",
    script: [
      { s: "W", t: "Hello, this is Maria from Bright Solutions. I'd like to order lunch for our team meeting next Thursday. There'll be twenty-five people." },
      { s: "M", t: "Certainly. Would you like the sandwich platter or the hot buffet?" },
      { s: "W", t: "The sandwich platter, please. And a few of our team members are vegetarian." },
      { s: "M", t: "No problem. I'll include some vegetarian options. Delivery is free within five miles. Could I have your address?" },
    ],
    questions: [
      ["Why is the woman calling?", ["To make a dinner reservation", "To order food for a meeting", "To complain about a delivery", "To ask about a job opening"], 1, "'order lunch for our team meeting'"],
      ["How many people will attend the meeting?", ["Five", "Fifteen", "Twenty", "Twenty-five"], 3, "'There'll be twenty-five people' / five เป็นระยะทางจัดส่ง (กับดัก)"],
      ["What does the man ask for?", ["A credit card number", "An address", "A menu choice", "A delivery time"], 1, "'Could I have your address?'"],
    ],
  },
  {
    id: "p3-6",
    title: "Conversation: Train delay",
    script: [
      { s: "M", t: "Excuse me, do you know if the eight-fifteen train to Central Station is running on time?" },
      { s: "W", t: "I'm afraid it's been delayed by about twenty minutes. There was a signal problem near Park Street." },
      { s: "M", t: "Oh no. I have a job interview downtown at nine." },
      { s: "W", t: "You might want to take the express bus instead. It leaves from the stop across the street every ten minutes." },
    ],
    questions: [
      ["Where most likely are the speakers?", ["At a train station", "At an airport", "In an office", "In a taxi"], 0, "ถามเรื่องรถไฟออกตรงเวลาไหม → อยู่ที่สถานีรถไฟ"],
      ["Why is the man worried?", ["He lost his ticket.", "He might be late for an interview.", "He missed his stop.", "The bus is full."], 1, "รถไฟดีเลย์ + 'I have a job interview downtown at nine'"],
      ["What does the woman recommend?", ["Calling the company", "Waiting for the next train", "Taking a bus", "Buying a ticket online"], 2, "'take the express bus instead'"],
    ],
  },
  {
    id: "p3-7",
    title: "Conversation: Sales results",
    script: [
      { s: "W", t: "Have you seen the sales results for our new energy drink?" },
      { s: "M", t: "Yes. Sales in the first month were twenty percent above our forecast. The social media campaign really worked." },
      { s: "W", t: "That's great. Now management wants to expand the campaign to television." },
      { s: "M", t: "That'll be expensive. We should prepare a detailed budget before the meeting on Friday." },
      { s: "W", t: "Agreed. I'll ask the finance department for last year's advertising figures." },
    ],
    questions: [
      ["What are the speakers mainly discussing?", ["A product's sales results", "A hiring decision", "A new office", "A customer complaint"], 0, "ประโยคแรก: 'the sales results for our new energy drink'"],
      ["According to the man, why were sales successful?", ["Prices were lowered.", "A social media campaign worked.", "A celebrity endorsed the product.", "A new store opened."], 1, "'The social media campaign really worked.'"],
      ["What will the woman do?", ["Contact a television station", "Request some figures", "Cancel a meeting", "Design an advertisement"], 1, "'I'll ask the finance department for last year's advertising figures' → request figures"],
    ],
  },
  {
    id: "p3-8",
    title: "Conversation: Office move",
    script: [
      { s: "W", t: "The movers are coming on Saturday to take everything to our new office. Have you packed your desk yet?" },
      { s: "M", t: "Not yet. I've been working on the Henderson report all week." },
      { s: "W", t: "Well, the boxes need to be labeled by Friday afternoon." },
      { s: "M", t: "I know. Maybe I'll come in early tomorrow." },
      { s: "W", t: "Good. And remember, the new building requires an ID card. You can pick yours up from the security desk on Monday." },
    ],
    questions: [
      ["What will happen on Saturday?", ["A report will be submitted.", "The office will be moved.", "A client will visit.", "New staff will start work."], 1, "'The movers are coming on Saturday...'"],
      ["What does the man imply when he says, \"I've been working on the Henderson report all week\"?", ["He has finished the report.", "He has not had time to pack.", "He needs help with the report.", "He wants to work from home."], 1, "ตอบคำถาม 'Have you packed your desk yet?' → Not yet + เหตุผลว่ายุ่ง = ไม่มีเวลาแพ็กของ"],
      ["What should the man do on Monday?", ["Label some boxes", "Pick up an ID card", "Meet Mr. Henderson", "Pay the movers"], 1, "'pick yours up from the security desk on Monday'"],
    ],
  },
];

export const PART4_RAW: RawSet[] = [
  {
    id: "p4-1",
    title: "Telephone message: Dental clinic",
    script: [
      { s: "W", t: "Hi, this message is for Mr. Robert Chang. This is Susan from Greenleaf Dental Clinic, calling to remind you of your appointment tomorrow, Tuesday, at two-thirty P.M. with Dr. Patel. Please arrive fifteen minutes early to fill out a new patient form. If you need to reschedule, please call us at five-five-five, zero-one-eight-two before five P.M. today. Thank you, and we look forward to seeing you." },
    ],
    questions: [
      ["Why is the speaker calling?", ["To confirm a payment", "To remind a patient of an appointment", "To announce a new dentist", "To change office hours"], 1, "'calling to remind you of your appointment'"],
      ["What is the listener asked to do?", ["Bring an insurance card", "Arrive early", "Call Dr. Patel", "Pay a fee"], 1, "'Please arrive fifteen minutes early'"],
      ["By when should the listener call to reschedule?", ["Before 2:30 P.M. tomorrow", "Before 5 P.M. today", "By Tuesday morning", "Within fifteen minutes"], 1, "'call us ... before five P.M. today'"],
    ],
  },
  {
    id: "p4-2",
    title: "Announcement: Airport gate change",
    script: [
      { s: "M", t: "Attention, passengers on Sky Air Flight two-oh-eight to Singapore. Due to a mechanical inspection, this flight has been moved from Gate fourteen to Gate twenty-two. The new departure time is four forty-five P.M. We apologize for the inconvenience. Passengers with connecting flights in Singapore should speak with a staff member at the Sky Air service desk near Gate twenty. Thank you for your patience." },
    ],
    questions: [
      ["Where is this announcement being made?", ["At an airport", "On a train", "At a hotel", "On a bus"], 0, "'Attention, passengers on Sky Air Flight...'"],
      ["What has changed?", ["The destination", "The gate number", "The airline", "The ticket price"], 1, "'moved from Gate fourteen to Gate twenty-two'"],
      ["Who should go to the service desk?", ["Passengers who lost baggage", "Passengers with connecting flights", "First-class passengers", "Passengers who want refunds"], 1, "'Passengers with connecting flights in Singapore should speak with a staff member...'"],
    ],
  },
  {
    id: "p4-3",
    title: "Talk: Factory tour",
    script: [
      { s: "W", t: "Good morning, everyone, and welcome to the Westfield Chocolate Factory tour. My name is Emma, and I'll be your guide today. The tour takes about ninety minutes. First, we'll watch a short film about the history of the company. Then we'll walk through the production area, where you'll see how our chocolates are made. Please note that photography is not allowed inside the production area. At the end of the tour, everyone will receive a free sample in our gift shop." },
    ],
    questions: [
      ["Who most likely is the speaker?", ["A factory worker", "A tour guide", "A store manager", "A chef"], 1, "'I'll be your guide today'"],
      ["What will the listeners do first?", ["Visit the gift shop", "Watch a film", "Taste some chocolate", "Take photographs"], 1, "'First, we'll watch a short film'"],
      ["What are the listeners told they cannot do?", ["Take photos in the production area", "Leave the group", "Eat inside the factory", "Use their phones"], 0, "'photography is not allowed inside the production area'"],
    ],
  },
  {
    id: "p4-4",
    title: "Announcement: Flexible working policy",
    script: [
      { s: "M", t: "Before we finish today's meeting, I have an announcement. Starting next month, our company will introduce a flexible working policy. Employees will be able to work from home two days a week. To take part, you need to get approval from your department manager. Detailed guidelines will be posted on the company intranet this Friday. If you have any questions, please contact Jenny Lopez in Human Resources." },
    ],
    questions: [
      ["What is the main topic of the announcement?", ["A new office location", "A flexible working policy", "A training program", "A salary increase"], 1, "'introduce a flexible working policy'"],
      ["What must employees do to participate?", ["Fill out a survey", "Get approval from a manager", "Attend a workshop", "Sign a new contract"], 1, "'you need to get approval from your department manager'"],
      ["What will happen on Friday?", ["A meeting will be held.", "Guidelines will be posted.", "Jenny Lopez will start work.", "The policy will begin."], 1, "'Detailed guidelines will be posted ... this Friday' / นโยบายเริ่มเดือนหน้า (กับดัก)"],
    ],
  },
  {
    id: "p4-5",
    title: "Radio: Traffic report",
    script: [
      { s: "W", t: "This is Lisa Grant with your morning traffic update. Traffic on Highway nine is moving slowly this morning because of road construction near the Oak Street exit. Drivers heading downtown should consider using Route twelve instead. Also, remember that the Riverside Marathon is taking place this Sunday, so several downtown streets will be closed from six A.M. to two P.M. Stay tuned for the weather forecast after this short break." },
    ],
    questions: [
      ["What is causing a delay on Highway 9?", ["An accident", "Bad weather", "Road construction", "A marathon"], 2, "'because of road construction near the Oak Street exit' / marathon คือวันอาทิตย์ (กับดัก)"],
      ["What does the speaker suggest drivers do?", ["Leave home early", "Use a different route", "Take the train", "Park downtown"], 1, "'should consider using Route twelve instead'"],
      ["What will listeners hear after the break?", ["A weather forecast", "A news report", "An interview", "A sports update"], 0, "'Stay tuned for the weather forecast after this short break'"],
    ],
  },
  {
    id: "p4-6",
    title: "Advertisement: Moving company",
    script: [
      { s: "M", t: "Are you looking for a reliable moving company? Speedy Movers has helped families and businesses move for over twenty years. Our trained staff will pack, transport, and unpack your belongings with care. This month only, customers who book online will receive fifteen percent off their total bill. Visit our Web site today to get a free estimate, or call us to speak with one of our friendly representatives." },
    ],
    questions: [
      ["What type of business is being advertised?", ["A moving company", "A furniture store", "A cleaning service", "A storage facility"], 0, "'Are you looking for a reliable moving company?'"],
      ["What does the speaker emphasize about the company?", ["Its low prices", "Its long experience", "Its new location", "Its free storage"], 1, "'helped families and businesses move for over twenty years'"],
      ["How can customers receive a discount?", ["By booking online", "By calling before noon", "By moving on a weekday", "By referring a friend"], 0, "'customers who book online will receive fifteen percent off'"],
    ],
  },
];
