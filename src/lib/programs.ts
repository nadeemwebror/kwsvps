import {
  DIGITAL_LITERACY_VOICES,
  PERFORMING_ARTS_VOICES,
  SPORTS_VOICES,
  VISUAL_ARTS_VOICES,
  type Testimonial,
} from "@/lib/constants";

export type WingCurriculumItem = {
  title: string;
  description: string;
  /** Optional photo path — the tile shows an image placeholder until set */
  image?: string;
};

export type WingBlock = {
  /** Section heading, e.g. "Upper Foundation Programme (Grades 1 to 2)" */
  heading?: string;
  /** Short line under the heading */
  subheading?: string;
  paragraphs?: string[];
  /** Bulleted lists — rendered as cards side by side when there are two */
  lists?: { title?: string; items: string[] }[];
  /** Alternating image+text rows — e.g. six pillars / learning domains */
  features?: WingCurriculumItem[];
  /** Captioned image tiles — e.g. "A glimpse of the middle years" */
  tiles?: WingCurriculumItem[];
};

export type Program = {
  slug: string;
  isHomeVisible?: boolean;
  title: string;
  tagline: string;
  /** Short line used on overview cards */
  cardDescription: string;
  /** Opening paragraph on the detail page */
  intro: string;
  /** Rich content blocks shown on the detail page */
  sections: { heading: string; body: string }[];
  /** Key highlights rendered as a checklist */
  highlights: string[];
  heroImage: string;
  /** Optional hero video — when set, plays in the hero instead of heroImage */
  heroVideo?: string;
  /**
   * Optional hero photograph, used only where there is no film yet. Without
   * either, the hero keeps the video placeholder — heroImage is the card image
   * and the video poster, and is not a stand-in for the hero on its own.
   */
  heroBanner?: string;
  /** Images shown in the detail-page gallery */
  gallery: string[];
  /** Grouping used on the academics overview page */
  group: "wings" | "program";
  /**
   * Where this programme's card links. Defaults to /academics/<slug>; set it
   * when the programme is written up on its own top-level route instead.
   */
  href?: string;
  /** Class range shown as a pill on program cards (e.g. "Nursery to Class II") */
  classRange?: string;
  /** Heading for the intro section on wing pages (e.g. "What Makes Our Junior Years Special?") */
  introHeading?: string;
  /** Content blocks rendered right after the hero on wing pages (replaces the intro section) */
  wingBlocks?: WingBlock[];
  /** Heading above the wing curriculum grid */
  learningHeading?: string;
  /** Subtitle line under the wing curriculum heading */
  learningSubtitle?: string;
  /** Heading for the mentors section on wing detail pages */
  mentorsHeading?: string;
  /** Subtitle line under the mentors heading */
  mentorsSubtitle?: string;
  /** Named mentor cards — falls back to four placeholder slots when unset */
  mentors?: {
    name: string;
    designation: string;
    quote?: string;
    image?: string;
  }[];
  /** Captioned photo slideshow — placeholders until images are set */
  slideshow?: { caption: string; image?: string }[];
  /** Carousel shown in place of the gallery grid — placeholders until images are set */
  gallerySlides?: { caption: string; image?: string }[];
  /** Heading for the head/leaders message section on program pages (e.g. "Our Leaders Speak") */
  leadersHeading?: string;
  /** Message from the head of the program — falls back to a placeholder card */
  leader?: {
    name: string;
    designation: string;
    message: string;
    image?: string;
    /** Organisation shown after the designation — defaults to "Khaitan World School" */
    organisation?: string;
  };
  /** Heading for the student-gains section on program pages */
  gainsHeading?: string;
  /** Subtitle line under the gains heading */
  gainsSubtitle?: string;
  /** Benefit tiles rendered under the gains heading */
  gains?: WingCurriculumItem[];
  /** Render the community voices/testimonials section */
  showTestimonials?: boolean;
  /**
   * Student voices for this programme's testimonials section. When set, these
   * replace the shared student list — a subject page speaks for itself rather
   * than borrowing a quote about another part of school.
   */
  studentVoices?: Testimonial[];
  /** Curriculum areas rendered as cards on wing detail pages */
  curriculum?: WingCurriculumItem[];
  /** Image-placeholder tiles with hover descriptions on program detail pages */
  mediaCards?: WingCurriculumItem[];
};

/** Sentinel image for programs whose photos are pending — cards render the
 *  "Image Placeholder" treatment instead of this flat gray file. */
export const PLACEHOLDER_IMAGE = "/assets/placeholder-gray.png";

