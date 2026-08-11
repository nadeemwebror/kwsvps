export const SCHOOL_NAME = "Khaitan World School";
export const SCHOOL_TAGLINE = "Nurturing Minds, Shaping Futures";
export const SCHOOL_ADDRESS = "At 05Km Stone, NH 58, Meerut Rd, opp. ITC Delhi, Ghaziabad, Uttar Pradesh 201017";
export const SCHOOL_PHONE = ["+91-9289121401", "+91-9289121402"];
export const SCHOOL_EMAIL = "admissions@khaitanworld.com";
export const SCHOOL_AFFILIATION = "CBSE Affiliated";


// External admission registration form
export const REGISTRATION_URL =
  "https://forms.edunexttechnologies.com/forms/Khaitan/Registration-new/";

// Edunext ERP — parent/student login
export const ERP_URL = "https://app.cuepilot.ai/";

export const NAV_LINKS = [
  { label: "Admissions", href: "/admissions" },
  { label: "Mission and Values", href: "/about/who-we-are" },
  
  { label: "Learning", href: "/academics" },
  { label: "Life @KWS", href: "/gallery" },
];

export const EXTRA_NAV_LINKS = [
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },

  { label: "Contact", href: "/contact" },
  { label: "Admissions Guidelines", href: "/admissions/guidelines" },
  { label: "Online Registration", href: "/admissions/online-registration" },
  { label: "Fee Structure", href: "/admissions/fee-structure" },
  { label: "Admission Procedure", href: "/admissions/procedure" },
  { label: "Learning Programmes", href: "/academics" },
  { label: "Visual Arts", href: "/academics/visual-arts" },
  { label: "Sports", href: "/academics/sports" },
  { label: "Who We Are", href: "/about/who-we-are" },
  { label: "Chairman's Message", href: "/about/chairman-message" },
  { label: "Core Values", href: "/about/guiding-principles" },
  { label: "Parent Zone", href: "#", external: true },
];

export const STATS = [
  { value: 5, suffix: "+", label: "Years of Excellence" },
  { value: 12, suffix: ":1", label: "Student Teacher Ratio" },
  { value: 600, suffix: "+", label: "Happy Students" },
  { value: 4, suffix: "+", label: "Sports & Activities" },
];

export const COMMITMENTS = [
  {
    title: "Academic Excellence",
    description: "Rigorous CBSE curriculum enhanced with innovative teaching methodologies that inspire critical thinking.",
    icon: "GraduationCap",
    image: `/assets/acadamicup1.jpg`,
  },
  {
    title: "Citizen Leaders",
    description: "Developing responsible global citizens through community service, leadership programs and values education.",
    icon: "Users",
    image: `/assets/cityzenup1.jpg`,
  },
  {
    title: "Creative Expression",
    description: "Nurturing artistic talents through visual arts, performing arts, music, and creative writing programs.",
    icon: "Palette",
    image: `/assets/creativeup1.jpg`,
  },
  {
    title: "Physical Wellness",
    description: "State-of-the-art sports facilities and wellness programs for holistic physical development.",
    icon: "Heart",
    image: `/assets/physicsup1.jpg`,
  },
  {
    title: "Technology & Innovation",
    description: "Future-ready learning with smart classrooms, robotics labs, and cutting-edge STEM programs.",
    icon: "Cpu",
    image: `/assets/technolgyup1.jpg`,
  },
  {
    title: "Emotional Resilience",
    description: "Comprehensive counseling and mindfulness programs building strong, emotionally intelligent individuals.",
    icon: "Shield",
    image: `/assets/emotionalup1.jpg`,
  },
];

export const AWARDS = [
  { name: "Times School Survey", detail: "#1 in Innovators Category", logo: `/assets/tss.png` },
  { name: "Education World", detail: "#6 in Learning Assessment & Outcomes", logo: `/assets/kwsaward2.png` },
  { name: "LiFE Recognition", detail: "Recycling Champion", logo: `/assets/kwwsnewawrd.jpg` },
];

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
  /** Shown in the avatar circle when there is no photo. Defaults to the
      initials of `name`, which only reads well for an actual person's name —
      set this for anonymous attributions like "Parent of a Class II Student". */
  monogram?: string;
}

