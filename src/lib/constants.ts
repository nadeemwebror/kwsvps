export const SCHOOL_NAME = "Khaitan World School";
export const SCHOOL_TAGLINE = "Nurturing Minds, Shaping Futures";
export const SCHOOL_ADDRESS = "At 05Km Stone, NH 58, Meerut Rd, opp. ITC Delhi, Ghaziabad, Uttar Pradesh 201017";
export const SCHOOL_PHONE = ["+91-9289121401", "+91-9289121402"];
export const SCHOOL_EMAIL = "admission@khaitanworld.com";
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
      name: "Parents of Grade Nursery",
      role: "",
      text: "We are very happy with our experience at Khaitan World School. Since joining Nursery, Dhruv has become more social, curious, and eager to participate. Through stories, music, games, and hands-on activities, he enjoys learning in a warm and encouraging environment that is building a strong foundation.",
       image: "/assets/testimonials/parent-nursery.jpg",
    },
    {
      name: "Parent of Grade 1",
      role: "",
      text: "Our experience at Khaitan World School has been wonderful. The teachers understand that every child learns differently and use stories, games, and interactive activities to make learning engaging. Their patience and encouragement have helped our child feel confident, express ideas freely, and develop a genuine love for learning.",
          image: "/assets/testimonials/parent-grade-1-final.jpg",
    },
 
    {
      name: "Parent of Grade 2",
      role: "",
      text: "We are very happy with our decision to enrol both our children in Grade 2 at Khaitan World School. The caring teachers, enjoyable learning, and warm environment have helped them settle in comfortably and look forward to school each day. We also appreciate the regular communication and support provided to parents.",
      image: "/assets/testimonials/parent-grade-2.jpg",
    },
  ],
  Junior: [
    {
      name: "Ms. Narita Arora",
      role: "Parent of Grade 5 Student",
      text: "What sets KWS apart is their genuine commitment to every child. The blend of academic rigor with creative expression and sports has helped my daughter discover talents she never knew she had.",
      image: `/assets/narita.jpg`,
    },
    {
      name: "Parent of Aarna Wadhwa",
      role: "Grade 3",
      text: "We are incredibly grateful to Khaitan World School for nurturing our child's confidence and overall personality. From a shy learner to a confident communicator, her transformation has been remarkable. The dedication and encouragement of the teachers have made a lasting impact on her growth and development.",
      image: "/assets/testimonials/parent-aarna-wadhwa.jpg",
    },
    {
      name: "Parent of Revansh Mittan",
      role: "Grade 4",
      text: "Being part of Khaitan World School since its early years has been wonderful. We've witnessed growth in the school's infrastructure, academics, and learning environment. Watching our child grow alongside the school has been rewarding, and we look forward to many more years ahead.",
       image: "/assets/testimonials/parent-revansh-mittan.jpg",
    },
    /* TODO: PLACEHOLDER COPY — replace with a real Junior School parent quote. */
  
  ],
  Senior: [
    {
      name: "Ms. Kiran",
      role: "Parent of Grade 8 Student",
      text: "Khaitan World School has been a transformative experience for my child. The teachers are deeply invested in each student's growth, and the holistic approach to education is truly remarkable.",
      image: `/assets/kirannew.jpg`,
    },
    {
      name: "Mr. Vijay Mohan",
      role: "Parent of Grade 10 Student",
      text: "Our son has been at KWS for 8 years and the journey has been exceptional. The school's emphasis on innovation and technology, combined with strong values education, has prepared him well for the future.",
      image: `/assets/vijay.jpg`,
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
    image: "/assets/testimonials/sargun-kaur-rana.jpg",
  },
  ranaGurtejSingh: {
    name: "Rana Gurtej",
    role: "Grade 5",
    text: "I like tabla very much, and it is my dream to go on a concert stage and play solos. My teacher encourages me to do better and teaches me calmly — that is why I will keep choosing tabla.",
    image: "/assets/testimonials/rana-gurtej-singh.jpg",
  },
  adiraJain: {
    name: "Adira Jain",
    role: "Grade 5",
    text: "Western dance is more than just a hobby for me — it is a way to express myself and enjoy every moment of learning. It inspires me to create my own choreography, learn exciting new moves, and build my confidence. I enjoy the fun and supportive learning environment, and I hope to use my skills to participate in and win many dance competitions in the future.",
    image: "/assets/testimonials/adira-jain.jpg",
  },
  atharvSharma: {
    name: "Atharv Sharma",
    role: "Grade 6",
    text: "Drama classes are such an enriching experience that goes beyond acting. From mime to object-come-alive, every activity helps build creativity, expression, and strong character command. I love and enjoy every class.",
    image: "/assets/testimonials/atharv-sharma.jpg",
  },
  aradhyaRai: {
    name: "Aradhya Rai",
    role: "Grade 8",
    text: "I absolutely love the high-energy vibe of our Western dance class and the complete freedom it gives me to express myself through the movements. Every session makes me feel confident, energized, and connected to the rhythm. Right now I am loving learning the fluid, expressive movements of contemporary dance, which help me build flexibility and tell a real story on the floor.",
    image: "/assets/testimonials/aradhya-rai.jpg",
  },
  yuvikaAnand: {
    name: "Yuvika Anand",
    role: "Grade 8",
    text: "What I enjoy most in dance class is learning Kathak and doing the choreography with hand gestures. This year I learnt a Kathak dance and also how to make expressions. My favourite was the “deer” gesture, where we show it with our hands. I really like dance class, and I am grateful I got to learn classical dance.",
    image: "/assets/testimonials/yuvika-anand.jpg",
  },
  punyashrvanSharma: {
    name: "Punyashrvan Sharma",
    role: "Grade 8",
    text: "Tabla is a beautiful Indian percussion instrument that adds rhythm and energy to music. In our class we learn different beats, techniques, and compositions step by step. It's a fun way to develop rhythm, concentration, and a love for Indian music!",
    image: "/assets/testimonials/punyashrvan-sharma.jpg",
  },
  virajRaheja: {
    name: "Viraj Raheja",
    role: "Grade 9",
    text: "Drama is one of my favourite subjects at Khaitan World School. It has helped me become more confident, improve my communication skills, and express myself creatively. I am thankful to Shivam Sir for his guidance and encouragement, and to the school for providing such a wonderful platform to explore our talents.",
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
    text: "Khaitan World School has given us lots of opportunities to grow and become better as sportspersons. Our school offers a variety of sports like pickleball, badminton, basketball, football and many more. Through constant sessions and programmes our skills have improved and been refined, and we have become better at extracurriculars. Every year new sports and games are added to our curriculum, providing a vast variety to choose from and excel at.",
    image: "/assets/testimonials/sanaya-sahi.jpg",
  },
  /* The same student as sanayaSahi above, quoted a second time — this one is
     about the school as a whole rather than sport, so it belongs on the wing
     page while the sports quote stays on the Sports page. NOTE: the school
     supplied this quote under the spelling "Sanaaya Shahi"; the two entries
     need reconciling to one spelling before launch. */
  sanaayaShahi: {
    name: "Sanaaya Shahi",
    role: "Grade 9",
    text: "What I like most about Khaitan World School is that every student is encouraged to shine in their own way. Whether in academics, sports, art, or on stage, every strength is valued. KWS has taught me that success is different for everyone and that growth comes from exploring new opportunities and discovering what makes you unique.",
    image: "/assets/testimonials/sanaya-sahi.jpg",
  },
  ridhimaJain: {
    name: "Ridhima Jain",
    role: "Grade 9",
    text: "During today's PE class at KWS we focused on different sports, and it left me feeling completely energized, happy, and refreshed. PE is all about building physical fitness, learning sportsmanship, and taking a healthy break from regular classroom studies. It motivates every student to stay fit, participate actively, and enjoy sports even more.",
    image: "/assets/testimonials/ridhima-jain.jpg",
  },
  /* No photographs came with these two — the card falls back to their
     initials in the avatar circle until the pictures arrive. */
  anviMangalam: {
    name: "Anvi Mangalam",
    role: "Grade 8",
    text: "I love art classes because I always feel motivated by our school. I feel appreciated for my creativity and am given many opportunities. I have learnt different art styles, improved my painting skills, and gained confidence in expressing my imagination.",
    image: "",
  },
  shanayaBhatnagar: {
    name: "Shanaya Bhatnagar",
    role: "Grade 8",
    text: "I really enjoy our art classes because they are fun and creative, and they encourage us to think differently. I have learnt new drawing techniques, colour combinations, and how to express my ideas through art. Thank you, Ma'am, for making every class enjoyable.",
    image: "",
  },
  sayeshaMalhotra: {
    name: "Sayesha Malhotra",
    role: "Grade 10",
    text: "I have always been encouraged to think creatively at Khaitan, and this motivates me to do my best. The patience and dedication with which I am taught make every art class enjoyable. I have learnt about the elements of art and pointillism in such an enjoyable way that now art theory is fun too.",
    image: "",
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
    text: "My PE experience at KWS has been wonderful. The teachers are friendly, and the school offers excellent sports facilities. I especially enjoy badminton and taekwondo and always look forward to PE lessons. Inter-House competitions make sports more engaging and build confidence. Winning first place in the Taekwondo competition was a proud moment for me.",
    image: "/assets/testimonials/rudra-tyagi.jpg",
  },
  medhanshChaudhary: {
    name: "Medhansh Chaudhary",
    role: "Grade 8",
    text: "My journey at Khaitan World School has been full of learning, growth, and memorable experiences. I value the supportive teachers, friendly environment, and opportunities in academics, sports, and activities. The school has helped me build confidence, make friends, and learn values like teamwork, discipline, and respect.",
    image: "/assets/testimonials/medhansh-chaudhary.jpg",
  },
  yashikaMehta: {
    name: "Yashika Mehta",
    /* TODO: grade not supplied with the quote — "Senior School" stands in
       until the school confirms it. */
    role: "Senior School",
    text: "Joining Khaitan World School in 2022–23 as its eighth student has been a special journey of growth and learning. KWS has given me a strong sense of belonging, supportive teachers, and opportunities to explore beyond my comfort zone. KWS has helped shape who I am, building my confidence, curiosity, and connection.",
    image: "/assets/testimonials/yashika-mehta.jpg",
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
    STUDENT_VOICE.sanaayaShahi,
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
  linkedin: "https://linkedin.com/company/khaitanworldschool",
  youtube: "https://youtube.com/khaitanworldschool",
};

/**
 * Toggle for the maroon "Life @KWS" sidebar menu on spotlight, news,
 * newsletters, gallery, enrichment-clubs and wellbeing pages.
 * Hidden pending client confirmation — flip to true to bring it back.
 */
export const SHOW_LIFE_SIDEBAR = false;
