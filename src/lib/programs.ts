export type Program = {
  slug: string;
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
  /** Images shown in the detail-page gallery */
  gallery: string[];
  /** Grouping used on the academics overview page */
  group: "wings" | "program";
};

export const PROGRAMS: Program[] = [
  // ————————————————————————— Wings of Learning —————————————————————————
  {
    slug: "foundation-school",
    title: "Foundation School",
    tagline: "Play. Wonder. Discover.",
    cardDescription:
      "The joyful beginning of lifelong learning — building early literacy, numeracy, and social skills through play-based exploration.",
    intro:
      "The Foundation Wing is the joyful beginning of lifelong learning. Through play, wonder, and discovery, our youngest learners build early literacy, numeracy, and social skills in a warm, secure environment that grows their language, motor skills, and confidence at their own pace.",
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
    heroImage: "/assets/bhoomi_poojan.jpg",
    gallery: [
      "/assets/bhoomi_poojan.jpg",
      "/assets/christmas1.jpg",
      "/assets/openday7.jpg",
      "/assets/orientationthumb-min.png",
    ],
    group: "wings",
  },
  {
    slug: "preparatory-school",
    title: "Preparatory School",
    tagline: "Where Ideas Come Alive",
    cardDescription:
      "Building strong foundations for thinking, communicating, and creating with confidence.",
    intro:
      "In the Preparatory School, ideas come alive. Learners build strong foundations for thinking, communicating, and creating with confidence through an engaging, inquiry-driven curriculum that keeps curiosity alive and makes learning meaningful.",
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
    heroImage: "/assets/student-_led-_conference1-1.jpg",
    gallery: [
      "/assets/student-_led-_conference1-1.jpg",
      "/assets/acadamicup1.jpg",
      "/assets/learning_studios.jpg",
      "/assets/library-1-1.jpg",
    ],
    group: "wings",
  },
  {
    slug: "middle-school",
    title: "Middle School",
    tagline: "Curiosity Meets Capability",
    cardDescription:
      "Nurturing independent thinkers who question, create, and lead with empathy.",
    intro:
      "In the Middle School, curiosity meets capability. We nurture independent thinkers who question, create, and lead with empathy — helping students take ownership of their learning and develop the critical skills they will need for the future.",
    sections: [
      {
        heading: "Deeper Understanding",
        body: "Subjects grow richer and more challenging, with an emphasis on reasoning, analysis, and connecting ideas across disciplines. Students are guided to become reflective, self-directed learners.",
      },
      {
        heading: "Leadership and Character",
        body: "Through student councils, clubs, and community initiatives, learners build leadership, empathy, and responsibility — growing into confident individuals with strong values.",
      },
    ],
    highlights: [
      "Critical thinking and analytical skills",
      "Cross-disciplinary, concept-based learning",
      "Leadership and life-skills development",
      "Guidance for academic self-direction",
    ],
    heroImage: "/assets/infa.jpg",
    gallery: [
      "/assets/infa.jpg",
      "/assets/infa2.jpg",
      "/assets/student-_led-_conference1-1.jpg",
      "/assets/physicsup1.jpg",
    ],
    group: "wings",
  },
  {
    slug: "senior-school",
    title: "Senior School",
    tagline: "Where Purpose Takes Flight",
    cardDescription:
      "Empowering young adults to think deeply, act responsibly, and shape their world.",
    intro:
      "In the Senior School, purpose takes flight. We empower young adults to think deeply, act responsibly, and shape their world — combining rigorous academics with personalised guidance and holistic development for higher education and life beyond school.",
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
    heroImage: "/assets/sports_gallery1.jpg",
    gallery: [
      "/assets/sports_gallery1.jpg",
      "/assets/inaugurationceremony6.jpg",
      "/assets/kwsschoolup.jpg",
      "/assets/student-_led-_conference1-1.jpg",
    ],
    group: "wings",
  },

  // ————————————————————————— Programs —————————————————————————
  {
    slug: "visual-arts",
    title: "Visual Arts",
    tagline: "See, Think, and Create Beyond Boundaries",
    cardDescription:
      "An immersive journey through painting, sculpture, ceramic-pottery, printmaking, and digital arts.",
    intro:
      "A vibrant, multidisciplinary space where creativity and reflection intersect. Our Department of Visual Arts, guided by professional art educators, offers students an immersive journey through painting, sculpture, ceramic-pottery, printmaking, and digital arts — supporting every learner's artistic voice through hands-on exploration, personal expression, and cross-disciplinary collaboration.",
    sections: [
      {
        heading: "Drawing & Painting",
        body: "Students develop foundational skills across a range of media while learning shading, blending, layering, perspective, and colour theory alongside observation and composition — building the confidence to create with intention.",
      },
      {
        heading: "Printmaking, Sculpture & Ceramics",
        body: "Learners explore printmaking through linocut, woodcut, drypoint, monotype, and screen printing; create three-dimensional work using modelling, carving, assemblage, and mould-making; and shape ceramics through hand-building and wheel throwing with slip decoration, sgraffito, and glazing.",
      },
      {
        heading: "Originality Over Imitation",
        body: "The department prioritises originality instead of copied work, transforming young artists into thoughtful creators ready to shape the world with imagination and vision. Regular exhibitions celebrate every student's artistic journey.",
      },
    ],
    highlights: [
      "Drawing, painting, and colour theory",
      "Printmaking — linocut, woodcut, screen printing",
      "Sculpture, clay modelling, and ceramic pottery",
      "Digital arts and an emphasis on originality",
    ],
    heroImage: "/assets/creativeup1.jpg",
    gallery: [
      "/assets/creativeup1.jpg",
      "/assets/creativenew.jpg",
      "/assets/aniup1.jpg",
      "/assets/amphitheatre.jpg",
    ],
    group: "program",
  },
  {
    slug: "performing-arts",
    title: "Performing Arts",
    tagline: "A Pathway to Identity, Confidence & Expression",
    cardDescription:
      "Music, dance, theatre, and movement — building confidence, discipline, and creative expression.",
    intro:
      "The Performing Arts Program is not just an extracurricular offering; it is an essential pathway to identity, confidence, and creative expression. By integrating music, dance, theatre, and movement into learning through structured skill-building, improvisation, stagecraft, and collaborative performances, students develop critical thinking, emotional intelligence, discipline, and performance confidence — regardless of background.",
    sections: [
      {
        heading: "Music — Vocal & Instrumental",
        body: "Hindustani Vocal training is rooted in classical Indian heritage, developing voice modulation, pitch, and emotional expression through ragas, taals, and traditional compositions. Western Vocal explores pop, rock, jazz, and blues, building technique, breath control, and stage presence — complemented by guitar, keyboard, tabla, percussion, and drums.",
      },
      {
        heading: "Dance & Theatre",
        body: "Bharatanatyam, one of India's oldest classical forms, blends movement, expression, and rhythm to tell powerful stories, while Kathak focuses on swift footwork, graceful spins, and expressive storytelling. Western Dance covers hip-hop, jazz, freestyle, and modern choreography, and Theatre builds collaboration, cultural awareness, and stagecraft.",
      },
    ],
    highlights: [
      "Hindustani and Western vocal training",
      "Bharatanatyam, Kathak, and Western dance",
      "Guitar, keyboard, tabla, percussion, and drums",
      "Theatre, improvisation, and stagecraft",
    ],
    heroImage: "/assets/dance.jpg",
    gallery: [
      "/assets/dance.jpg",
      "/assets/amphitheatre.jpg",
      "/assets/christmas1.jpg",
      "/assets/inaugurationceremony6.jpg",
    ],
    group: "program",
  },
  {
    slug: "sports",
    title: "Sports & Physical Education",
    tagline: "Building Champions On and Off the Field",
    cardDescription:
      "Strength, coordination, resilience, and sportsmanship built through games, practice, and healthy competition.",
    intro:
      "Physical education at KWS is designed to build strength, coordination, resilience, and sportsmanship across every age group. Students learn through guided practice, team games, mindful movement, and healthy competition.",
    sections: [
      {
        heading: "Movement for Every Child",
        body: "From foundational motor skills to specialised coaching, every learner discovers the joy of movement. A wide range of sports ensures there is something for everyone, whatever their ability.",
      },
      {
        heading: "Discipline and Team Spirit",
        body: "Team games and inter-house competitions develop discipline, focus, and collaboration. Students learn to win with grace and lose with dignity, growing as capable, balanced individuals.",
      },
    ],
    highlights: [
      "Structured, age-appropriate PE curriculum",
      "Team sports and individual disciplines",
      "Inter-house and inter-school competitions",
      "Focus on fitness, discipline, and teamwork",
    ],
    heroImage: "/assets/sports_new.jpg",
    gallery: [
      "/assets/sports_new.jpg",
      "/assets/sports_gallery1.jpg",
      "/assets/phsycalnew.jpg",
      "/assets/physicsup1.jpg",
    ],
    group: "program",
  },
  {
    slug: "digital-literacy",
    title: "Digital Literacy & Innovation",
    tagline: "Where Imagination Transforms Into Innovation",
    cardDescription:
      "TechZone — a creative playground for thinkers, tinkerers, and trailblazers to code, build, and innovate.",
    intro:
      "TechZone is where curiosity meets creativity, and ideas come alive through hands-on exploration and design thinking — a creative playground for thinkers, tinkerers, and trailblazers. Equipped with interactive flat panels, robotics kits, a 3D printer, design workstations, and audio-visual studios, it supports authentic learning that moves beyond theory to creation.",
    sections: [
      {
        heading: "A Skill-Based Digital Curriculum",
        body: "Students progress from foundational ICT concepts in the early grades to specialised domains including coding, app development, AI, robotics, animation, audio engineering, and graphic design. Beyond technical skills, the program emphasises digital citizenship, ethical technology use, and real-world problem-solving.",
      },
      {
        heading: "Code, Build & Innovate",
        body: "In Coding, students develop logic, sequencing, and problem-solving while writing real programs. Robotics builds an engineering mindset, teamwork, and innovation through hands-on building and programming. In Artificial Intelligence, learners explore machine learning, image recognition, and chatbots, while Design Thinking mirrors real-world innovation through empathy, observation, and iterative prototyping.",
      },
    ],
    highlights: [
      "Coding, app development, and computational thinking",
      "Robotics, 3D printing, and an engineering mindset",
      "AI, animation, and audio engineering",
      "Design thinking and digital citizenship",
    ],
    heroImage: "/assets/technew.jpg",
    gallery: [
      "/assets/technew.jpg",
      "/assets/technolgyup1.jpg",
      "/assets/technology_thumbnail.jpg",
      "/assets/learning_studios.jpg",
    ],
    group: "program",
  },
  {
    slug: "special-education",
    title: "Special Education Program",
    tagline: "Every Learner, Every Ability, Every Day",
    cardDescription:
      "Nurturing, individualized support for students with diverse learning needs in an inclusive environment.",
    intro:
      "The Special Education Program provides nurturing, individualized support for students with diverse learning needs. With compassionate educators, structured interventions, and a flexible learning approach, every child is encouraged to grow at their own pace.",
    sections: [
      {
        heading: "Individualized Support",
        body: "Tailored learning plans, one-on-one guidance, and adaptive strategies meet each learner where they are. Progress is celebrated in every form, building academic skills, life skills, and self-confidence.",
      },
      {
        heading: "An Inclusive Community",
        body: "The program creates an environment where every learner feels respected, supported, and capable of success — fostering empathy and understanding across the whole school community.",
      },
    ],
    highlights: [
      "Individualized education plans",
      "Compassionate, trained educators",
      "Structured interventions and therapies",
      "An inclusive, respectful environment",
    ],
    heroImage: "/assets/emotionalup1.jpg",
    gallery: [
      "/assets/emotionalup1.jpg",
      "/assets/emoinner1.jpg",
      "/assets/emotionnew.jpg",
      "/assets/citizennew.jpg",
    ],
    group: "program",
  },
  {
    slug: "smart-classrooms",
    title: "Smart Classrooms",
    tagline: "Where Technology Meets Pedagogy",
    cardDescription:
      "Interactive technology and collaborative tools that make learning engaging, accessible, and dynamic.",
    intro:
      "Smart classrooms bring lessons to life through interactive technology, visual learning, and collaborative tools. Teachers use digital resources to present concepts clearly, encourage participation, and adapt learning experiences to suit different needs.",
    sections: [
      {
        heading: "Learning Comes Alive",
        body: "Interactive displays, rich media, and digital resources turn abstract concepts into vivid, memorable experiences. Lessons become more engaging, and every student can participate actively.",
      },
      {
        heading: "Personalised & Dynamic",
        body: "Technology helps teachers adapt to different learning styles and paces, keeping the focus on deep understanding and student growth in a modern, connected environment.",
      },
    ],
    highlights: [
      "Interactive displays and rich media",
      "Visual, engaging concept delivery",
      "Support for diverse learning styles",
      "A modern, connected environment",
    ],
    heroImage: "/assets/acadamicup1.jpg",
    gallery: [
      "/assets/acadamicup1.jpg",
      "/assets/learning_studios.jpg",
      "/assets/library-1-1.jpg",
      "/assets/infa2.jpg",
    ],
    group: "program",
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export const WINGS_PROGRAMS = PROGRAMS.filter((p) => p.group === "wings");
export const PROGRAM_SECTIONS = PROGRAMS.filter((p) => p.group === "program");
