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
      text: "We are very happy with our experience at Khaitan World School. Since joining Nursery, Dhruv has become more social, curious, and eager to participate. Through stories, music, games, and hands-on activities, he enjoys learning in a warm, safe, and encouraging environment. We truly appreciate the care and positive foundation the school is providing.",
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
    /* TODO: PLACEHOLDER COPY — replace with a real Junior School parent quote. */
    {
      name: "Parent of a Class VI Student",
      role: "Junior School",
      text: "The project work has changed how he thinks. He no longer asks what the answer is — he asks how we can find out. Teachers here treat that question as the point of the lesson, not an interruption.",
      image: "",
      monogram: "J",
    },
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