/* Parent voices are grouped by wing so "Voices of Trust" can speak to the
   stage a visitor is actually shopping for — a Nursery parent and a Class XI
   parent are answering very different questions. */
export const PARENT_GROUPS = ["Foundation", "Junior", "Senior"] as const;

export type ParentGroup = (typeof PARENT_GROUPS)[number];

export const PARENT_TESTIMONIALS: Record<ParentGroup, Testimonial[]> = {
  /* All three are real Foundation parents, quoted with their own photos. */
  Foundation: [
    {
      name: "Ms. Ankita Khandelwal",
      role: "Parent of Grade Nursery",
      text: "We are very happy with our experience at Khaitan World School. Since joining Nursery, Dhruv has become more social, curious, and eager to participate. Through stories, music, games, and hands-on activities, he enjoys learning in a warm and encouraging environment that is building a strong foundation.",
       image: "/assets/testimonials/parent-nursery.jpg",
    },
    {
      name: "Ms. Priti Sharma",
      role: "Parent of Grade 1",
      text: "Our experience at Khaitan World School has been wonderful. The teachers understand that every child learns differently and use stories, games, and interactive activities to make learning engaging. Their patience and encouragement have helped our child feel confident, express ideas freely, and develop a genuine love for learning.",
          image: "/assets/testimonials/parent-grade-1-final.jpg",
    },
 
    {
      name: "Ms. Vithi Sharma",
      role: "Parent of Grade 2",
      text: "We are very happy with our decision to enrol both our children in Grade 2 at Khaitan World School. The caring teachers, enjoyable learning, and warm environment have helped them settle in comfortably and look forward to school each day. We also appreciate the regular communication and support provided to parents.",
      image: "/assets/testimonials/parent-grade-2.jpg",
    },
  ],
  Junior: [
    {
      name: "Ms. Narita Arora",
      role: "Parent of Grade 5",
      text: "What sets KWS apart is their genuine commitment to every child. The blend of academic rigor with creative expression and sports has helped my daughter discover talents she never knew she had.",
      image: `/assets/narita.jpg`,
    },
    {
      name: "Ms. Kiran",
      role: "Parent of Grade 6",
      text: "Khaitan World School has been a transformative experience for my child. The teachers are deeply invested in each student's growth, and the holistic approach to education is truly remarkable.",
      image: `/assets/kirannew.jpg`,
    },
    {
      name: "Ms. Nupur Wadhwa",
      role: "Parent of Grade 3",
      text: "We are incredibly grateful to Khaitan World School for nurturing our child's confidence and overall personality. From a shy learner to a confident communicator, her transformation has been remarkable. The dedication and encouragement of the teachers have made a lasting impact on her growth and development.",
      image: "/assets/testimonials/parent-aarna-wadhwa.jpg",
    },
    {
      name: "Ms. Ekta Mittal & Dr. Priyank Mittal",
      role: "Parents of Grade 4",
      text: "Being part of Khaitan World School since its early years has been wonderful. We've witnessed growth in the school's infrastructure, academics, and learning environment. Watching our child grow alongside the school has been rewarding, and we look forward to many more years ahead.",
       image: "/assets/testimonials/parent-revansh-mittan.jpg",
    },
    /* TODO: PLACEHOLDER COPY — replace with a real Junior School parent quote. */
  
  ],
  Senior: [
    {
      name: "Mr. Ankush Jain",
      role: "Parent of Grade 8",
      text: "Four years into our journey, the growth in both our children continues to amaze us. Our 8th grader has become responsible and confident, standing up for others, while our 4th grader is curious, independent, and always eager to discover more. We value how deeply the teachers know and understand each child. We feel fortunate to be part of this school community.",
      image: "/assets/testimonials/parent-ankush-jain.jpg",
    },
    {
      name: "Ms. Sarika Sharma",
      role: "Parent of Grade 8",
      text: "Khaitan World School has nurtured my child’s curiosity, confidence, and critical thinking through hands-on learning. He has become more expressive, independent, and enthusiastic about learning, while the school’s supportive environment has contributed meaningfully to his overall personality development.",
      image: "/assets/testimonials/parent-sarika-sharma.jpg",
    },
    {
      name: "Ms. Archana Shahi",
      role: "Parent of Grade 9",
      text: "Our journey with Khaitan World School has been truly rewarding. The caring and supportive teachers make our children feel happy, valued, and excited to come to school every day. Seeing them return home with smiles is the greatest satisfaction for us.",
      image: "/assets/testimonials/parent-grade-9.jpg",
    },
    {
      name: "Mr. Bhupinder Singh",
      role: "Parent of Grade 10",
      text: "At KWS, learning goes beyond academics. The school’s holistic approach thoughtfully combines strong academics with sports, extracurricular activities, industry exposure, and real-world experiences, preparing students for life beyond the classroom. We are very happy and privileged to be part of the KWS family.",
      image: "/assets/testimonials/parent-sanchit-parmar.jpg",
    },

  ],
};

