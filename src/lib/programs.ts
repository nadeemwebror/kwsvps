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
  /** Heading for the intro section on wing pages (e.g. "What Makes Our Preparatory Years Special?") */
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
  /** Heading for the head/leaders message section on program pages (e.g. "Our Leaders Speak") */
  leadersHeading?: string;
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

export const PROGRAMS: Program[] = [
  // ————————————————————————— Wings of Learning —————————————————————————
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
    gallery: [
      "/assets/bhoomi_poojan.jpg",
      "/assets/christmas1.jpg",
      "/assets/openday7.jpg",
      "/assets/orientationthumb-min.png",
    ],
    group: "wings",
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
        title: "Creativo",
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
    slug: "preparatory-school",
    title: "Preparatory School",
    tagline: "Where Ideas Come Alive",
    cardDescription:
      "Building strong foundations for thinking, communicating, and creating with confidence.",
    intro:
      "The Preparatory Years builds upon early learning through inquiry-based and integrated experiences. Learners engage in conceptual understanding, critical thinking, and collaboration across disciplines, reflecting the NCF's focus on competency-based learning. Guided exploration, reflection, and meaningful projects help students develop agency, responsibility, and the joy of connecting learning with real life.",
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
    introHeading: "What Makes Our Preparatory Years Special?",
    wingBlocks: [
      {
        paragraphs: [
          "The preparatory years play a pivotal role in a child's formative journey, deeply influencing their cognitive and emotional growth. At KWS, our aim is to guide students towards becoming independent, self-directed learners.",
        ],
      },
      {
        heading: "Learning that connects to the real world",
        paragraphs: [
          "Building on their existing skills and dispositions, we employ pedagogical strategies such as the Balanced Literacy approach for literacy, the CPA (Concrete-Pictorial-Abstract) method for numeracy, and an amalgamation of inquiry-based and project-based learning for Sciences and Social Sciences.",
          "Parallel to academic pursuits, we emphasize physical-motor training, social-emotional development and the honing of 21st-century life skills like creativity and critical thinking, all via engaging multisensory programs. At KWS, the Preparatory stage is thoroughly experiential. We prioritize real-world connections, tethering classroom instruction to practical, real-life scenarios. Our curated daily schedule ensures a holistic and well-rounded educational experience, priming students for both ongoing academic success and profound personal growth.",
        ],
      },
      {
        heading: "Inside the Preparatory School",
        subheading:
          "Project-based, real-world learning that builds confidence and independence.",
        lists: [
          {
            title: "How we teach in the Preparatory years",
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
      {
        heading: "The learning domains",
        subheading:
          "Six connected domains shape the preparatory day, each one experiential and rooted in real-world connections.",
        features: [
          {
            title: "Literacy",
            description:
              "The literacy program develops children's ability to understand and use language to interact effectively, express themselves creatively and communicate confidently. Structured activities across listening, speaking, reading and writing develop aural and visual memory and consolidate ideas across the curriculum.",
          },
          {
            title: "The world around us",
            description:
              "This domain helps children explore concepts of sciences and social sciences and build their own understanding of the world. Through experiential and inquiry-based learning, children appreciate the beauty and wonder of the world and become aware of themselves, other places, cultures and the world at large.",
          },
          {
            title: "Numeracy",
            description:
              "Numeracy involves children in mathematical processes like exploring and investigating, doing and observing, talking and listening, questioning and reflecting, and reading and recording. This life skill is applied to daily tasks like planning time, handling money, managing budgets and organizing homes.",
          },
          {
            title: "Creative Arts and Technology",
            description:
              "Creative arts and technology foster creativity and digital literacy, letting children express ideas, emotions and perceptions through visuals, sound, drama, dance and digital platforms. The curriculum helps children discover their individuality, nurture their imagination, and develop artistic, musical and kinesthetic abilities alongside ICT competence.",
          },
          {
            title: "Physical Education and Sports",
            description:
              "Physical education helps children understand the importance of activity and the relationship between physical activity and a healthy body and mind. A robust curriculum develops fundamental movement skills like body management, coordination and locomotion, along with self-confidence, responsibility, fairness, working with others and leadership.",
          },
          {
            title: "Social Emotional Ethical Learning",
            description:
              "The SEE Learning program focuses on children's emotional and moral development, helping them become personally, emotionally and socially effective. Through mindful activities children become aware of their own emotions, attitudes and values, gain insights into society and environment, and learn to manage relationships and their place in the community.",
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
      "In the Preparatory Years, learners move beyond exploration to develop conceptual understanding, critical thinking, and meaningful connections with the real world.",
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
    slug: "middle-school",
    title: "Middle School",
    tagline: "Curiosity Meets Capability",
    cardDescription:
      "Nurturing independent thinkers who question, create, and lead with empathy.",
    intro:
      "The Middle Years nurtures independent, analytical, and compassionate thinkers. In alignment with the NEP's vision of multidisciplinary and experiential learning, this stage emphasizes skill integration, communication, digital literacy, and problem-solving. Through inquiry cycles, collaborative projects, and reflection, learners build the confidence and empathy needed to navigate complexity with purpose.",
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
    introHeading: "What Makes Our Middle Years Special?",
    wingBlocks: [
      {
        paragraphs: [
          "Middle school at KWS offers a broad curriculum, with Project-Based Learning as a cornerstone pedagogical tool that engages students in deep learning built around real-world problems.",
        ],
      },
      {
        heading: "Learning through Project-Based Learning",
        paragraphs: [
          "Project-Based Learning (PBL) actively engages students in deep learning by crafting activities centered on real-world problems. This teaching method leverages complex, real-world issues as a means to promote student understanding of concepts and principles, rather than relying solely on direct presentation of facts and concepts.",
        ],
      },
      {
        heading: "Inside the Middle School",
        subheading:
          "Critical thinking, collaboration and character in the middle years.",
      },
      {
        heading: "Where our young adolescents are nurtured",
        paragraphs: [
          "At KWS our young adolescents are nurtured in a caring environment where teachers, mentors and other adults work with them to help fulfil their potential. This means supporting students both inside and outside the classroom by helping them develop their sense of self-discipline and confidence. By taking responsibility for their schoolwork and working with adult leaders, students learn how to become more independent and self-reliant with their education and everyday life. In doing so, they learn in dynamic ways and develop important life skills.",
          "Projects also help build habits of mind and work, and personal qualities such as perseverance, growth mindset and compassion, based on what teachers, schools, parents and communities value.",
        ],
      },
      {
        heading: "Courses and spaces that spark innovation",
        paragraphs: [
          "Numerous course options help develop our adolescents' sense of innovation, while our Makerspace Lab gives learners a space to work on projects with their hands. Students are encouraged to collaborate with their peers, develop critical thinking skills and approach their learning in more creative ways.",
        ],
        lists: [
          {
            items: [
              "Science",
              "Robotics",
              "Visual and Performing Arts",
              "Makerspace Lab, a place to build projects by hand",
            ],
          },
        ],
      },
      {
        heading: "A glimpse of the middle years",
        subheading:
          "Project-Based Learning comes alive across the lab, the studio, the stage and the field.",
        tiles: [
          {
            title: "In the science lab",
            description:
              "Hands-on investigation brings science to life, one of the course options that develop our adolescents' sense of innovation.",
          },
          {
            title: "On the stage",
            description:
              "The visual and performing arts give our young adolescents the confidence to express themselves before an audience.",
          },
          {
            title: "On the field",
            description:
              "Time on the sports field builds teamwork, discipline and the resolve to push through and persist.",
          },
          {
            title: "Hands-on in visual art",
            description:
              "In the studio, learners shape their ideas with their hands and grow their understanding of different mediums.",
          },
          {
            title: "Presenting their work",
            description:
              "Presenting and public speaking help students become more independent and self-reliant learners.",
          },
          {
            title: "Learning outdoors",
            description:
              "Learning moves beyond four walls, connecting classroom ideas to real-world contexts and reflection.",
          },
        ],
      },
      {
        heading: "Core competencies",
        paragraphs: [
          "Apart from learning in a supportive environment that nurtures their sense of self-sufficiency and responsibility, our young adolescents also learn in ways that challenge them and help cultivate a greater sense of creativity. Project-Based Learning is the high point of the curriculum in the middle years, lending an opportunity to learn through a multidisciplinary approach and to make real-world connections.",
        ],
      },
    ],
    mentorsHeading: "Mentors Who Inspire Confidence",
    mentorsSubtitle:
      "In Grades 6 to 8, our educators guide students through a crucial stage of transition—encouraging self-expression, building academic strength, and nurturing emotional resilience.",
    slideshow: [
      { caption: "Learning Beyond Classrooms" },
      { caption: "Building Responsible Citizens" },
      { caption: "Morning Assemblies, Meaningful Beginnings" },
      { caption: "Strengthening socio-emotional skills." },
      { caption: "Expert-led Cyber Safety Sessions" },
      { caption: "Inter-House Chess Competition" },
      { caption: "Celebrating Every Achiever" },
      { caption: "Giving Back to Society" },
      { caption: "Innovation Begins With Imagination" },
      { caption: "Project Based Learning" },
    ],
    learningHeading: "Learning Designed for Insight",
    learningSubtitle:
      "At Khaitan, our Middle Wing learning ecosystem strengthens critical thinking, independence, and perspective through inquiry, collaboration, and real-world application.",
    curriculum: [
      {
        title: "Gifted and Talented Programme",
        description:
          "We create space for advanced learners to grow. Our Gifted and Talented Programs challenge students who are ready for more, combining personalised mentoring with inquiry-based learning. The Aryabhatta Program builds deeper math skills and prepares students for top competitions. The Praveen Program supports Olympiad and national-level aspirants with focused assignments and self-paced learning that strengthens core concepts.",
      },
      {
        title: "Project-Based Learning",
        description:
          "Our Middle School students dive into real-world challenges, work together in teams, and create meaningful solutions. Through PBL, they build problem-solving skills, collaborate confidently, and grow as young leaders all while making learning exciting and purposeful.",
      },
      {
        title: "STEM, Technology and Innovation",
        description:
          "Technology & Innovation fuel creative problem-solving and purposeful making. Students explore coding, robotics, animation, AI, graphic design, and audio engineering through hands-on experiences. Design Thinking sits at the heart of our curriculum, empowering learners to ideate, prototype, and innovate with confidence.",
      },
      {
        title: "Reading and Literary Engagement",
        description:
          "Our mornings begin with Drop Everything and Read, a quiet 30-minute ritual where students and teachers read together. Children bring their favourite books from home or pick novels from the school library, nurturing a joyful habit of independent reading and literary exploration.",
      },
      {
        title: "Bagless Days",
        description:
          "Skill enrichment in Middle School focuses on developing essential life and academic skills through problem-solving tasks, collaborative learning, creative activities, and leadership experiences. Students strengthen critical thinking, communication, and social-emotional skills while engaging in hands-on, inquiry-based activities. This program helps them become confident, responsible, and future-ready learners equipped to navigate real-world challenges.",
      },
      {
        title: "Student Leadership & Voice",
        description:
          "Leadership is more than a title—it's a mindset. Our Student Leadership Program empowers every learner to discover their voice, take initiative, and create positive change within the school and beyond. Interactive leadership camps, workshops, and mentorship sessions help them build confidence, empathy, and strategic thinking skills essential for success in life. By nurturing student voice and agency, we cultivate confident, compassionate, and future-ready leaders—young changemakers who lead with integrity, purpose, and heart.",
      },
      {
        title: "Visual and Performing Arts",
        description:
          "At KWS, the Visual and Performing Arts program is designed to nurture creativity, expression, and aesthetic understanding in every learner. Through a structured yet exploratory approach, students engage with a wide range of artistic domains, including drawing, painting, printmaking, sculpture, dance, drama, music and instruments. The Visual and Performing Arts program aims to cultivate artistic sensibility, cultural appreciation, and creative problem-solving.",
      },
      {
        title: "Physical Education",
        description:
          "From football and basketball to swimming, yoga, taekwondo, cricket, shooting, and more, children explore diverse sporting experiences that boost confidence and cultivate lifelong healthy habits.",
      },
      {
        title: "Vocational Education",
        description:
          "Equipping students with practical, hands-on skills for real-life challenges and early career exposure. Learning today is about discovering passions, building abilities, and preparing for life beyond textbooks. Students in Grades 6 to 8 will choose one CBSE-designed vocational course each year, gaining confidence through projects, real-world experiences, and guidance from our parent community of professionals. Each CBSE-certified course contributes to their academic credit score, recognizing both skill development and personal growth.",
      },
      {
        title: "Inclusive Education",
        description:
          "Ensuring inclusive education by catering to diverse learning needs with care and sensitivity. Specialised educators, targeted strategies, and individualised learning plans ensure that every student receives the support they need to succeed.",
      },
      {
        title: "Learning Beyond Classrooms",
        description:
          "KWS's Outbound Trips Program enriches learning by taking students to culturally and historically significant places. Guided activity booklets encourage inquiry and reflection, turning travel into powerful experiential learning. These trips build confidence, teamwork, responsibility, and global awareness. Through real-world exposure, students grow into curious, independent, and well-rounded learners.",
      },
      {
        title: "Financial Literacy",
        description:
          "Our Financial Literacy Program empowers students to understand how money works—earning, saving, investing, and spending wisely—thus builds financial confidence, critical thinking, and problem-solving skills, helping children see the impact of their decisions beyond the classroom.",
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
    gallery: [
      "/assets/sports_gallery1.jpg",
      "/assets/inaugurationceremony6.jpg",
      "/assets/kwsschoolup.jpg",
      "/assets/student-_led-_conference1-1.jpg",
    ],
    group: "wings",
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
          "Our senior curriculum balances genuine subject mastery with focused exam preparation. Data-driven learning strategies, research projects and critical inquiry push students to reason, analyse and connect ideas across disciplines, while integrated support for JEE, NEET, CUET and other national examinations keeps every aspiration within reach.",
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
              "360-degree career guidance and counselling",
              "Internships and real-world industry exposure",
              "Leadership, service and entrepreneurship opportunities",
            ],
          },
        ],
      },
      {
        heading: "Pillars of the senior years",
        subheading:
          "Six commitments shape how our senior students learn, choose and grow.",
        features: [
          {
            title: "Academic Rigour",
            description:
              "A challenging, well-structured curriculum and consistent academic support help students pursue their highest potential with discipline and purpose. This commitment is reflected in outstanding board results and genuine subject mastery that lasts well beyond the examination hall.",
          },
          {
            title: "Career Guidance and Counselling",
            description:
              "Aptitude assessments, career festivals, expert talks and personalised counselling engage students, parents and teachers in a continuous journey of discovery, empowering every learner to make confident, well-informed choices about the road ahead.",
          },
          {
            title: "Competitive Readiness",
            description:
              "Competitive exam preparation is woven seamlessly into the regular school schedule, equipping students to excel in IIT-JEE, NEET, CUET and other national-level examinations without compromising their holistic school experience.",
          },
          {
            title: "Mentorship and Well-being",
            description:
              "Every student is paired with a trained mentor who offers personalised guidance, emotional support and academic direction. Regular one-on-one conversations and progress check-ins make well-being a cornerstone of success through the most crucial years of school.",
          },
          {
            title: "Leadership and Service",
            description:
              "From student councils and TEDx to NCC drills, community service and entrepreneurship ventures, senior students learn to lead with integrity and give back with heart, growing into responsible citizens and changemakers.",
          },
          {
            title: "Real-World Exposure",
            description:
              "Internships, industry interactions and expert-led workshops let students experience real workplace environments, understand the skills their chosen fields demand, and reflect on their own strengths, interests and aspirations.",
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
      },
      {
        title: "Emotional Expression",
        description:
          "Provides a safe space to express, build empathy, and strengthen emotions.",
      },
      {
        title: "Collaboration & Teamwork",
        description:
          "Builds cooperation through group performances, shared projects.",
      },
      {
        title: "Confidence On & Off Stage",
        description:
          "Boosts self-esteem through presentation, performance, and visual storytelling.",
      },
    ],
    showTestimonials: true,
    slideshow: [
      { caption: "From sketch to expression - every stroke has a purpose." },
      { caption: "Kala Parv prep - art, effort, and endless imagination." },
      { caption: "Outdoor sketching - where real spaces become real subjects." },
      { caption: "Creating structures from simple materials — learning by doing." },
      { caption: "Kala Parv - where our campus turns into an open-air art gallery." },
      { caption: "From concept to installation - our students turn imagination into immersive art." },
      { caption: "Clay to character - imagination in 3D." },
      { caption: "Identity on canvas - where every silhouette tells a story." },
      { caption: "Creativity without walls." },
      { caption: "Learning the language of art - where every stroke carries meaning." },
      { caption: "Sculpting ideas into tangible form." },
      { caption: "Directed practice that refines technique and deepens artistic intent." },
      { caption: "Focused practice that strengthens foundational drawing skills." },
      { caption: "Collaborative projects that teach teamwork beyond the canvas." },
      { caption: "Sculpting ideas into reality." },
      { caption: "A gallery visit that opens minds and expands imagination." },
    ],
    mediaCards: [
      {
        title: "Drawing & Painting",
        description:
          "In Drawing and Painting, students build foundational art skills through pencil, charcoal, ink, watercolour, acrylics, and mixed media. They learn key techniques such as shading, blending, layering, perspective, and colour theory while developing observation and composition skills. This discipline encourages creativity, expression, and confidence as students explore both realistic and imaginative approaches to visual storytelling.",
      },
      {
        title: "Printmaking (Graphic Art)",
        description:
          "In Printmaking, students explore techniques such as linocut, woodcut, drypoint, monotype, and screen printing to create original artwork through carved or prepared surfaces. The process encourages experimentation with texture, repetition, and positive–negative space. Through hands-on practice, students develop precision, patience, design thinking, and confidence while experiencing the joy of creating multiple prints from their own handcrafted plates.",
      },
      {
        title: "Sculpture & Clay Modelling",
        description:
          "In Sculpture and Clay Modelling, students create three-dimensional artworks using clay, wire, plaster, paper pulp, and mixed media. They explore additive, subtractive, and constructive techniques through modelling, carving, assemblage, and mould-making. The process strengthens spatial understanding, tactile awareness, and craftsmanship, while encouraging imagination, problem-solving, and hands-on creative expression.",
      },
      {
        title: "Ceramic Pottery",
        description:
          "In Ceramic Pottery, students learn to shape functional and decorative clay forms through hand-building, slab work, and wheel throwing. They explore surface treatments such as slip decoration, sgraffito, and glazing to enhance texture and design. Pieces are then kiln-fired through bisque and glaze cycles, allowing students to experience the complete ceramic process. This discipline builds patience, precision, control over form, and an understanding of clay behaviour and glaze interaction resulting in meaningful, tactile, and expressive craftsmanship.",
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
  // {
  //   isHomeVisible: false,
  //   slug: "smart-classrooms",
  //   title: "Smart Classrooms",
  //   tagline: "Where Technology Meets Pedagogy",
  //   cardDescription:
  //     "Interactive technology and collaborative tools that make learning engaging, accessible, and dynamic.",
  //   intro:
  //     "Smart classrooms bring lessons to life through interactive technology, visual learning, and collaborative tools. Teachers use digital resources to present concepts clearly, encourage participation, and adapt learning experiences to suit different needs.",
  //   sections: [
  //     {
  //       heading: "Learning Comes Alive",
  //       body: "Interactive displays, rich media, and digital resources turn abstract concepts into vivid, memorable experiences. Lessons become more engaging, and every student can participate actively.",
  //     },
  //     {
  //       heading: "Personalised & Dynamic",
  //       body: "Technology helps teachers adapt to different learning styles and paces, keeping the focus on deep understanding and student growth in a modern, connected environment.",
  //     },
  //   ],
  //   highlights: [
  //     "Interactive displays and rich media",
  //     "Visual, engaging concept delivery",
  //     "Support for diverse learning styles",
  //     "A modern, connected environment",
  //   ],
  //   heroImage: "/assets/acadamicup1.jpg",
  //   gallery: [
  //     "/assets/acadamicup1.jpg",
  //     "/assets/learning_studios.jpg",
  //     "/assets/library-1-1.jpg",
  //     "/assets/infa2.jpg",
  //   ],
  //   group: "program",
  //   mediaCards: [
  //     {
  //       title: "Interactive Smart Screens",
  //       description:
  //         "Every classroom is equipped with interactive displays that turn abstract concepts into vivid experiences.",
  //     },
  //     {
  //       title: "Creativo — Foundation STEM Lab",
  //       description:
  //         "A discovery space for the youngest learners to explore, tinker, and wonder.",
  //     },
  //     {
  //       title: "Makerspace — Preparatory STEM Lab",
  //       description:
  //         "Design-and-build projects connect classroom concepts to real-world problem-solving.",
  //     },
  //     {
  //       title: "TechZone",
  //       description:
  //         "Coding, animation, AI, app development, robotics, audio engineering, and graphic design under one roof.",
  //     },
  //     {
  //       title: "Digital Resources",
  //       description:
  //         "Rich media and adaptive tools help teachers personalise learning for every pace and style.",
  //     },
  //     {
  //       title: "Connected Learning",
  //       description:
  //         "A modern, connected environment keeps collaboration at the heart of every lesson.",
  //     },
  //   ],
  // },
];



export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export const WINGS_PROGRAMS = PROGRAMS.filter((p) => p.group === "wings");
export const PROGRAM_SECTIONS = PROGRAMS.filter((p) => p.group === "program");