export const PROGRAMS: Program[] = [
  // ————————————————————————— Learning Programmes —————————————————————————
  {
    slug: "foundation-school",
    title: "Foundation School",
    tagline: "Play. Wonder. Discover.",
    cardDescription:
      "The joyful beginning of lifelong learning — building early literacy, numeracy, and social skills through play-based exploration.",
    intro:
      "The Foundation Years at Khaitan World School offers a joyful, play-based environment where curiosity leads the way and learning unfolds naturally. Rooted in the NEP and NCF, it nurtures foundational literacy and numeracy, communication, creativity, and problem-solving through multisensory and experiential experiences. Every child is encouraged to explore, imagine, and express; developing confidence, curiosity, and a lifelong love for learning.",
    sections: [
      {
        heading: "Learning Through Play",
        body: "Every day is filled with purposeful play. Sand and water tables, building blocks, role-play corners, and outdoor exploration help children make sense of the world while developing curiosity, coordination, and independence.",
      },
      {
        heading: "A Nurturing Environment",
        body: "Small class sizes and caring educators ensure that each child feels safe, valued, and encouraged. We celebrate every milestone, building the emotional security that becomes the foundation for a lifelong love of learning.",
      },
    ],
    highlights: [
      "Play-based, activity-led curriculum",
      "Focus on language and early literacy",
      "Fine and gross motor skill development",
      "Social-emotional learning and self-help skills",
    ],
    heroImage: "/assets/academics/foundation-school.jpeg",
    heroVideo: "/assets/video/foundation-school.mp4",
    gallery: [
      "/assets/bhoomi_poojan.jpg",
      "/assets/christmas1.jpg",
      "/assets/openday7.jpg",
      "/assets/orientationthumb-min.png",
    ],
    group: "wings",
    classRange: "Nursery to Class II",
    introHeading: "What Makes Our Foundation Years Special?",
    wingBlocks: [
      {
        paragraphs: [
          "KWS champions the mantra Play, Play, Play for early learners. Our Early Years Programme, powered by ECCE and enriched by IEYC, focuses on primary and specialized areas, in line with the National Curriculum Framework.",
        ],
      },
      {
        heading: "Early Years Programme, Lower Foundation (Nursery to KG)",
        paragraphs: [
          "Leveraging discussions, music, art and storytelling, our approach fosters dynamic, play-based learning. Graduates from this stage emerge as articulate, curious individuals, ready for advanced learning phases.",
        ],
      },
      {
        heading: "Inside the Foundation School",
        subheading:
          "A look at learning through play, inquiry and joy in the early years at KWS.",
        lists: [
          {
            title: "Core learning areas",
            items: [
              "Social Emotional Development",
              "Physical Development",
              "Experiential Learning",
              "Music and Movement",
              "Creative Arts",
              "Positive Habits",
            ],
          },
          {
            title: "Specialized areas",
            items: ["Literacy", "Numeracy", "Unit of Inquiry", "Arts and Design"],
          },
        ],
      },
      {
        heading: "Our Pre-Primary Pillars",
        subheading:
          "The three ideas that shape every day in the early years at KWS.",
        // TODO: sample copy — replace with the final descriptions
        tiles: [
          {
            title: "Nature and Nurture",
            description:
              "Children learn outdoors as much as indoors — tending plants, watching seasons change, and caring for the spaces they share. Warm, responsive adults make the classroom feel as safe as home.",
            image: "/assets/foundation/nature-and-nurture.jpg",
          },
          {
            title: "Play and Participation",
            description:
              "Play is the work of the early years. Through sand and water, blocks, role play and group games, children negotiate, take turns, and discover that their voice matters in a room full of others.",
            image: "/assets/foundation/play-and-participation.jpg",
          },
          {
            title: "Curiosity and Creativity",
            description:
              "Questions are welcomed before answers are taught. Open-ended materials, stories and studio time let every child follow a wondering wherever it leads, and express what they find in their own way.",
            image: "/assets/foundation/curiosity-and-creativity.jpg",
          },
        ],
      },
      {
        heading: "Upper Foundation Programme (Grades 1 to 2)",
        paragraphs: [
          "The Upper Foundation in KWS fosters an immersive learning experience through hands-on exploration. The curriculum centers on holistic language development, covering listening, speaking, reading and writing. Our mathematics module uses the CPA method, ensuring comprehensive understanding.",
          "Additionally, we emphasize arts and physical education, honing learners' creativity and physical capabilities, equipping them for their future learning journey.",
        ],
      },
    ],
    mentorsHeading: "Mentors Who Nurture With Heart",
    mentorsSubtitle:
      "At Khaitan, our Foundation Years are guided by trained early childhood educators who understand the unique needs of young learners. With warmth, patience, and expertise, they create safe, engaging spaces where children feel seen, heard, and supported.",
    mentors: [
      {
        name: "Kavita Guglani",
        designation: "Head of Foundation School",
      },
      {
        name: "Suruchi Sharma",
        designation: "Academic Coordinator",
      },
    ],
    slideshow: [
      {
        caption: "Learning Comes Alive Through Storytelling.",
        image: "/assets/foundation/slide-stories-on-screen.jpg",
      },
      {
        caption: "Every child shines on stage.",
        image: "/assets/foundation/slide-on-stage.jpg",
      },
      {
        caption:
          "Showcasing Learning at the Exit Point with Parents as Partners",
        image: "/assets/foundation/slide-exit-point.jpg",
      },
      {
        caption: "Building Coordination, Confidence and Teamwork Through Play",
        image: "/assets/foundation/slide-sportsmanship-final.jpg",
      },
      {
        caption: "Encouraging a Love for Reading from the Foundation Years",
        image: "/assets/foundation/slide-literacy-library.jpg",
      },
  
    ],
    learningHeading: "Learning Designed for Discovery",
    learningSubtitle:
      "At Khaitan, our Foundation Years learning spaces are thoughtfully crafted to spark curiosity, imagination, and joy.",
    curriculum: [
      {
        title: "Balanced Literacy",
        description:
          "At its heart, Balanced Literacy recognizes that the true purpose of language is to communicate ideas freely, express oneself with confidence, and connect meaningfully with others. Through read-alouds, shared reading, guided instruction, and independent practice children learn to think deeply, speak clearly and confidently, read with understanding, and write while discovering the joy of meaningful expressions.",
        image: "/assets/foundation/balanced-literacy.jpg",
      },
      {
        title: "Numeracy",
        description:
          "At Khaitan, children build a real sense of numbers through exploration, play, and discovery. They count, sort, compare, and measure using objects from everyday life, making math a part of what they see and do. Gradually, ideas take shape; from concrete experiences to pictures and symbols; helping every child understand, not memorise, and see math as something they can enjoy and use with confidence.",
        image: "/assets/foundation/numeracy.jpg",
      },
      {
        // TODO: sample copy — replace with the final description
        title: "The World Around Us",
        description:
          "Children make sense of the world by looking closely at their own — the people, places, seasons and living things they meet every day. Through observation, questions, walks and hands-on exploration, they begin to notice patterns, care for their surroundings, and see themselves as part of a wider community.",
        image: "/assets/foundation/world-around-us.jpg",
      },
    ],
  },
  {
    slug: "junior-school",
    title: "Junior School",
    tagline: "Where Ideas Come Alive",
    cardDescription:
      "Building strong foundations for thinking, communicating, and creating with confidence.",
    intro:
      "The Junior Years builds upon early learning through inquiry-based and integrated experiences. Learners engage in conceptual understanding, critical thinking, and collaboration across disciplines, reflecting the NCF's focus on competency-based learning. Guided exploration, reflection, and meaningful projects help students develop agency, responsibility, and the joy of connecting learning with real life.",
    sections: [
      {
        heading: "Curiosity at the Core",
        body: "Lessons connect concepts to the real world through experiments, projects, and collaborative activities. Children learn to ask questions, explore ideas, and express themselves with growing confidence.",
      },
      {
        heading: "Balanced Development",
        body: "Alongside literacy and numeracy, students engage with the arts, sports, and technology — developing a well-rounded set of skills and discovering their individual strengths and interests.",
      },
    ],
    highlights: [
      "Hands-on, experiential learning",
      "Strong literacy and numeracy foundations",
      "Project-based and collaborative work",
      "Integrated arts, sports, and technology",
    ],
    heroImage: "/assets/academics/junior-school.jpeg",
    heroVideo: "/assets/video/junior-school.mp4",
    gallery: [
      "/assets/student-_led-_conference1-1.jpg",
      "/assets/acadamicup1.jpg",
      "/assets/learning_studios.jpg",
      "/assets/library-1-1.jpg",
    ],
    group: "wings",
    classRange: "Class III to Class VII",
    introHeading: "What Makes Our Junior Years Special?",
    wingBlocks: [
      {
        paragraphs: [
          "The junior years play a pivotal role in a child's formative journey, deeply influencing their cognitive and emotional growth. At KWS, our aim is to guide students towards becoming independent, self-directed learners.",
        ],
      },
      {
        heading: "Inside the Junior School",
        subheading:
          "Project-based, real-world learning that builds confidence and independence.",
        lists: [
          {
            title: "How we teach in the Junior years",
            items: [
              "Balanced Literacy approach for literacy",
              "Concrete-Pictorial-Abstract (CPA) method for numeracy",
              "Inquiry-based and project-based learning for Sciences and Social Sciences",
              "Physical-motor training and social-emotional development",
              "21st-century life skills like creativity and critical thinking",
              "Real-world connections that root learning in practical, real-life scenarios",
            ],
          },
        ],
      },
    ],
    mentorsHeading: "Mentors Who Inspire Confidence",
    mentorsSubtitle:
      "Our educators encourage curiosity and collaboration; helping students explore new ideas, build independence, and express themselves with confidence.",
    mentors: [
      { name: "Pooja Babbar", designation: "Head of School" },
      { name: "Rashmi Tyagi", designation: "Academic Coordinator" },
    ],
    slideshow: [
     
      {
        caption: "Building numeracy through play.",
        image: "/assets/junior/slide-numeracy-through-play.jpg",
      },
      {
        caption:
          "Nurturing Curious Minds and a Lifelong Love for Reading.",
        image: "/assets/junior/slide-library-reading.jpg",
      },
      {
        caption: "Makerspace: a playground for problem-solvers.",
        image: "/assets/junior/slide-makerspace.jpeg",
      },
      {
        caption: "Class Assemblies: Learning Beyond Books",
        image: "/assets/junior/slide-class-assemblies.jpg",
      },
      {
        caption: "Fireless Cooking: Hands-on culinary",
        image: "/assets/junior/slide-fireless-cooking-kid.jpg",
      },
      {
        caption:
          "Bringing stories to life through an engaging read-aloud session.",
        image: "/assets/junior/slide-read-aloud-v1.jpg",
      },
    ],
    learningHeading: "Learning Designed for Deeper Understanding",
    learningSubtitle:
      "In the Junior Years, learners move beyond exploration to develop conceptual understanding, critical thinking, and meaningful connections with the real world.",
    curriculum: [
      {
        title: "Balanced Literacy",
        description:
          "As children transition from learning to read to reading to learn, they move from simple readers to engaging novels, explore rich texts that spark imagination and deepen understanding.",
        image: "/assets/junior/balanced-literacy.jpg",
      },
      {
        title: "Numeracy",
        description:
          "Learners move beyond numbers to explore patterns, relationships, and real-world applications of math. They reason, estimate, and problem-solve through hands-on tasks, projects, and games.",
        image: "/assets/junior/numeracy.jpg",
      },
      {
        // TODO: sample copy — replace with the final description
        title: "The World Around Us",
        description:
          "Science and the social sciences meet here. Children investigate their environment, their city and their history through questions, fieldwork and discussion, learning to look for evidence before they draw a conclusion.",
          image: "/assets/junior/world_around_us.jpeg",

        },
      {
        title: "Project Based Learning",
        description:
          "Through inquiry and hands-on projects, they connect concepts from science, art, language and technology to make learning purposeful and relevant.",
        image: "/assets/junior/project-based-learning.jpg",
      },
      {
        title: "STEAM",
        description:
          "From simple circuits and models to creative prototypes, they learn to think like designers, innovators, and engineers.",
          image: "/assets/junior/steam.jpg",

        },
      {
        // TODO: sample copy — replace with the final description
        title: "Life Skills",
        description:
          "Collaboration, time management, digital responsibility and speaking up for oneself — the everyday competencies that turn knowledge into independence, practised through classroom routines and responsibilities.",
          image: "/assets/junior/collaboration.jpg",

        },
    ],
  },
  {
    slug: "senior-school",
    title: "Senior School",
    tagline: "Where Purpose Takes Flight",
    cardDescription:
      "Empowering young adults to think deeply, act responsibly, and shape their world.",
    intro:
      "The Senior Years is where learners refine their purpose and prepare for the world ahead. Guided by the NEP's principles of flexibility, depth, and choice, students engage in research, critical inquiry, and multidisciplinary exploration that develop intellectual rigor and self-awareness. Through reflection and ethical reasoning, they graduate as confident, compassionate, and future-ready individuals, equipped to shape a meaningful life beyond school for self and the world around them.",
    sections: [
      {
        heading: "Academic Excellence",
        body: "A challenging, well-structured curriculum, expert faculty, and focused exam preparation help students achieve their personal best while developing genuine subject mastery.",
      },
      {
        heading: "Future-Ready Guidance",
        body: "Career counselling, mentorship, and exposure to diverse pathways empower students to make informed choices and step confidently into their next chapter.",
      },
    ],
    highlights: [
      "Rigorous, exam-focused academics",
      "Dedicated career and college guidance",
      "Mentorship and personalised support",
      "Holistic development and leadership",
    ],
    heroImage: "/assets/academics/senior-school.jpg",
    // Reuses the middle-school video until a senior-specific one is available.
    heroVideo: "/assets/video/middle-school.mp4",
    gallery: [
      "/assets/sports_gallery1.jpg",
      "/assets/inaugurationceremony6.jpg",
      "/assets/kwsschoolup.jpg",
      "/assets/student-_led-_conference1-1.jpg",
    ],
    group: "wings",
    classRange: "Class VIII to Class XII",
    introHeading: "What Makes Our Senior Years Special?",
    wingBlocks: [
      {
        paragraphs: [
          "The senior years at KWS are where learning gains depth and direction. Students pursue subjects of their choice with rigour, guided by expert faculty and personalised mentoring, as they prepare for board examinations, competitive pathways and a meaningful life beyond school.",
        ],
      },
      {
        heading: "Learning with depth and direction",
        paragraphs: [
          "Our senior curriculum balances genuine subject mastery with focused exam preparation. Data-driven learning strategies, research projects and critical inquiry push students to reason, analyse and connect ideas across disciplines.",
        ],
      },
      {
        heading: "Inside the Senior School",
        subheading:
          "Purpose, mentorship and academic excellence in the senior years.",
        lists: [
          {
            title: "How we teach in the Senior years",
            items: [
              "Rigorous, exam-focused academics with expert faculty",
              "Integrated competitive-exam preparation within the school day",
              "One-on-one mentorship for goals, well-being and growth",
              "Leadership, service and entrepreneurship opportunities",
            ],
          },
        ],
      },
    ],
    mentorsHeading: "Mentors Who Inspire Futures",
    mentorsSubtitle:
      "In Grades 9 to 12, our mentors become academic guides and life coaches; supporting students in self-discovery, goal-setting, and navigating the path towards higher education and careers with clarity and confidence.",
    mentors: [
      { name: "Anshu Sharma", designation: "Head of Senior School" },
      { name: "Dr. Nidhi Yadav", designation: "Academic Coordinator" },
    ],
    slideshow: [
      {
        caption: "Exploring technology through practice and real skills.",
        image: "/assets/senior/slide-technology-in-practice_final_v1.jpeg",
      },
      {
        caption: "One-minute JAM: confident thoughts on the spot.",
        image: "/assets/senior/slide-one-minute-jam-final.jpeg",
      },
      {
        caption: "Symphoria — the School band bringing talent, rhythm and harmony together.",
        image: "/assets/senior/slide-campus-visits.jpg",
      },
      {
        caption: "Experiments that make concepts stick.",
        image: "/assets/senior/slide-experiments-final.jpg",
      },
      {
        caption: "Model United Nations: where students learn diplomacy, debate, and informed perspectives.",
        image: "/assets/senior/slide-model-united-nations-final.jpeg",
      },
      {
        caption:
          "Workshop on Cyber Bullying by Dr Rakshit Tandon — Cyber Security Evangelist.",
        image: "/assets/senior/slide-cyber-safety-workshop.jpg",
      },
      {
        caption:
          "Strengthening resilience, self-awareness, and teamwork through an immersive mindset trip.",
        image: "/assets/senior/slide-mindset-trip.jpg",
      },
      {
        caption:
          "Turning ideas into meaningful outcomes through Project-Based Learning.",
        image: "/assets/senior/slide-project-based-learning.jpg",
      },
      {
        // TODO: caption written from the photograph alone — swap in the actual
        // speaker and session once known.
        caption:
          "Liberation: Promoting Reading as Thinking—an interactive student workshop.",
        image: "/assets/senior/slide-library-guest-session.jpg",
      },
      {
        caption:
          "Building Awareness Through a Life Skills Sensitisation Workshop.",
        image: "/assets/senior/slide-life-skills-workshop.jpg",
      },
      {
        caption:
          "Inspiring young changemakers to turn awareness into meaningful community action.",
        image: "/assets/senior/slide-outreach-talk.jpg",
      },
    ],
    learningHeading: "Learning Designed for Purpose",
    learningSubtitle:
      "At Khaitan, our Senior Years empowers learners to pursue depth, make thoughtful choices, and shape a meaningful path toward life beyond school.",
    curriculum: [
      {
        title: "Academic Excellence",
        description:
          "We believe that true excellence nurtures confidence, self-belief, and a deep sense of achievement. At Senior School, excellence is not just about high score, it is the pursuit of one's highest potential with discipline, determination, and purpose. Through personalized mentoring, data-driven learning strategies, and consistent academic support, we empower students to aim higher and achieve more. This commitment to excellence is reflected in our outstanding board results and the remarkable success of our students in IIT, NEET, CUET, and other competitive examinations which is a testament to their hard work, perseverance, and the culture of high aspiration that defines KWS.",
        image: "/assets/senior/academic-excellence.jpg",
      },
      {
        title: "Prerna",
        description:
          "Prerna, our Mentorship Program pairs each student with a trained mentor who provides personalized guidance, emotional support, and academic direction through the most crucial years of school. Led by teachers who have been meticulously trained in mentoring practices, the program creates a safe, nurturing space for students to reflect, set goals, and navigate the challenges of adolescence, expectations, and aspirations with confidence. Through regular one-on-one conversations, progress check-ins, and growth reflections, the mentor–mentee bond becomes a cornerstone of well-being and success.",
        image: "/assets/senior/prerna.jpg",
      },
      {
        title: "Experiential Learning",
        description:
          "Experiential learning involves active participation and hands-on engagement to foster a deeper comprehension of concepts. This approach facilitates a connection between theoretical knowledge and real-world applications. Through hands-on experiences, students immerse themselves in the subject matter, enhancing their understanding beyond textbooks. Rather than passively receiving information, they actively explore and experiment, which strengthens retention and critical thinking skills. Experiential learning cultivates curiosity and problem-solving abilities by encouraging students to apply what they've learned in practical scenarios.",
        image: "/assets/senior/experiential-learning.jpg",
      },
      {
        title: "Margdarshan",
        description:
          "Our Guidance and Counselling Program, follows a 360-degree approach that engages students, parents, and teachers in helping each learner discover their strengths and aspirations. Through aptitude assessments, career festivals, expert talks, and personalised counselling, guidance becomes a continuous journey rather than a one-time intervention. Margdarshan empowers every student to make confident, well-informed choices, building the foundation for a purposeful and fulfilling future.",
        image: "/assets/senior/margdarshan.jpg",
      },
      {
        title: "Pravinya",
        description:
          "In alignment with the National Education Policy (NEP 2020) and the National Credit Framework (NCrF), our Vocational Education Program integrates skill development as a core part of the curriculum, ensuring every child gains real-world readiness from an early stage. Through diverse, hands-on modules spanning technology, entrepreneurship, design, culinary arts, health and wellness, robotics, and sustainable living, students explore their interests and discover potential career pathways. Expert-led workshops, project-based learning, and experiential training bridge classroom concepts with practical application, building creativity, problem-solving, and self-reliance.",
        image: "/assets/senior/pravinya.jpg",
      },
      {
        title: "Udyam",
        description:
          "The Khaitan Entrepreneurship Program is a forward-thinking initiative that empowers students to think innovatively, act decisively, and lead with purpose. Through experiential projects, business simulations, and problem-solving challenges, students learn to transform ideas into impact. At its core, Udyam nurtures the entrepreneurial spirit that values creativity, ethics, and social responsibility. With mentorship from industry experts and opportunities to design and launch ventures, students gain the confidence to take risks, adapt, and persevere.",
        image: "/assets/senior/udyam.jpg",
      },
   
  
    ],
  },

  // ————————————————————————— Programs —————————————————————————
  {
    slug: "visual-arts",
    title: "Visual Arts",
    tagline: "Where imagination finds form and creativity finds voice.",
    cardDescription:
      "An immersive journey through painting, sculpture, ceramic-pottery, printmaking, and digital arts.",
    intro:
      "A vibrant, multidisciplinary space where creativity and reflection intersect. Our state-of-the-art Department of Visual Arts guided by nine professional art educators; offers students an immersive journey through painting, sculpture, ceramic-pottery, printmaking and digital arts. From traditional fine arts to contemporary digital practices, we support every learner's artistic voice through hands-on exploration, personal expression, and cross-disciplinary collaboration empowering them to see, think, and create beyond boundaries. By encouraging originality instead of copied work, we transform young artists into thoughtful creators ready to shape the world with imagination and vision.",
    sections: [],
    highlights: [],
    heroImage: "/assets/academics/visual-arts.jpg",
    heroBanner: "/assets/visual-arts/hero.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
    introHeading: "Visual Arts",
    learningHeading: "Creative Expression in Action: Inside Our Ateliers",
    leadersHeading: "Our Leaders Speak",
    mentorsHeading: "Mentors Who Shape Creative Vision",
    mentorsSubtitle:
      "Our Visual Arts educators are not merely teachers—they are creative mentors who inspire imagination, artistic expression, and visual storytelling while nurturing discipline, confidence, and an appreciation for aesthetics and culture.",
    gainsHeading: "What Students Gain Through Visual Arts",
    gainsSubtitle:
      "Creativity helps learners express themselves, build confidence, and discover their creative potential.",
    gains: [
      {
        title: "Imagination & Innovation",
        description:
          "Fuels creativity by encouraging students to think beyond the obvious.",
        image: "/assets/icons/gain-imagination.png",
      },
      {
        title: "Emotional Expression",
        description:
          "Provides a safe space to express, build empathy, and strengthen emotions.",
        image: "/assets/icons/gain-emotional.png",
      },
      {
        title: "Collaboration & Teamwork",
        description:
          "Builds cooperation through group performances, shared projects.",
        image: "/assets/icons/gain-collaboration.png",
      },
      {
        title: "Confidence On & Off Stage",
        description:
          "Boosts self-esteem through presentation, performance, and visual storytelling.",
        image: "/assets/icons/gain-confidence.png",
      },
    ],
    showTestimonials: true,
    studentVoices: VISUAL_ARTS_VOICES,
    gallerySlides: [
      {
        caption: "From sketch to expression — every stroke has a purpose.",
        image: "/assets/visual-arts/slide-sketch-to-expression.jpg",
      },
      {
        caption: "Kala Parv — where our campus turns into an open-air art gallery.",
        image: "/assets/visual-arts/kala-parv-v2.jpg",
      },
      { caption: "Clay to character — imagination in 3D.",
        image: "/assets/visual-arts/3d.jpg",


       },
      { caption: "Sculpting ideas into tangible form.",
        image: "/assets/visual-arts/sculpting.jpg",


       },
      { caption: "Collaborative projects that teach teamwork beyond the canvas." ,
        image: "/assets/visual-arts/team-work.jpg",


      },
    ],
    mediaCards: [
      {
        title: "Art & Design",
        description:
          "Art and Design brings together drawing, painting, printmaking, and design thinking. Students build foundational skills through pencil, charcoal, ink, watercolour, acrylics, and mixed media, learning shading, blending, layering, perspective, and colour theory while developing observation and composition. Alongside this, techniques such as linocut, woodcut, drypoint, monotype, and screen printing let them experiment with texture, repetition, and positive–negative space. The discipline encourages creativity, precision, and confidence as students explore both realistic and imaginative approaches to visual storytelling.",
        image: "/assets/visual-arts/art-and-design.jpg",
      },
      {
        title: "Pottery",
        description:
          "In Pottery, students learn to shape functional and decorative clay forms through hand-building, slab work, and wheel throwing. They explore surface treatments such as slip decoration, sgraffito, and glazing to enhance texture and design. Pieces are then kiln-fired through bisque and glaze cycles, allowing students to experience the complete ceramic process. This discipline builds patience, precision, control over form, and an understanding of clay behaviour and glaze interaction — resulting in meaningful, tactile, and expressive craftsmanship.",
        image: "/assets/visual-arts/pottery.jpg",
      },
    ],
  },
  {
    slug: "performing-arts",
    title: "Performing Arts",
    tagline: "",
    cardDescription:
      "Music, dance, theatre, and movement — building confidence, discipline, and creative expression.",
    intro:
      "कलासु रङ्गभूमिकायां, मनः सम्यक् प्रसीदति।\nमानवस्यैव जीवनं, कलासु विरसं न हि॥\n\n“In the realm of performing arts, the mind finds true peace.\nHuman life, without art, is indeed incomplete.”\n\nAt Khaitan World School, the Performing Arts Program is not just an extracurricular offering; it is an essential pathway to identity, confidence, and creative expression. Our vision is to nurture articulate, expressive, and culturally aware learners by integrating music, dance, theatre, and movement into everyday learning.\n\nThrough structured skill-building, improvisation, stagecraft, and collaborative performances, students develop critical thinking, emotional intelligence, discipline, and the courage to perform without fear. Every child is given the space to explore, experiment, and shine regardless of skill level or background.",
    sections: [],
    highlights: [],
    heroImage: "/assets/academics/performing-arts.jpg",
    heroBanner: "/assets/performing-arts/hero.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
    introHeading: "Performing Arts",
    learningHeading:
      "Creative Expression Comes Alive: Inside Our Studios & Stages",
    leadersHeading: "Our Leaders Speak",
    mentorsHeading: "Mentors Who Shape Artistic Journeys",
    mentorsSubtitle:
      "Our Performing Arts educators are not just instructors; they are creative guides who nurture expression, confidence, discipline, and cultural appreciation through music, dance, and theatre.",
    gainsHeading: "What Students Gain Through Performing Arts",
    gainsSubtitle:
      "Performing Arts develops discipline, confidence, creativity, and expression; helping learners communicate, collaborate, and perform with clarity and purpose.",
    gains: [
      {
        title: "Artistic Expression & Identity",
        description:
          "Helps students explore their emotions, voice, and individuality through music, movement, and performance.",
        image: "/assets/icons/gain-imagination.png",
      },
      {
        title: "Rhythm, Technique & Discipline",
        description:
          "Builds precision, stamina, body awareness, and vocal or instrumental technique through structured practice and guided rehearsals.",
        image: "/assets/icons/gain-emotional.png",
      },
      {
        title: "Collaboration & Stagecraft",
        description:
          "Encourages teamwork through ensemble work, choreography, group performances, and theatre productions.",
        image: "/assets/icons/gain-collaboration.png",
      },
      {
        title: "Confidence On & Off Stage",
        description:
          "Enhances self-belief, presentation skills, and stage presence, enabling students to perform fearlessly.",
        image: "/assets/icons/gain-confidence.png",
      },
    ],
    showTestimonials: true,
    studentVoices: PERFORMING_ARTS_VOICES,
    gallerySlides: [
      { caption: "Every child shines on stage.",
        image: "/assets/performing-arts/stage-final.jpeg"


       },
      { caption: "Rehearsals that turn practice into performance.",
        image: "/assets/performing-arts/rehearsal1.jpeg"

       },
      { caption: "Classical traditions, kept alive by young dancers." ,
        image: "/assets/performing-arts/dance-final.jpeg"

      },
      { caption: "Ensembles that teach listening as much as playing.",
        image: "/assets/performing-arts/ensembles.jpeg"

       },
      { caption: "Theatre — where confidence finds its voice.",
        image: "/assets/performing-arts/theatre-banner.jpg"


       },
    ],
    mediaCards: [
      {
        title: "Hindustani Vocal",
        description:
          "Classical voice training rooted in ragas, taals, and traditional compositions develops pitch, modulation, and expression.",
        image: "/assets/performing-arts/hindustani-vocal.jpg",
      },
      {
        title: "Western Vocal",
        description:
          "Pop, rock, jazz, and blues repertoire builds vocal technique, breath control, and stage presence.",
        image: "/assets/performing-arts/western-vocal.jpg",
      },
  
      {
        title: "Classical Dance",
        description:
          "Swift footwork, graceful spins, and expressive storytelling bring this classical tradition alive.",
        image: "/assets/performing-arts/kathak.jpg",
      },
      {
        title: "Western Dance",
        description:
          "Hip-hop, jazz, freestyle, and modern choreography build rhythm, fitness, and creative confidence.",
        image: "/assets/performing-arts/western-dance.jpg",
      },
      {
        title: "Guitar",
        description:
          "Melody, rhythm, and chord work across genres — from first strums to confident performance.",
          image: "/assets/performing-arts/guitar.jpg",

      },
      {
        title: "Keyboard",
        description:
          "Western and contemporary styles grounded in music theory develop versatile young musicians.",
          image: "/assets/performing-arts/keyboard.jpg",

      },
      {
        title: "Tabla & Percussion",
        description:
          "Indian rhythm cycles and hand techniques build precision, timing, and a deep feel for taal.",
        image: "/assets/performing-arts/tabla-percussion.jpg",
      },
      {
        title: "Drums",
        description:
          "Contemporary percussion develops timing, coordination, and the energy that anchors every band.",
        image: "/assets/performing-arts/drums.jpg",
      },
      {
        title: "Theatre",
        description:
          "Acting, improvisation, and character work build collaboration, cultural awareness, and stagecraft.",
        image: "/assets/performing-arts/theatre.jpg",
      },
    ],
  },
  {
    slug: "sports",
    title: "Sports & Physical Education",
    tagline: "Fostering Excellence. Building Champions. Inspiring Lifelong Fitness.",
    cardDescription:
      "Strength, coordination, resilience, and sportsmanship built through games, practice, and healthy competition.",
    intro:
      "We see sports as a powerful medium to cultivate discipline, perseverance, empathy, and leadership; qualities essential for success in life. Through our dynamic and inclusive approach, we encourage participation, celebrate progress, and recognize potential at every stage of a child's journey. Our Khaitan Physical Education Program (K-PEP) embodies a structured, research-informed framework aligned with international standards and the National Education Policy (NEP). Designed to promote physical literacy, emotional well-being, and character development, K-PEP ensures that every child, regardless of skill or background, discovers the joy of movement, teamwork, and achievement. At KWS, we do not simply coach players; we develop champions; individuals who compete with integrity, collaborate with compassion, and celebrate every effort with pride.",
    sections: [],
    highlights: [],
    heroImage: "/assets/academics/sports.png",
    heroBanner: "/assets/sports/pe-hero-basketball.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
    /* The tagline is promoted to the section heading here — ProgramDetail
       skips the tagline line when the two match, so it isn't repeated. */
    introHeading:
      "Fostering Excellence. Building Champions. Inspiring Lifelong Fitness.",
    learningHeading: "Learning in Action: On the Field, In the Game",
    leadersHeading: "Our Leaders Speak",
    mentorsHeading: "Coaches Who Build Champions",
    mentorsSubtitle:
      "Our sports mentors ignite discipline, resilience, and skill; helping students compete with confidence on every field, court, and arena.",
    gainsHeading: "What Students Gain Through Sports and Physical Education",
    gainsSubtitle:
      "A confident, healthy learner blossoms through movement and teamwork.",
    gains: [
      {
        title: "Physical Fitness & Well-being",
        description:
          "Promotes strength, endurance, flexibility, and lifelong healthy habits for a strong active body and positive mind.",
        image: "/assets/icons/gain-fitness.png",
      },
      {
        title: "Team Spirit & Sportsmanship",
        description:
          "Develops fairness, respect, empathy, teamwork, confidence, and trust while working together to reach meaningful shared goals.",
        image: "/assets/icons/gain-collaboration.png",
      },
      {
        title: "Resilience & Discipline",
        description:
          "Teaches students to manage setbacks, push through challenges, and stay consistent in their effort.",
        image: "/assets/icons/gain-resilience.png",
      },
      {
        title: "Focus & Goal Setting",
        description:
          "Enhances concentration, strategic thinking, and helps students set, track, and achieve personal milestones.",
        image: "/assets/icons/gain-focus.png",
      },
    ],
    showTestimonials: true,
    studentVoices: SPORTS_VOICES,
    gallerySlides: [
      {
        caption:
          "Building Focus, Precision and Confidence Through Shooting Sports.",
        image: "/assets/sports/pe-shooting-range.jpg",
      },
      {
        caption: "A full-sided game — space, movement and teamwork.",
        image: "/assets/sports/pe-football-match.jpg",
      },
      {
        caption: "Tug of war, and the pull of a whole team together.",
        image: "/assets/sports/pe-tug-of-war.jpg",
      },
      {
        caption: "Chess — patience, pattern and pressure across the board.",
        image: "/assets/sports/pe-chess.jpg",
      },
      {
        caption:
          "Building Strength, Discipline and Confidence Through Taekwondo.",
        image: "/assets/sports/pe-taekwondo-sparring.jpg",
      },
      {
        caption: "Building cricket skills in a dedicated practice arena.",
        image: "/assets/sports/pe-cricket.jpg",
      },
      {
        caption:
          "Celebrating fitness, teamwork, and fun at the Sports Fiesta.",
        image: "/assets/sports/pe-sports-fiesta.jpg",
      },
      {
        caption: "Building agility and game sense through Pickleball.",
        image: "/assets/sports/pe-pickleball.jpg",
      },
      {
        caption:
          "Building coordination, precision, and teamwork through Badminton.",
        image: "/assets/sports/pe-badminton.jpg",
      },
      {
        caption:
          "Building skill, coordination, and teamwork through Basketball.",
        image: "/assets/sports/pe-basketball.jpg",
      },
      {
        caption:
          "Building balance, coordination, and confidence through skating.",
        image: "/assets/sports/pe-skating.jpg",
      },
    ],
    mediaCards: [
      {
        title: "Early Years PE",
        description:
          "Strong Bodies. Confident Minds. PE in Early Years  nurtures movement, confidence and teamwork, helping every child discover what their body can do. Through joyful movement and purposeful play, our youngest learners build confidence, coordination and a lifelong love for being active.",
             image: "/assets/sports/pe-early-years.jpg",
      },
      {
        title: "Team Sports",
        description:
          "Football, basketball, and cricket offer students the thrill of team play while building coordination, strategy, and physical fitness. These sports strengthen teamwork, leadership, and confidence through practice, communication, and competitive spirit.",
        image: "/assets/sports/pe-team-sports.jpg",
      },
      {
        title: "Individual Sports",
        description:
          "Individual sports like Pickleball, Table Tennis, and Badminton build agility, precision, and strategic thinking. Shooting and Chess sharpen focus and decision-making, while Taekwondo and Self-Defence* develop confidence, discipline, and resilience. Skating strengthens balance and coordination. Together, these sports foster perseverance, sportsmanship, and self-discipline.",
          image: "/assets/sports/pe-racquet-sports.jpg",
      },
      {
        title: "Specialized Disciplines",
        description:
          "Specialized sports like Swimming, Roller Skating, Taekwondo, and Shooting allow students to develop precision, discipline, and advanced motor control. These programs are led by trained coaches and provide structured pathways for skill progression, competitive exposure, and certification. Whether mastering balance, building strength, or learning focus under pressure, students gain confidence and resilience while excelling in unique athletic pursuits.",
        image: "/assets/sports/pe-specialized-disciplines.jpg",
      },
      {
        title: "Fitness & Well-being",
        description:
          "The Fitness and Well-being Programme focuses on strength and conditioning, mobility, flexibility, balance, and mindfulness. Through functional fitness, guided movement, breathwork, and recovery practices, students build stamina, body awareness, mental clarity, and emotional regulation for lifelong well-being.",
          image: "/assets/sports/pe-wellness-modules.jpg",
      },
    ],
  },
  {
    slug: "digital-literacy",
    title: "Technology & Innovation",
    tagline: "Innovation Hub — where imagination transforms into innovation.",
    cardDescription:
      "Innovation Hub — a creative playground for thinkers, tinkerers, and trailblazers to code, build, and innovate.",
    intro:
      "Innovation Hub is where curiosity meets creativity, and ideas come alive through hands-on exploration and design thinking.\n\nA creative playground for thinkers, tinkerers, and trailblazers of tomorrow, this dedicated learning space gives students the freedom to explore, experiment, and innovate. Equipped with interactive flat panels, robotics kits, a 3D printer, design workstations, and audio-visual studios, it provides an authentic setting where learning moves from theory to creation.\n\nOur skill-based digital curriculum is designed to nurture curiosity, creativity, and confidence through real-world applications of technology. From the early grades, students begin their journey with foundational ICT concepts and progressively advance into specialised domains such as Coding, App Development, Artificial Intelligence, Robotics, Animation, Audio Engineering, and Graphic Design.\n\nBeyond technical fluency, the programme emphasises digital citizenship, ethical technology use, and real-world problem-solving. Students are encouraged to explore how technology can make a positive difference — from building assistive apps for their communities to designing awareness campaigns on sustainability or digital well-being.\n\nFrom consumers to creators at Khaitan, children don't just learn the future, they build it.",
    sections: [],
    highlights: [],
    heroImage: "/assets/academics/technology-innovation.jpg",
    heroBanner: "/assets/digital-literacy/hero.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
    introHeading: "Technology & Innovation",
    learningHeading: "Innovation in Motion: Turning Curiosity Into Real Innovation",
    learningSubtitle:
      "Hover over each domain to see how students move from using technology to creating with it.",
    leadersHeading: "Our Leaders Speak",
    leader: {
      name: "Monika Sharma",
      designation: "Associate Director – Technology & Innovation",
      organisation: "Khaitan Education Centre",
      image: "/assets/leaders/monika_kec.png",
      message:
        "The Department of Digital Learning & Innovation at Khaitan is transforming how students engage with technology. TechZone is more than a lab; it's a thinking space where curiosity becomes problem-solving and learners move from merely consuming technology to creating it. Rooted in Design Thinking, every learning journey begins with empathy, observation, and questioning. Students do not memorize tools; they identify real problems, ideate solutions, prototype, and iterate just like real-world innovators.\n\nOur focus goes beyond teaching concepts and skills; we embed them into hands-on, purpose-driven projects. Whether students are building sensor-based robots, developing AI chatbots, designing brand identities, producing multi-track audio, or coding apps that solve daily challenges, they apply computational thinking to create tangible outcomes. This approach ensures that every learner evolves from a passive user to an active creator someone who understands how technology works, why it works, and how it can be redesigned to improve lives. At Khaitan, innovation is not an extracurricular activity; it is a mindset we cultivate.",
    },
    mentorsHeading: "Mentors Behind the Makers",
    mentorsSubtitle:
      "The catalysts who turn ideas into innovations and learners into future-ready creators.",
    gainsHeading: "What Students Gain Through Technology & Innovation",
    gainsSubtitle:
      "Students gain real-world skills, a maker mindset, and the confidence to create solutions — not just consume technology.",
    gains: [
      {
        title: "Future-Ready Skills",
        image: "/assets/icons/innov-gain-future-ready.png",
        description:
          "Students learn coding, AI, robotics, and digital design, equipping them with skills aligned to emerging careers and global technology trends.",
      },
      {
        title: "Creative Confidence",
        image: "/assets/icons/innov-gain-creative-confidence.png",
        description:
          "From animations to apps and audio projects, learners express ideas fearlessly, experiment with tools, and discover their unique digital identities.",
      },
      {
        title: "Problem-Solving Mindset",
        image: "/assets/icons/innov-gain-problem-solving.png",
        description:
          "Design Thinking helps students empathise, ideate, prototype, and iterate — turning challenges into solutions using logic, innovation, and technology.",
      },
      {
        title: "Real-World Application",
        image: "/assets/icons/innov-gain-real-world.png",
        description:
          "Projects go beyond theory; students build apps, robots, digital art, and engineered audio outputs that serve real users and solve authentic problems.",
      },
    ],
    showTestimonials: true,
    studentVoices: DIGITAL_LITERACY_VOICES,
    gallerySlides: [
      {
        caption: "Inside the Innovation Hub — where ideas take shape.",
        image: "/assets/digital-literacy/innovation-hub.jpg",
      },
      {
        caption: "Robotics builds — from first circuit to working machine.",
        image: "/assets/digital-literacy/robotics-builds-final.jpg",
      },
      {
        caption: "Coding sessions that turn logic into living projects.",
        image: "/assets/digital-literacy/coding-sessions.jpg",
      },
      {
        caption: "The audio studio — recording, mixing, producing.",
        image: "/assets/digital-literacy/audio-studio.jpg",
      },
      {
        caption: "Design workstations where imagination becomes visual.",
        image: "/assets/digital-literacy/design-workstations-final.jpg",
      },
      {
        caption: "Bringing Ideas to Life, Frame by Frame.",
        image: "/assets/digital-literacy/animation-frame-by-frame.jpg",
      },
    ],
    mediaCards: [
      {
        title: "Coding",
        image: "/assets/digital-literacy/coding.jpg",
        description:
          "Students learn logic, sequencing, and problem-solving while writing real programs. Coding helps them think like creators — designing solutions, building applications, and understanding how technology works behind the scenes.",
      },
      {
        title: "App Development",
        image: "/assets/digital-literacy/app-development.jpg",
        description:
          "Learners design mobile apps from idea to prototype using intuitive tools. They solve real problems, explore UI/UX basics, and create functional apps ready for testing and use.",
      },
      {
        title: "Artificial Intelligence",
        image: "/assets/digital-literacy/artificial-intelligence.jpg",
        description:
          "Students are introduced to AI concepts like machine learning, image recognition, and chatbots. They experiment with real-world tools and understand how intelligent systems think, predict, and act.",
      },
      {
        title: "Robotics",
        image: "/assets/digital-literacy/robotics.jpg",
        description:
          "Through hands-on building and programming, students bring machines to life. Robotics develops an engineering mindset, teamwork, and innovation — transforming imagination into functioning robots that respond and move.",
      },
      {
        title: "Animation",
        image: "/assets/digital-literacy/animation.jpg",
        description:
          "Students blend art and technology to create digital characters, stories, and motion graphics. Animation nurtures creativity, visual storytelling, and design thinking while turning ideas into dynamic visuals.",
      },
      {
        title: "Audio Engineering",
        image: "/assets/digital-literacy/audio-engineering.jpg",
        description:
          "Learners explore sound recording, editing, and music production using professional tools. They experiment with effects, voice modulation, and mixing — turning raw audio into powerful, polished outcomes.",
      },
      {
        title: "Graphic Design",
        image: "/assets/digital-literacy/graphic-design.jpg",
        description:
          "Students learn visual communication through colour, typography, and layout. Using digital tools, they design posters, logos, and brand elements that express ideas with clarity and aesthetic impact.",
      },
      {
        title: "ICT",
        image: "/assets/digital-literacy/ict.jpg",
        description:
          "ICT at Khaitan builds confident, responsible digital users from the early years. Beginning with basic computer operations and safe online habits in the primary grades, students gradually advance to typing skills, productivity tools, coding fundamentals, and creative digital projects. By Grade 8, they are not just using technology; they are applying it to think critically, present ideas, analyse information, and solve real-life problems.",
      },
    ],
  },
  {
    // Placeholder page — real content and photos pending from the school.
    slug: "inclusion-every-child-belongs",
    title: "Inclusion- Every Child Belongs ",
    tagline: "Inclusion- Every Child Belongs  ",
    cardDescription:
      "We celebrate every learner for who they are, creating a space where every child feels seen, heard, supported and empowered to thrive.",
      intro:
      "We celebrate every learner for who they are, creating a space where every child feels seen, heard, supported and empowered to thrive.",
       sections: [
  
    ],
    highlights: [],
    heroImage: "/assets/academics/inclusion.jpg",
    // Same photograph in the hero. `heroImage` alone is only the card image and
    // the video poster, so without this the banner stayed a video placeholder.
    heroBanner: "/assets/academics/inclusion.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
  },
  {
    slug: "special-education",
    title: "Well-being & Counselling",
    // Written up at /wellbeing rather than under /academics.
    href: "/wellbeing",
    tagline: "",
    cardDescription:
      "Nurturing, individualized support for students with diverse learning needs in an inclusive environment.",
    intro:
      "Karuna School – The Khaitan Legacy of Inclusive Education: A safe, inclusive, and joyful learning space where every child feels respected, inspired, and loved for who they are.\n\nAs a proud part of the Khaitan legacy, Karuna is a specialized learning space that celebrates diversity and champions potential. From occupational and behavioural therapy to creative arts, sports, and cultural experiences, every program is designed to build confidence, communication, and essential life skills.\n\nDesigned for children with Autism, ADHD, Dyslexia, and other learning differences, it offers a nurturing ecosystem that blends compassion, expertise, and innovation.\n\nWith a student–teacher ratio of 1:7, a team of passionate and highly skilled special educators, therapists, and counsellors combine academics with therapies, life skills, and emotional development.\n\nAt Karuna, we believe every child is exceptional; not in spite of their differences, but because of them.",
    sections: [],
    highlights: [],
    heroImage: "/assets/academics/well-being.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
  },
 
];



/** Hover copy for the three wing cards — shared by the home page and the
 *  Learning Programmes section so both reveal exactly the same text. */
export const WING_HOVER_CONTENT: Record<
  string,
  { description: string; points: string[] }
> = {
  "foundation-school": {
    description:
      "The early years, where curiosity is nurtured through play, inquiry and a balanced literacy programme.",
    points: [
      "Play and inquiry based",
      "Balanced literacy programme",
      "Strong early numeracy",
    ],
  },
  "junior-school": {
    description:
      "Learners build confidence and independence through project-based, real-world learning.",
    points: [
      "Project-based learning",
      "Innovation Hub from Class III",
      "Reading and research skills",
    ],
  },
  "senior-school": {
    description:
      "Critical thinking, collaboration and character, preparing students for the years ahead.",
    points: [
      "Critical thinking",
      "Collaborative projects",
      "Future-ready skills",
    ],
  },
};

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export const WINGS_PROGRAMS = PROGRAMS.filter((p) => p.group === "wings");
export const PROGRAM_SECTIONS = PROGRAMS.filter((p) => p.group === "program");