/** Wing page → the parent group its "Voices of Trust" opens on. */
export const PARENT_GROUP_BY_SLUG: Record<string, ParentGroup> = {
  "foundation-school": "Foundation",
  "junior-school": "Junior",
  "senior-school": "Senior",
};

/* ── Student voices ────────────────────────────────────────────────────────
   Written by the students themselves and lightly edited for spelling and
   punctuation only. Unlike parent voices these are not grouped by wing: a
   student writes about a subject, not about a stage of school, so each quote
   belongs to the programme page it names. The role line carries the
   discipline as well as the grade, since a Performing Arts page showing
   eight students wants to show eight different pursuits. */
const STUDENT_VOICE = {
  sargunKaurRana: {
    name: "Sargun Kaur Rana",
    role: "Grade 2",
    text: "I love dancing, and I learned about coordination and different ways of expressing myself through dance. I have become more confident in my dance style under my teacher's guidance and support.",
    image: "/assets/testimonials/sargun-kaur-rana-final.jpg",
  },
  ranaGurtejSingh: {
    name: "Rana Gurtej",
    role: "Grade 5",
    text: "I really enjoy playing the tabla, and my dream is to perform solos on a big stage one day. My teacher teaches me patiently and always encourages me to do better, which makes me want to keep learning and improving."
    ,image: "/assets/testimonials/rana-gurtej-singh.jpg",
  },
  adiraJain: {
    name: "Adira Jain",
    role: "Grade 5",
    text: "Western dance is more than a hobby for me; it is a way to express myself, learn new moves, and build confidence. I enjoy creating choreography in a fun, supportive environment and hope to showcase my skills in future competitions.",
     image: "/assets/testimonials/adira-jain-final.jpg",
  },
  atharvSharma: {
    name: "Atharv Sharma",
    role: "Grade 6",
    text: "Drama classes are much more than just acting. Activities like mime and object-come-alive help me become more creative, expressive, and confident while understanding characters better. I really enjoy every drama class.",
    image: "/assets/testimonials/atharv-sharma-final.jpg",
  },
  aradhyaRai: {
    name: "Aradhya Rai",
    role: "Grade 8",
    text: "I love the energy of our Western dance classes and the freedom to express myself through movement. Contemporary dance especially helps me build flexibility, confidence, and tell stories through dance.",
     image: "/assets/testimonials/aradhya-rai-final.jpg",
  },
  yuvikaAnand: {
    name: "Yuvika Anand",
    role: "Grade 8",
    text: "I enjoy learning Kathak, especially the hand gestures, expressions, and choreography. My favourite was the “deer” gesture. Dance class has helped me appreciate classical dance and express myself with confidence."
    ,image: "/assets/testimonials/yuvika-anand.jpg",
  },
  punyashrvanSharma: {
    name: "Punyashrvan Sharma",
    role: "Grade 8",
    text: "Tabla is a beautiful Indian percussion instrument that brings rhythm and energy to music. In class, we learn different beats, techniques, and compositions while improving our concentration and developing a deeper love for Indian music.",
    image: "/assets/testimonials/punyashrvan-sharma.jpg",
  },
  virajRaheja: {
    name: "Viraj Raheja",
    role: "Grade 9",
    text: "Drama is one of my favourite subjects at Khaitan World School. It has helped me become more confident, communicate better, and express my ideas creatively. I am grateful to Shivam Sir for always encouraging and guiding us, and to the school for giving us a platform to explore and showcase our talents.",
     image: "/assets/testimonials/viraj-raheja.jpg",
  },
  utkarshFauzdar: {
    name: "Utkarsh Fauzdar",
    role: "Grade 9",
    text: "Joining the football team at Khaitan World School transformed my school experience. With regular practice and the guidance of our coach, Mr. Aman, I improved my skills, stamina, discipline and confidence. Football at KWS has taught me teamwork, strategic thinking and valuable lessons beyond the playing field.",
    image: "/assets/testimonials/utkarsh-fauzdar.jpg",
  },
  sanayaSahi: {
    name: "Sanaya Sahi",
    role: "Grade 9",
    text: "Khaitan World School gives us many opportunities to grow as sportspersons through sports like pickleball, badminton, basketball, football, and more. Regular sessions and programmes help us refine our skills, while new sports are continually introduced, giving us more opportunities to explore, improve, and excel",
     image: "/assets/testimonials/sanaya-sahi.jpg",
  },
  ridhimaJain: {
    name: "Ridhima Jain",
    role: "Grade 9",
    text: "During today's PE class at KWS we focused on different sports, and it left me feeling completely energized, happy, and refreshed. PE is all about building physical fitness, learning sportsmanship, and taking a healthy break from regular classroom studies. It motivates every student to stay fit, participate actively, and enjoy sports even more.",
    image: "/assets/testimonials/ridhima-jain.jpg",
  },
  anviMangalam: {
    name: "Anvi Mangalam",
    role: "Grade 8",
    text: "I love my art classes because the school always encourages and appreciates my creativity. I get many opportunities to explore different art styles, improve my painting skills, and confidently express my ideas and imagination through art.",
    image: "/assets/testimonials/anvi-mangalam.jpg",
  },
  shanayaBhatnagar: {
    name: "Shanaya Bhatnagar",
    role: "Grade 8",
    text: "I really enjoy our art classes because they are fun, creative, and encourage us to think in new ways. I have learnt different drawing techniques, explored colour combinations, and become more confident in expressing my ideas through art.",
    image: "/assets/testimonials/shanaya-bhatnagar.jpg",
  },
  sayeshaMalhotra: {
    name: "Sayesha Malhotra",
    role: "Grade 10",
    text: "At Khaitan, I am always encouraged to think creatively, which motivates me to do my best. The patience and dedication of my teachers make every art class enjoyable. I have learnt about the elements of art and pointillism in such an interesting way that even art theory has become fun for me.",
    image: "/assets/testimonials/sayesha-malhotra.jpg",
  },
  reyanshRaheja: {
    name: "Reyansh Raheja",
    role: "Grade 8",
    text: "I enjoy Innovation Hub classes because they make technology fun and engaging. I have improved my coding and problem-solving skills while becoming more creative and confident. Nitesh Sir always encourages us to explore and experiment.If you like innovating, you belong here.",
    image: "/assets/testimonials/reyansh-raheja.jpg",
  },
  pearlKumar: {
    name: "Pearl Kumar",
    role: "Grade 8",
    text: "I love my time at the Innovation Hub. Coding, designing 3D keychains, and creating cartoon gags make every class exciting. I have learnt digital graphics and animation while becoming more creative and confident. Khaitan World School is a great place for students who love to create, explore, and experiment with technology.",
    image: "/assets/testimonials/pearl-kumar.jpg",
  },
  naveenKhanna: {
    name: "Naveen Khanna",
    role: "Grade 9",
    text: "In Robotics, I have explored concepts like automatic streetlights, sensors, buzzers, and other components through hands-on activities. Each session makes me more curious about how technology works, and I look forward to building robots and creating more innovative projects.",
    image: "/assets/testimonials/naveen-khanna.jpg",
  },
  hanishKumar: {
    name: "Hanish Kumar",
    role: "Grade 5",
    text: "I really enjoy my MIT classes because I get to learn coding, UI design, and how to create new apps. These activities help me think creatively while staying focused and disciplined. I love turning my ideas into something new through technology.",
    image: "/assets/testimonials/hanish-kumar.jpg",
  },
  japleenKaur: {
    name: "Japleen Kaur",
    /* TODO: grade not supplied with the quote — the card shows her name alone
       until the school confirms it. */
    role: "",
    text: "I really enjoy my Code.org classes, where I have learnt app development, UI and UX through projects like a Calculator, Temperature Converter, and Dice Roller. These activities have improved my coding, creativity, problem-solving skills, and confidence in building apps.",
    image: "/assets/testimonials/japleen-kaur.jpg",
  },
  reyanshShahi: {
    name: "Reyansh Shahi",
    role: "Grade 3",
    text: "I really enjoy Scratch classes. I love making fun games and animations like Fruit Catcher, Underwater Scene, and Jungle Safari. Scratch has helped me learn coding, think creatively, and solve problems in a fun way.",
    image: "/assets/testimonials/reyansh-shahi.jpg",
  },
  /* The same student as vihaanBedwal below, quoted a second time — this one is
     about AI rather than the school as a whole, so it belongs on the
     Technology & Innovation page while the other stays on his wing. */
  vihaanBedwalAi: {
    name: "Vihaan Bedwal",
    role: "Grade 7",
    text: "AI classes are my favourite because they encourage me to think creatively and strengthen my problem-solving skills. Every session brings something new and exciting, and I enjoy discovering how technology and artificial intelligence can be used to solve real-life problems.",
    image: "/assets/testimonials/vihaan-bedwal-ai.jpg",
  },
  /* The student voices that are about the school itself rather than one
     subject — see WING_STUDENT_VOICES below for where they surface. */
  ojasKoul: {
    name: "Ojas Koul",
    role: "Grade 6",
    
    text: "Moving from Dubai and joining Khaitan World School was a big change, but I soon made friends and settled in. Learning Hindi was challenging, but my teachers supported me throughout. I love how “Be More, Be Better” encourages us to grow in academics, sports, and beyond. Their support has helped me become more confident.",
    image: "/assets/testimonials/ojas-koul.jpg",
  },
  vihaanBedwal: {
    name: "Vihaan Bedwal",
    role: "Grade 7",
    text: "Khaitan World School gives me many opportunities to explore my interests and build new skills. With supportive teachers and a positive environment, learning goes beyond the classroom. Every experience helps me learn, grow, and become more confident.",
    image: "/assets/testimonials/vihaan-bedwal-final.jpg",
  },
  samreetKaurRana: {
    name: "Samreet Kaur Rana",
    role: "Grade 6",
    text: "I joined Khaitan World School last year and have really enjoyed my time here. The teachers are friendly, and the classes are interesting and practical. I love taking part in activities that help me learn new things and improve my skills. The warm and supportive environment has helped me make friends and feel at home.",
    image: "/assets/testimonials/samreet-kaur-rana.jpg",
  },
  rudraTyagi: {
    name: "Rudra Tyagi",
    role: "Grade 9",
    text: "My PE experience at KWS has been wonderful.The teachers are friendly, and the school offers excellent sports facilities. I enjoy badminton and taekwondo, and Inter-House competitions make sports even more exciting. Winning first place in Taekwondo was a proud and confidence-building moment for me.",
     image: "/assets/testimonials/rudra-tyagi.jpg",
  },
  medhanshChaudhary: {
    name: "Medhansh Chaudhary",
    role: "Grade 8",
    text: "My PE experience at KWS has been wonderful.The teachers are friendly, and the school offers excellent sports facilities. I enjoy badminton and taekwondo, and Inter-House competitions make sports even more exciting. Winning first place in Taekwondo was a proud and confidence-building moment for me.",
    image: "/assets/testimonials/medhansh-chaudhary.jpg",
  },
  yashikaMehta: {
    name: "Yashika Mehta",
    /* TODO: grade not supplied with the quote — "Senior School" stands in
       until the school confirms it. */
    role: "Grade 9",
    text: "Joining Khaitan World School in 2022–23 as its eighth student has been a special journey of growth and learning. KWS has given me a strong sense of belonging, supportive teachers, and opportunities to explore beyond my comfort zone. KWS has helped shape who I am, building my confidence, curiosity, and connection.",
    image: "/assets/testimonials/yashika-mehta-final.jpg",
  },
  aadityaKumarSingh: {
    name: "Aaditya Kumar Singh",
    role: "Grade 10",
    text: "My journey at Khaitan World School has been very meaningful. My teachers have always supported me, helped me work on my weaknesses, and encouraged me to build on my strengths. The positive and caring environment has helped me grow both academically and personally.",
    image: "/assets/testimonials/aaditya-kumar-singh.jpg",
  },
} satisfies Record<string, Testimonial>;

