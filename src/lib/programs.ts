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
  /** Images shown in the detail-page gallery */
  gallery: string[];
  /** Grouping used on the academics overview page */
  group: "wings" | "program";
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
  /** Captioned photo slideshow — placeholders until images are set */
  slideshow?: { caption: string; image?: string }[];
  /** Carousel shown in place of the gallery grid — placeholders until images are set */
  gallerySlides?: { caption: string; image?: string }[];
  /** Heading for the head/leaders message section on program pages (e.g. "Our Leaders Speak") */
  leadersHeading?: string;
  /** Message from the head of the program — falls back to a placeholder card */
  leader?: { name: string; designation: string; message: string; image?: string };
  /** Heading for the student-gains section on program pages */
  gainsHeading?: string;
  /** Subtitle line under the gains heading */
  gainsSubtitle?: string;
  /** Benefit tiles rendered under the gains heading */
  gains?: WingCurriculumItem[];
  /** Render the community voices/testimonials section */
  showTestimonials?: boolean;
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
    heroImage: "/assets/bhoomi_poojan.jpg",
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
              "Personal and Socio-Emotional Development",
              "Language and Communication",
              "Physical Health and Skills",
              "Critical Thinking",
              "Exploration",
            ],
          },
          {
            title: "Specialized areas",
            items: ["Literacy", "Numeracy", "World Awareness", "Arts and Design"],
          },
        ],
      },
      {
        heading: "Upper Foundation Programme (Grades 1 to 2)",
        paragraphs: [
          "KWS's Upper Foundation fosters an immersive learning experience through hands-on exploration. The curriculum centers on holistic language development, covering listening, speaking, reading and writing. Our mathematics module uses the CPA method, ensuring comprehensive understanding.",
          "Additionally, we emphasize arts and physical education, honing learners' creativity and physical capabilities, equipping them for their future learning journey.",
        ],
      },
    ],
    mentorsHeading: "Mentors Who Nurture With Heart",
    mentorsSubtitle:
      "At Khaitan, our Foundation Years are guided by trained early childhood educators who understand the unique needs of young learners. With warmth, patience, and expertise, they create safe, engaging spaces where children feel seen, heard, and supported.",
    slideshow: [
      { caption: "Little creators bringing their stories to life on screen" },
      { caption: "Every child shines on stage." },
      { caption: "Creativo: Where ideas take shape." },
      { caption: "Sportsmanship starts early at KWS." },
      { caption: "Foundational Literacy in Action" },
      { caption: "Every child is a star." },
      { caption: "Parents as partners in education." },
      { caption: "Learning through care." },
      { caption: "Empowering educators through hands-on training." },
      { caption: "When Teachers Become Storytellers" },
    ],
    learningHeading: "Learning Designed for Discovery",
    learningSubtitle:
      "At Khaitan, our Foundation Years learning spaces are thoughtfully crafted to spark curiosity, imagination, and joy.",
    curriculum: [
      {
        title: "Balanced Literacy Curriculum",
        description:
          "At its heart, Balanced Literacy Curriculum recognizes that the true purpose of language is to communicate ideas freely, express oneself with confidence, and connect meaningfully with others. Through read-alouds, shared reading, guided instruction, and independent practice children learn to think deeply, speak clearly and confidently, read with understanding, and write while discovering the joy of meaningful expressions.",
      },
      {
        title: "Numeracy",
        description:
          "At Khaitan, children build a real sense of numbers through exploration, play, and discovery. They count, sort, compare, and measure using objects from everyday life, making math a part of what they see and do. Gradually, ideas take shape; from concrete experiences to pictures and symbols; helping every child understand, not memorise, and see math as something they can enjoy and use with confidence.",
      },
      {
        title: "Value and Character Building",
        description:
          "At Khaitan, values are nurtured through everyday experiences; circle time, read-aloud, journaling, and reflection help children understand themselves and others. Each day offers moments to practise empathy, gratitude, and respect; shaping character from the inside out.",
      },
      {
        title: "Socio-Emotional Learning",
        description:
          "Socio-emotional learning is not an add-on at our school; it is at the very heart of our philosophy. Through conversations, stories, art, and play, children are gently guided to recognise, name, and express their emotions in safe, supportive spaces. Our dedicated Socio-emotional learning curriculum, inspired by global best practices, helps teachers design experiences that build self-awareness of managing and responding to emotions with care and understanding.",
      },
      {
        title: "Performing Arts",
        description:
          "Music, movement, and drama bring energy and emotion to learning in the early years. Integrated across the curriculum, children learn to listen, observe, and respond to one another through singing rhymes, storytelling, role play, or rhythm-based activities thus building language fluency, coordination, and confidence. Every performance, however small, becomes an act of courage; helping children discover their voice and the joy of sharing it with others.",
      },
      {
        title: "Visual Arts",
        description:
          "At Khaitan, art is used as the language through which children make sense of their world. Through drawing, painting, collage, and clay modelling they observe, imagine, and express ideas freely, build focus and confidence, and discover that creativity is about expression, not perfection.",
      },
      {
        title: "Physical Education",
        description:
          "Physical education in the early years is not just about movement; it is about building the foundation for a healthy body, a focused mind, and a confident self. Through structured play, guided movement, and joyful exploration children develop fine and gross motor skills and build stamina, coordination, and spatial awareness that prepare them for both learning and life.",
      },
      {
        title: "Inclusive Education",
        description:
          "Our team of special educators, counsellors, and therapists works closely with classroom teachers and parents to design Individualized Education Plans (IEPs) tailored to each child's unique learning profile, strengths, and developmental needs. Depending on the nature and intensity of the need, children receive in-class support, pull-out or full learning support, or targeted interventions such as one-on-one remediation, speech and language therapy, or occupational therapy. The goal is integration, not isolation.",
      },
      {
        title: "Play Based Learning",
        description:
          "At the Foundation Stage, play is not a break from learning; it is learning. In thoughtfully designed environments; both indoors and outdoors; children explore, build, imagine, and role-play developing essential skills in communication, problem-solving, and self-regulation while building strong social-emotional foundations.",
      },
      {
        title: "Parents as Partners",
        description:
          "Parents at Khaitan are not passive observers; they are active partners in their child's learning journey. Through workshops, showcases, and open communication, we build a shared understanding that helps every child learn, grow, and flourish.",
      },
      {
        title: "Khelo Room",
        description:
          "A joyful space designed on the principles of Reggio and Montessori based learning, it's a space where curiosity meets craftsmanship, and every child discovers the joy of turning 'I wonder' into 'I can.'",
      },
      {
        title: "Library",
        description:
          "The Khaitan library is a world of stories and discovery, with over 4,000 books across genres. From picture books and classics to science, art, and adventure it's where children read, imagine, question, and fall in love with words and builds a lifelong habit of joyful reading.",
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
    heroImage: "/assets/student-_led-_conference1-1.jpg",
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
        heading: "Learning that connects to the real world",
        paragraphs: [
          "Building on their existing skills and dispositions, we employ pedagogical strategies such as the Balanced Literacy approach for literacy, the CPA (Concrete-Pictorial-Abstract) method for numeracy, and an amalgamation of inquiry-based and project-based learning for Sciences and Social Sciences.",
          "Parallel to academic pursuits, we emphasize physical-motor training, social-emotional development and the honing of 21st-century life skills like creativity and critical thinking, all via engaging multisensory programs. At KWS, the Junior stage is thoroughly experiential. We prioritize real-world connections, tethering classroom instruction to practical, real-life scenarios. Our curated daily schedule ensures a holistic and well-rounded educational experience, priming students for both ongoing academic success and profound personal growth.",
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
    slideshow: [
      { caption: "Celebrating culture through music." },
      { caption: "Building numeracy through play." },
      { caption: "Project-based learning in action." },
      { caption: "Makerspace: a playground for problem-solvers." },
      { caption: "Class Assemblies: Learning Beyond Books" },
      { caption: "Research in Action" },
      { caption: "Fireless Cooking: Hands-on culinary" },
    ],
    learningHeading: "Learning Designed for Deeper Understanding",
    learningSubtitle:
      "In the Junior Years, learners move beyond exploration to develop conceptual understanding, critical thinking, and meaningful connections with the real world.",
    curriculum: [
      {
        title: "Balanced Literacy Curriculum",
        description:
          "As children transition from learning to read to reading to learn, they move from simple readers to engaging novels, explore rich texts that spark imagination and deepen understanding.",
      },
      {
        title: "Numeracy",
        description:
          "Learners move beyond numbers to explore patterns, relationships, and real-world applications of math. They reason, estimate, and problem-solve through hands-on tasks, projects, and games.",
      },
      {
        title: "Value and Character Building",
        description:
          "Children begin to understand values in action - through teamwork, classroom discussions, stories, and daily reflection. They learn to recognise feelings, make thoughtful choices.",
      },
      {
        title: "Socio-Emotional Learning",
        description:
          "Through Social Emotional Learning children continue to grow more aware of themselves and others as they begin to connect their emotions to real-life experiences.",
      },
      {
        title: "Performing Arts",
        description:
          "Through music, dance, theatre, and movement-based activities, learners explore rhythm, storytelling, and expression in age-appropriate ways.",
      },
      {
        title: "Visual Arts",
        description:
          "Visual Arts invite children to explore their creativity through drawing, painting, and simple sculpture work. Learners experiment with colours, shapes, textures, and materials.",
      },
      {
        title: "Physical Education",
        description:
          "Students begin to explore and choose the sports they love, discovering their interests and talents along the way. This growing sense of autonomy nurtures confidence.",
      },
      {
        title: "Inclusion",
        description:
          "Our Learning Support Programme offers just the right balance of care and challenge from in-class assistance and small-group sessions to focused remediation.",
      },
      {
        title: "Digital Learning",
        description:
          "Children explore storytelling through Scratch 3.0, experiment with graphic design, and learn the basics of app and game development using block-based programming.",
      },
      {
        title: "Project Based Learning",
        description:
          "Through inquiry and hands-on projects, they connect concepts from science, art, language and technology to make learning purposeful and relevant.",
      },
      {
        title: "STEM",
        description:
          "From simple circuits and models to creative prototypes, they learn to think like designers, innovators, and engineers.",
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
    heroImage: "/assets/sports_gallery1.jpg",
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
    slideshow: [
      { caption: "Exploring technology through practice and real skills." },
      { caption: "TEDx: A signature event that connects students with thought leaders." },
      { caption: "Campus visits that turn aspirations into informed choices." },
      { caption: "Experiments that make concepts stick." },
      { caption: "Model United Nations: where students learn diplomacy, debate, and informed perspectives." },
      { caption: "Where creativity meets love for the nation." },
      { caption: "Where reading becomes a habit." },
      { caption: "Service Before Self - serving meals to the less privileged with dignity and care." },
      { caption: "CPR Training: skills that save lives." },
      { caption: "Celebrating Excellence — recognising our toppers and trailblazers." },
    ],
    learningHeading: "Learning Designed for Purpose",
    learningSubtitle:
      "At Khaitan, our Senior Years empowers learners to pursue depth, make thoughtful choices, and shape a meaningful path toward life beyond school.",
    curriculum: [
      {
        title: "Academic Excellence",
        description:
          "We believe that true excellence nurtures confidence, self-belief, and a deep sense of achievement. At Senior School, excellence is not just about high score, it is the pursuit of one's highest potential with discipline, determination, and purpose. Through personalized mentoring, data-driven learning strategies, and consistent academic support, we empower students to aim higher and achieve more. This commitment to excellence is reflected in our outstanding board results and the remarkable success of our students in IIT, NEET, CUET, and other competitive examinations which is a testament to their hard work, perseverance, and the culture of high aspiration that defines KWS.",
      },
      {
        title: "SIDDHI – Our School Integrated Program (SIP)",
        description:
          "Our School Integrated Program (SIP) is a uniquely designed initiative that blends competitive exam preparation seamlessly into the regular school schedule. It offers a highly personalized learning pathway that equips students to excel in JEE, NEET, CUET and other national-level entrance examinations without compromising on their holistic school experience. The SIP ensures that learners are not only well-prepared for competitive success but also develops the discipline, resilience, and confidence to thrive in every challenge beyond school.",
      },
      {
        title: "Prerna: Guiding Every Learner's Journey",
        description:
          "Prerna, our Mentorship Program pairs each student with a trained mentor who provides personalized guidance, emotional support, and academic direction through the most crucial years of school. Led by teachers who have been meticulously trained in mentoring practices, the program creates a safe, nurturing space for students to reflect, set goals, and navigate the challenges of adolescence, expectations, and aspirations with confidence. Through regular one-on-one conversations, progress check-ins, and growth reflections, the mentor–mentee bond becomes a cornerstone of well-being and success.",
      },
      {
        title: "Margdarshan - Our Guidance and Counselling Program",
        description:
          "Our Guidance and Counselling Program, follows a 360-degree approach that engages students, parents, and teachers in helping each learner discover their strengths and aspirations. Through aptitude assessments, career festivals, expert talks, and personalised counselling, guidance becomes a continuous journey rather than a one-time intervention. Margdarshan empowers every student to make confident, well-informed choices, building the foundation for a purposeful and fulfilling future.",
      },
      {
        title: "Anubhav - Our Internship Program",
        description:
          "Anubhav our internship program embodies this belief by offering students meaningful opportunities to explore career pathways through hands-on internships and industry interactions. Through this program, students engage with professionals across diverse fields, attend expert-led workshops, and experience real workplace environments. These experiences help them understand the expectations, skills, and mindsets required in their chosen domains while reflecting on their own strengths, interests, and aspirations.",
      },
      {
        title: "Udyam: Creating the Changemakers of Tomorrow",
        description:
          "The Khaitan Entrepreneurship Program is a forward-thinking initiative that empowers students to think innovatively, act decisively, and lead with purpose. Through experiential projects, business simulations, and problem-solving challenges, students learn to transform ideas into impact. At its core, Udyam nurtures the entrepreneurial spirit that values creativity, ethics, and social responsibility. With mentorship from industry experts and opportunities to design and launch ventures, students gain the confidence to take risks, adapt, and persevere.",
      },
      {
        title: "Khaitan Old School Association (KOSA) - Forever Khaitanians",
        description:
          "The Khaitan Old School Association (KOSA) is a vibrant and ever-growing community that celebrates the enduring bond between the school and its alumni. KOSA serves as a bridge between the past and the present, where former students return as mentors, guest speakers, and collaborators, guiding current learners with their experience and wisdom. Through reunions, mentorship sessions, and outreach initiatives, KOSA members keep alive the legacy of learning, friendship, and purpose that defines the Khaitan journey. More than an association, KOSA is a family, rooted in shared memories and united by pride.",
      },
      {
        title: "Pravinya - Skills for Life, Confidence for the Future",
        description:
          "In alignment with the National Education Policy (NEP 2020) and the National Credit Framework (NCrF), our Vocational Education Program integrates skill development as a core part of the curriculum, ensuring every child gains real-world readiness from an early stage. Through diverse, hands-on modules spanning technology, entrepreneurship, design, culinary arts, health and wellness, robotics, and sustainable living, students explore their interests and discover potential career pathways. Expert-led workshops, project-based learning, and experiential training bridge classroom concepts with practical application, building creativity, problem-solving, and self-reliance.",
      },
      {
        title: "National Cadet Corps (NCC) – Discipline. Service. Leadership.",
        description:
          "The National Cadet Corps (NCC) is a proud platform that nurtures discipline, leadership, and a deep sense of patriotism among students. Through regular drills, leadership camps, adventure expeditions, and community service, students develop teamwork, resilience, and civic responsibility. Participation in parades, social initiatives, and national camps instills pride and a spirit of service. At KWS, the NCC is more than a co-curricular activity it's a journey that transforms young learners into responsible citizens and future leaders of the nation.",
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
    heroImage: "/assets/creativeup1.jpg",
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
    gallerySlides: [
      { caption: "From sketch to expression — every stroke has a purpose." },
      { caption: "Kala Parv — where our campus turns into an open-air art gallery." },
      { caption: "Clay to character — imagination in 3D." },
      { caption: "Sculpting ideas into tangible form." },
      { caption: "Collaborative projects that teach teamwork beyond the canvas." },
    ],
    mediaCards: [
      {
        title: "Art & Design",
        description:
          "Art and Design brings together drawing, painting, printmaking, and design thinking. Students build foundational skills through pencil, charcoal, ink, watercolour, acrylics, and mixed media, learning shading, blending, layering, perspective, and colour theory while developing observation and composition. Alongside this, techniques such as linocut, woodcut, drypoint, monotype, and screen printing let them experiment with texture, repetition, and positive–negative space. The discipline encourages creativity, precision, and confidence as students explore both realistic and imaginative approaches to visual storytelling.",
      },
      {
        title: "Pottery",
        description:
          "In Pottery, students learn to shape functional and decorative clay forms through hand-building, slab work, and wheel throwing. They explore surface treatments such as slip decoration, sgraffito, and glazing to enhance texture and design. Pieces are then kiln-fired through bisque and glaze cycles, allowing students to experience the complete ceramic process. This discipline builds patience, precision, control over form, and an understanding of clay behaviour and glaze interaction — resulting in meaningful, tactile, and expressive craftsmanship.",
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
    heroImage: "/assets/dance.jpg",
    gallery: [
      "/assets/dance.jpg",
      "/assets/amphitheatre.jpg",
      "/assets/christmas1.jpg",
      "/assets/inaugurationceremony6.jpg",
    ],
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
    gallerySlides: [
      { caption: "Every child shines on stage." },
      { caption: "Rehearsals that turn practice into performance." },
      { caption: "Classical traditions, kept alive by young dancers." },
      { caption: "Ensembles that teach listening as much as playing." },
      { caption: "Theatre — where confidence finds its voice." },
    ],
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
    tagline: "Fostering Excellence. Building Champions. Inspiring Lifelong Fitness.",
    cardDescription:
      "Strength, coordination, resilience, and sportsmanship built through games, practice, and healthy competition.",
    intro:
      "We see sports as a powerful medium to cultivate discipline, perseverance, empathy, and leadership; qualities essential for success in life. Through our dynamic and inclusive approach, we encourage participation, celebrate progress, and recognize potential at every stage of a child's journey. Our Khaitan Physical Education Program (K-PEP) embodies a structured, research-informed framework aligned with international standards and the National Education Policy (NEP). Designed to promote physical literacy, emotional well-being, and character development, K-PEP ensures that every child, regardless of skill or background, discovers the joy of movement, teamwork, and achievement. At KWS, we do not simply coach players; we develop champions; individuals who compete with integrity, collaborate with compassion, and celebrate every effort with pride.",
    sections: [],
    highlights: [],
    heroImage: "/assets/sports_new.jpg",
    gallery: [
      "/assets/sports_new.jpg",
      "/assets/sports_gallery1.jpg",
      "/assets/phsycalnew.jpg",
      "/assets/physicsup1.jpg",
    ],
    group: "program",
    classRange: "All Classes",
    introHeading: "Sports and Physical Education",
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
    gallerySlides: [
      { caption: "Sportsmanship starts early at KWS." },
      { caption: "Training that builds strength and stamina." },
      { caption: "Team play — strategy, trust, and teamwork." },
      { caption: "Inter-school meets that test every bit of preparation." },
      { caption: "Celebrating effort as much as every victory." },
    ],
    mediaCards: [
      {
        title: "Team Sports",
        description:
          "Football, basketball, and cricket offer students the thrill of team play while building coordination, strategy, and physical fitness. These sports strengthen teamwork, leadership, and confidence through practice, communication, and competitive spirit.",
      },
      {
        title: "Racquet Sports",
        description:
          "Racquet sports like Lawn Tennis, Table Tennis, and Badminton help students build agility, precision, and strategic thinking. Through friendly competition and structured practice, learners strengthen hand–eye coordination, reaction time, and discipline. These sports also encourage resilience, focus, and sportsmanship skills that benefit students both on the court and beyond.",
      },
      {
        title: "Specialized Disciplines",
        description:
          "Specialized sports like Swimming, Roller Skating, Taekwondo, and Shooting allow students to develop precision, discipline, and advanced motor control. These programs are led by trained coaches and provide structured pathways for skill progression, competitive exposure, and certification. Whether mastering balance, building strength, or learning focus under pressure, students gain confidence and resilience while excelling in unique athletic pursuits.",
      },
      {
        title: "Wellness Modules",
        description:
          "Our wellness modules help students build strength, flexibility, balance, and mindfulness. Through guided movement practices, rhythmic fitness, and breath control, learners develop body awareness, mental clarity, and emotional regulation. These modules promote healthy habits and confidence, supporting lifelong physical and mental well-being.",
      },
    ],
  },
  {
    slug: "digital-literacy",
    title: "Innovation",
    tagline: "Innovation Hub — where imagination transforms into innovation.",
    cardDescription:
      "Innovation Hub — a creative playground for thinkers, tinkerers, and trailblazers to code, build, and innovate.",
    intro:
      "Innovation Hub is where curiosity meets creativity, and ideas come alive through hands-on exploration and design thinking.\n\nA creative playground for thinkers, tinkerers, and trailblazers of tomorrow, this dedicated learning space gives students the freedom to explore, experiment, and innovate. Equipped with interactive flat panels, robotics kits, a 3D printer, design workstations, and audio-visual studios, it provides an authentic setting where learning moves from theory to creation.\n\nOur skill-based digital curriculum is designed to nurture curiosity, creativity, and confidence through real-world applications of technology. From the early grades, students begin their journey with foundational ICT concepts and progressively advance into specialised domains such as Coding, App Development, Artificial Intelligence, Robotics, Animation, Audio Engineering, and Graphic Design.\n\nBeyond technical fluency, the programme emphasises digital citizenship, ethical technology use, and real-world problem-solving. Students are encouraged to explore how technology can make a positive difference — from building assistive apps for their communities to designing awareness campaigns on sustainability or digital well-being.\n\nFrom consumers to creators at Khaitan, children don't just learn the future, they build it.",
    sections: [],
    highlights: [],
    heroImage: "/assets/technew.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
    introHeading: "Innovation",
    learningHeading: "Innovation in Motion: Turning Curiosity Into Real Innovation",
    learningSubtitle:
      "Hover over each domain to see how students move from using technology to creating with it.",
    leadersHeading: "Our Leaders Speak",
    leader: {
      name: "Monika Sharma",
      designation: "Associate Director – Technology & Innovation",
      image: "/assets/leaders/monika_kec.png",
      message:
        "The Department of Innovation at Khaitan is transforming how students engage with technology. The Innovation Hub is more than a lab; it's a thinking space where curiosity becomes problem-solving and learners move from merely consuming technology to creating it. Rooted in Design Thinking, every learning journey begins with empathy, observation, and questioning. Students do not memorise tools; they identify real problems, ideate solutions, prototype, and iterate — just like real-world innovators.\n\nOur focus goes beyond teaching concepts and skills; we embed them into hands-on, purpose-driven projects. Whether students are building sensor-based robots, developing AI chatbots, designing brand identities, producing multi-track audio, or coding apps that solve daily challenges, they apply computational thinking to create tangible outcomes. This approach ensures that every learner evolves from a passive user to an active creator — someone who understands how technology works, why it works, and how it can be redesigned to improve lives. At Khaitan, innovation is not an extracurricular activity; it is a mindset we cultivate.",
    },
    mentorsHeading: "Mentors Behind the Makers",
    mentorsSubtitle:
      "The catalysts who turn ideas into innovations and learners into future-ready creators.",
    gainsHeading: "What Students Gain Through Innovation",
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
    gallerySlides: [
      { caption: "Inside the Innovation Hub — where ideas take shape." },
      { caption: "Robotics builds — from first circuit to working machine." },
      { caption: "Coding sessions that turn logic into living projects." },
      { caption: "The audio studio — recording, mixing, producing." },
      { caption: "Design workstations where imagination becomes visual." },
    ],
    mediaCards: [
      {
        title: "Coding",
        image: "/assets/innov-coding.jpg",
        description:
          "Students learn logic, sequencing, and problem-solving while writing real programs. Coding helps them think like creators — designing solutions, building applications, and understanding how technology works behind the scenes.",
      },
      {
        title: "App Development",
        image: "/assets/innov-app-development.jpg",
        description:
          "Learners design mobile apps from idea to prototype using intuitive tools. They solve real problems, explore UI/UX basics, and create functional apps ready for testing and use.",
      },
      {
        title: "Artificial Intelligence",
        image: "/assets/innov-ai.jpg",
        description:
          "Students are introduced to AI concepts like machine learning, image recognition, and chatbots. They experiment with real-world tools and understand how intelligent systems think, predict, and act.",
      },
      {
        title: "Robotics",
        image: "/assets/innov-robotics.jpg",
        description:
          "Through hands-on building and programming, students bring machines to life. Robotics develops an engineering mindset, teamwork, and innovation — transforming imagination into functioning robots that respond and move.",
      },
      {
        title: "Animation",
        image: "/assets/innov-animation.jpg",
        description:
          "Students blend art and technology to create digital characters, stories, and motion graphics. Animation nurtures creativity, visual storytelling, and design thinking while turning ideas into dynamic visuals.",
      },
      {
        title: "Audio Engineering",
        image: "/assets/innov-audio-engineering.jpg",
        description:
          "Learners explore sound recording, editing, and music production using professional tools. They experiment with effects, voice modulation, and mixing — turning raw audio into powerful, polished outcomes.",
      },
      {
        title: "Graphic Design",
        image: "/assets/innov-graphic-design.jpg",
        description:
          "Students learn visual communication through colour, typography, and layout. Using digital tools, they design posters, logos, and brand elements that express ideas with clarity and aesthetic impact.",
      },
      {
        title: "ICT",
        image: "/assets/innov-ict.jpg",
        description:
          "ICT at Khaitan builds confident, responsible digital users from the early years. Beginning with basic computer operations and safe online habits in the primary grades, students gradually advance to typing skills, productivity tools, coding fundamentals, and creative digital projects. By Grade 8, they are not just using technology; they are applying it to think critically, present ideas, analyse information, and solve real-life problems.",
      },
    ],
  },
  {
    slug: "special-education",
    title: "Well-being",
    tagline: "",
    cardDescription:
      "Nurturing, individualized support for students with diverse learning needs in an inclusive environment.",
    intro:
      "Karuna School – The Khaitan Legacy of Inclusive Education: A safe, inclusive, and joyful learning space where every child feels respected, inspired, and loved for who they are.\n\nAs a proud part of the Khaitan legacy, Karuna is a specialized learning space that celebrates diversity and champions potential. From occupational and behavioural therapy to creative arts, sports, and cultural experiences, every program is designed to build confidence, communication, and essential life skills.\n\nDesigned for children with Autism, ADHD, Dyslexia, and other learning differences, it offers a nurturing ecosystem that blends compassion, expertise, and innovation.\n\nWith a student–teacher ratio of 1:7, a team of passionate and highly skilled special educators, therapists, and counsellors combine academics with therapies, life skills, and emotional development.\n\nAt Karuna, we believe every child is exceptional; not in spite of their differences, but because of them.",
    sections: [],
    highlights: [],
    heroImage: "/assets/emotionalup1.jpg",
    gallery: [],
    group: "program",
    classRange: "All Classes",
  },
  {
    // Placeholder page — real content and photos pending from the school.
    slug: "inclusion",
    title: "Inclusion",
    tagline: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    cardDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    sections: [
      {
        heading: "Lorem ipsum dolor sit amet",
        body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      },
      {
        heading: "Consectetur adipiscing elit",
        body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      },
    ],
    highlights: [],
    heroImage: PLACEHOLDER_IMAGE,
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
