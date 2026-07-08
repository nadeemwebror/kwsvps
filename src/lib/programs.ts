export type WingCurriculumItem = {
  title: string;
  description: string;
  /** Optional photo path — the tile shows an image placeholder until set */
  image?: string;
};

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
  /** Optional hero video — when set, plays in the hero instead of heroImage */
  heroVideo?: string;
  /** Images shown in the detail-page gallery */
  gallery: string[];
  /** Grouping used on the academics overview page */
  group: "wings" | "program";
  /** Grade range shown on wing detail pages */
  gradeRange?: string;
  /** Heading above the wing curriculum grid */
  learningHeading?: string;
  /** Curriculum areas rendered as cards on wing detail pages */
  curriculum?: WingCurriculumItem[];
  /** Image-placeholder tiles with hover descriptions on program detail pages */
  mediaCards?: WingCurriculumItem[];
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
    gradeRange: "Nursery – Grade 1",
    learningHeading: "Learning Designed for Discovery",
    curriculum: [
      {
        title: "Balanced Literacy Curriculum",
        description:
          "Phonics, read-alouds, storytelling, and print-rich classrooms build strong early reading and writing habits at each child's own pace.",
      },
      {
        title: "Numeracy",
        description:
          "Hands-on materials, games, and everyday contexts help children see, touch, and talk about numbers before moving to abstract concepts.",
      },
      {
        title: "Value & Character Building",
        description:
          "Simple daily routines — sharing, turn-taking, gratitude circles — plant the seeds of kindness, honesty, and responsibility.",
      },
      {
        title: "Socio-Emotional Learning",
        description:
          "Children learn to name their feelings, listen to others, and resolve small conflicts with the gentle guidance of their teachers.",
      },
      {
        title: "Performing Arts",
        description:
          "Rhymes, music, movement, and role play give every child a joyful stage to express themselves and build early confidence.",
      },
      {
        title: "Visual Arts",
        description:
          "Painting, clay, collage, and craft develop fine motor skills, imagination, and pride in creating something of one's own.",
      },
      {
        title: "Physical Education",
        description:
          "Structured play, balance, and coordination activities build gross motor skills, fitness, and a lifelong love for movement.",
      },
      {
        title: "Inclusive Education",
        description:
          "Trained educators observe and support every learner, adapting activities so that each child feels seen, capable, and included.",
      },
      {
        title: "Play-Based Learning",
        description:
          "Sand and water tables, blocks, and role-play corners turn play into purposeful learning across every domain of development.",
      },
      {
        title: "Parents as Partners",
        description:
          "Regular communication, open classrooms, and family events make parents active partners in their child's earliest learning journey.",
      },
      {
        title: "Creativo — Foundation STEM Lab",
        description:
          "A dedicated maker space where our youngest learners tinker, build, and explore the first ideas of science and design.",
      },
      {
        title: "Library",
        description:
          "A warm, inviting reading corner with picture books and story sessions that make books a beloved part of every week.",
      },
    ],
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
    gradeRange: "Grades 2 – 5",
    learningHeading: "Learning Designed for Deeper Understanding",
    curriculum: [
      {
        title: "Balanced Literacy Curriculum",
        description:
          "Guided reading, writing workshops, and rich texts help students grow into fluent readers and confident, expressive writers.",
      },
      {
        title: "Numeracy",
        description:
          "Concept-first mathematics connects models and manipulatives to reasoning, so students understand the why behind every method.",
      },
      {
        title: "Value & Character Building",
        description:
          "Class charters, service projects, and reflection time help students practise respect, integrity, and accountability every day.",
      },
      {
        title: "Socio-Emotional Learning",
        description:
          "Circle time and mentoring conversations build self-awareness, empathy, and healthy friendships as students grow.",
      },
      {
        title: "Performing Arts",
        description:
          "Music, dance, and theatre classes develop rhythm, voice, and stage presence through regular practice and performances.",
      },
      {
        title: "Visual Arts",
        description:
          "Students explore drawing, painting, and craft techniques while learning to observe closely and express original ideas.",
      },
      {
        title: "Physical Education",
        description:
          "A structured PE programme introduces team games and individual sports, building fitness, discipline, and sportsmanship.",
      },
      {
        title: "Inclusion",
        description:
          "Individualised support and flexible strategies ensure that learners of every profile progress with confidence.",
      },
      {
        title: "Digital Learning",
        description:
          "Age-appropriate technology skills — from typing to safe searching — prepare students to be responsible digital citizens.",
      },
      {
        title: "Project-Based Learning",
        description:
          "Cross-subject projects let students investigate real questions, collaborate in teams, and present their findings.",
      },
      {
        title: "Parents as Partners",
        description:
          "Student-led conferences and regular updates keep families closely involved in each child's learning story.",
      },
      {
        title: "STEM & Makerspace",
        description:
          "A preparatory STEM lab where students design, build, and test — turning curiosity into hands-on problem-solving.",
      },
    ],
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
    gradeRange: "Grades 6 – 8",
    learningHeading: "Learning Designed for Insight",
    curriculum: [
      {
        title: "Gifted & Talented Programme",
        description:
          "Advanced learners are stretched with enrichment work, higher-order mathematics, and Olympiad preparation.",
      },
      {
        title: "Project-Based Learning",
        description:
          "Student teams take on real-world challenges, learning to research, plan, iterate, and lead together.",
      },
      {
        title: "STEM, Technology & Innovation",
        description:
          "Coding, robotics, and design thinking move students from consuming technology to creating with it.",
      },
      {
        title: "Reading & Literary Engagement",
        description:
          "Daily independent reading time and book discussions build strong reading habits and a rich vocabulary.",
      },
      {
        title: "Bagless Days",
        description:
          "Regular no-books days devoted to life skills, collaboration, and hands-on problem-solving beyond the syllabus.",
      },
      {
        title: "Student Leadership & Voice",
        description:
          "Councils, clubs, and camps give every learner real responsibility and a genuine say in school life.",
      },
      {
        title: "Visual & Performing Arts",
        description:
          "Drawing, dance, drama, and music deepen from exploration into technique, expression, and performance.",
      },
      {
        title: "Physical Education",
        description:
          "A wide menu of sports — from football to taekwondo — builds fitness, focus, and competitive spirit.",
      },
      {
        title: "Vocational Education",
        description:
          "CBSE-aligned skill courses introduce practical, career-linked learning from the middle years onward.",
      },
      {
        title: "Inclusive Education",
        description:
          "Specialised educators and individualised plans keep every learner supported through the middle-school transition.",
      },
      {
        title: "Learning Beyond Classrooms",
        description:
          "Educational trips and outbound programmes connect classroom concepts to culture, nature, and community.",
      },
      {
        title: "Financial Literacy",
        description:
          "Students learn budgeting, saving, and entrepreneurial thinking through age-appropriate, hands-on activities.",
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
    gradeRange: "Grades 9 – 12",
    learningHeading: "Learning Designed for Purpose",
    curriculum: [
      {
        title: "Academic Excellence",
        description:
          "Personalised mentoring and rigorous coursework prepare students for board examinations and competitive entrances alike.",
      },
      {
        title: "Integrated Exam Preparation",
        description:
          "Preparation for JEE, NEET, and CUET is woven into regular coursework, so students excel without duplicating effort.",
      },
      {
        title: "Mentorship Programme",
        description:
          "Every senior student is paired with a trained mentor for academic guidance and personal support through the crucial years.",
      },
      {
        title: "Career Guidance & Counselling",
        description:
          "Aptitude assessments, expert interactions, and one-on-one counselling give students a 360° view of their options.",
      },
      {
        title: "Internship Programme",
        description:
          "Real workplace exposure connects students with professionals across sectors, turning ambitions into informed choices.",
      },
      {
        title: "Entrepreneurship & Changemaking",
        description:
          "Students ideate, prototype, and pitch ventures — learning innovation, resilience, and social responsibility.",
      },
      {
        title: "Vocational Skills for Life",
        description:
          "NEP-aligned vocational courses across diverse domains build practical skills alongside academic depth.",
      },
      {
        title: "National Cadet Corps (NCC)",
        description:
          "NCC training develops discipline, leadership, and a spirit of service to the nation.",
      },
      {
        title: "Student Leadership",
        description:
          "Councils, house captaincies, and event ownership give seniors real leadership experience before they graduate.",
      },
      {
        title: "Financial Literacy",
        description:
          "Money management, investing basics, and entrepreneurial thinking prepare students for independent adult life.",
      },
      {
        title: "Learning Beyond Classrooms",
        description:
          "Outbound adventures and educational travel build independence, teamwork, and perspective.",
      },
      {
        title: "Inclusive Education",
        description:
          "Continued SEN support and flexible pathways ensure every senior learner finishes school strong.",
      },
    ],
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
    mediaCards: [
      {
        title: "Drawing & Painting",
        description:
          "Foundational skills in shading, blending, perspective, and colour theory build the confidence to create with intention.",
      },
      {
        title: "Sculpture",
        description:
          "Three-dimensional work through modelling, carving, assemblage, and mould-making develops spatial thinking and craft.",
      },
      {
        title: "Ceramics & Pottery",
        description:
          "Hand-building and wheel throwing, with slip decoration, sgraffito, and glazing, connect students to a timeless craft.",
      },
      {
        title: "Printmaking",
        description:
          "Linocut, woodcut, drypoint, monotype, and screen printing introduce students to the world of editioned art.",
      },
      {
        title: "Digital Arts",
        description:
          "Digital drawing and design tools extend each learner's artistic voice into contemporary media.",
      },
      {
        title: "Exhibitions",
        description:
          "Regular exhibitions and inter-school competitions celebrate every student's artistic journey.",
      },
    ],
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
    mediaCards: [
      {
        title: "Hindustani Vocal",
        description:
          "Classical voice training rooted in ragas, taals, and traditional compositions develops pitch, modulation, and expression.",
      },
      {
        title: "Western Vocal",
        description:
          "Pop, rock, jazz, and blues repertoire builds vocal technique, breath control, and stage presence.",
      },
      {
        title: "Bharatanatyam",
        description:
          "One of India's oldest classical dance forms — footwork, mudras, and expression combine to tell powerful stories.",
      },
      {
        title: "Kathak",
        description:
          "Swift footwork, graceful spins, and expressive storytelling bring this classical tradition alive.",
      },
      {
        title: "Western Dance",
        description:
          "Hip-hop, jazz, freestyle, and modern choreography build rhythm, fitness, and creative confidence.",
      },
      {
        title: "Guitar",
        description:
          "Melody, rhythm, and chord work across genres — from first strums to confident performance.",
      },
      {
        title: "Keyboard",
        description:
          "Western and contemporary styles grounded in music theory develop versatile young musicians.",
      },
      {
        title: "Tabla & Percussion",
        description:
          "Indian rhythm cycles and hand techniques build precision, timing, and a deep feel for taal.",
      },
      {
        title: "Drums",
        description:
          "Contemporary percussion develops timing, coordination, and the energy that anchors every band.",
      },
      {
        title: "Theatre",
        description:
          "Acting, improvisation, and character work build collaboration, cultural awareness, and stagecraft.",
      },
    ],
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
    mediaCards: [
      {
        title: "Cricket",
        description:
          "Structured coaching on well-maintained wickets and practice nets builds technique, patience, and team spirit.",
      },
      {
        title: "Football",
        description:
          "Professional coaching on full-size fields develops fitness, tactics, and the joy of the beautiful game.",
      },
      {
        title: "Skating",
        description:
          "Balance, speed, and agility training takes skaters from first glides to competitive confidence.",
      },
      {
        title: "Taekwondo",
        description:
          "Certified instructors build discipline, agility, and self-defence skills in a safe, structured setting.",
      },
      {
        title: "Lawn Tennis",
        description:
          "Court craft, footwork, and match play develop young players ready for competitive exposure.",
      },
      {
        title: "Basketball",
        description:
          "Fast-paced team play builds coordination, communication, and competitive character.",
      },
      {
        title: "Swimming",
        description:
          "A life skill taught with care — stroke technique, water safety, and stamina for every age group.",
      },
      {
        title: "Yoga",
        description:
          "Daily practice builds balance, flexibility, and mindfulness that lasts well beyond school.",
      },
      {
        title: "Table Tennis",
        description:
          "Quick reflexes, focus, and precision develop through regular practice and friendly competition.",
      },
      {
        title: "Athletics",
        description:
          "Track and field events build speed, strength, and the discipline of personal bests.",
      },
    ],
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
    mediaCards: [
      {
        title: "Coding",
        description:
          "Logic, sequencing, and problem-solving grow as students write real programs from the early grades onward.",
      },
      {
        title: "Robotics",
        description:
          "Hands-on building and programming develop an engineering mindset, teamwork, and innovation.",
      },
      {
        title: "Artificial Intelligence",
        description:
          "Machine learning, image recognition, and chatbots introduce learners to the technology shaping their future.",
      },
      {
        title: "Design Thinking",
        description:
          "Empathy, observation, and iterative prototyping mirror how real-world innovation happens.",
      },
      {
        title: "Animation & Graphic Design",
        description:
          "Visual storytelling tools turn imagination into polished digital creations.",
      },
      {
        title: "Audio Engineering",
        description:
          "Recording, mixing, and sound design give students a studio-grade creative outlet.",
      },
    ],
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
    mediaCards: [
      {
        title: "Individualized Education Plans",
        description:
          "Tailored learning plans meet each learner where they are and celebrate progress in every form.",
      },
      {
        title: "Therapies & Interventions",
        description:
          "Structured interventions with specialised educators and therapists support each child's growth.",
      },
      {
        title: "Life Skills",
        description:
          "Practical, everyday skills build independence, confidence, and self-esteem.",
      },
      {
        title: "Counselling & Emotional Support",
        description:
          "Caring counsellors nurture emotional well-being alongside academic development.",
      },
      {
        title: "Inclusive Classrooms",
        description:
          "Learners with diverse needs participate fully in school life, fostering empathy across the community.",
      },
      {
        title: "Parent Partnership",
        description:
          "Families and educators work hand in hand, reviewing progress and setting goals together.",
      },
    ],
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
    mediaCards: [
      {
        title: "Interactive Smart Screens",
        description:
          "Every classroom is equipped with interactive displays that turn abstract concepts into vivid experiences.",
      },
      {
        title: "Creativo — Foundation STEM Lab",
        description:
          "A discovery space for the youngest learners to explore, tinker, and wonder.",
      },
      {
        title: "Makerspace — Preparatory STEM Lab",
        description:
          "Design-and-build projects connect classroom concepts to real-world problem-solving.",
      },
      {
        title: "TechZone",
        description:
          "Coding, animation, AI, app development, robotics, audio engineering, and graphic design under one roof.",
      },
      {
        title: "Digital Resources",
        description:
          "Rich media and adaptive tools help teachers personalise learning for every pace and style.",
      },
      {
        title: "Connected Learning",
        description:
          "A modern, connected environment keeps collaboration at the heart of every lesson.",
      },
    ],
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export const WINGS_PROGRAMS = PROGRAMS.filter((p) => p.group === "wings");
export const PROGRAM_SECTIONS = PROGRAMS.filter((p) => p.group === "program");