/** Performing Arts voices — dance, drama and music, alternating by discipline. */
export const PERFORMING_ARTS_VOICES: Testimonial[] = [
  STUDENT_VOICE.aradhyaRai,
  STUDENT_VOICE.virajRaheja,
  STUDENT_VOICE.punyashrvanSharma,
  STUDENT_VOICE.yuvikaAnand,
  STUDENT_VOICE.atharvSharma,
  STUDENT_VOICE.ranaGurtejSingh,
  STUDENT_VOICE.adiraJain,
  STUDENT_VOICE.sargunKaurRana,
];

/** Visual Arts voices. */
export const VISUAL_ARTS_VOICES: Testimonial[] = [
  STUDENT_VOICE.anviMangalam,
  STUDENT_VOICE.shanayaBhatnagar,
  STUDENT_VOICE.sayeshaMalhotra,
];

/** Technology & Innovation voices — the Innovation Hub programme. */
export const DIGITAL_LITERACY_VOICES: Testimonial[] = [
  STUDENT_VOICE.reyanshRaheja,
  STUDENT_VOICE.pearlKumar,
  STUDENT_VOICE.naveenKhanna,
  STUDENT_VOICE.hanishKumar,
  STUDENT_VOICE.japleenKaur,
  STUDENT_VOICE.reyanshShahi,
  STUDENT_VOICE.vihaanBedwalAi,
];

/** Sports & Physical Education voices. */
export const SPORTS_VOICES: Testimonial[] = [
  STUDENT_VOICE.utkarshFauzdar,
  STUDENT_VOICE.sanayaSahi,
  STUDENT_VOICE.rudraTyagi,
  STUDENT_VOICE.ridhimaJain,
];

/* A student who writes about the school as a whole rather than one subject has
   nowhere to sit among the programme pages, so their voice joins the parents on
   their own wing page. Partial on purpose: a wing with no such student simply
   does not offer the Students tab. */
export const WING_STUDENT_VOICES: Partial<Record<ParentGroup, Testimonial[]>> = {
  Junior: [
    STUDENT_VOICE.ojasKoul,
    STUDENT_VOICE.vihaanBedwal,
    STUDENT_VOICE.samreetKaurRana,
  ],
  Senior: [
    STUDENT_VOICE.medhanshChaudhary,
    STUDENT_VOICE.yashikaMehta,
    STUDENT_VOICE.aadityaKumarSingh,
  ],
};

export const GALLERY_ITEMS = [
  { category: "Campus", title: "Campus Aerial View", image: `/assets/bhoomi_poojan.jpg`, aspect: "landscape" },
  { category: "Events", title: "Christmas Celebration", image: `/assets/christmas1.jpg`, aspect: "square" },
  { category: "Campus", title: "Infrastructure", image: `/assets/infa.jpg`, aspect: "landscape" },
  { category: "Events", title: "Parent Walk-In Day", image: `/assets/ParentWalk-in.jpg`, aspect: "portrait" },
  { category: "Academics", title: "Student Led Conference", image: `/assets/student-_led-_conference1-1.jpg`, aspect: "landscape" },
  { category: "Sports", title: "Sports Day", image: `/assets/sports_gallery1.jpg`, aspect: "square" },
  { category: "Events", title: "Inauguration Ceremony", image: `/assets/inaugurationceremony6.jpg`, aspect: "portrait" },
  { category: "Events", title: "Open Day", image: `/assets/openday7.jpg`, aspect: "landscape" },
  { category: "Campus", title: "Infrastructure", image: `/assets/infa2.jpg`, aspect: "square" },
  { category: "Events", title: "Teacher Induction", image: `/assets/teacherinduction5.jpg`, aspect: "landscape" },
  { category: "Academics", title: "Orientation", image: `/assets/orientationthumb-min.png`, aspect: "portrait" },
  { category: "Sports", title: "Sports Activities", image: `/assets/sports_new.jpg`, aspect: "square" },
];

export const CAMPUS_IMAGE = `/assets/bhoomi_poojan.jpg`;
export const PRINCIPAL_IMAGE = `/assets/priyali.jpg`;
/* Same footage at two sizes — the hero plays muted and looping, so both are
   encoded without an audio track. */
export const HERO_VIDEO_DESKTOP = `/assets/kws-hero-desktop.mp4`;
export const HERO_VIDEO_MOBILE = `/assets/kws-hero-mobile.mp4`;

/* ------------------------------------------------------------------ */
/*  PENDING MEDIA — image / video placeholders across the site         */
/*                                                                     */
/*  Every entry below is currently shown as a placeholder on the page. */
/*  Drop the file into /public/assets and put its path here            */
/*  (e.g. "/assets/academics-hero.jpg") — the placeholder disappears   */
/*  automatically. Leave "" to keep showing the placeholder.           */
/* ------------------------------------------------------------------ */

export const PENDING_MEDIA = {
  /* ── Academics — landing page (/academics) ────────────────────── */
  academics: {
    /** Full-bleed hero banner behind the "ACADEMICS" title */
    heroImage: "/assets/acadamic-hero.jpg",
  },

  /* ── Academics — wing pages (/academics/foundation-school etc.) ──
     Hero VIDEOS for each wing/program page are set per-program in
     src/lib/programs.ts via the `heroVideo` field (poster falls back
     to `heroImage`). The "Life in the..." / "Explore ... at KWS"
     hover tiles take an optional `image` on each curriculum /
     mediaCards item in the same file. */
  wings: {
    /** Portrait for the "Message from the Head" card, keyed by wing slug */
    headPortraits: {
      "foundation-school": "",
      "junior-school": "",
      "senior-school": "",
    } as Record<string, string>,
    // Mentor photos ("Mentors Who Nurture With Heart") will be added
    // together with real mentor names/designations in WingDetail.tsx.
  },

  /* ── About — Our Guiding Principles (/about/guiding-principles) ── */
  ourValues: {
    /** Portrait next to the Principal's Message */
    principalPortrait: "/assets/anshu-sharma-passport-final.jpeg",
  },
};

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/khaitanworldschool",
  twitter: "https://x.com/khaitanworld",
  instagram: "https://instagram.com/khaitanworldschool",
  linkedin: "https://www.linkedin.com/company/khaitan-world-school",
  youtube: "https://www.youtube.com/channel/UCVSUNs4gamYT0sBhkCudX0g",
};

/**
 * Toggle for the maroon "Life @KWS" sidebar menu on spotlight, news,
 * newsletters, gallery, enrichment-clubs and wellbeing pages.
 * Hidden pending client confirmation — flip to true to bring it back.
 */
export const SHOW_LIFE_SIDEBAR = false;
