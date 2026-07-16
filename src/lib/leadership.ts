/* ------------------------------------------------------------------ */
/*  Leadership data — shared between the Leadership page (featured       */
/*  leaders + "All Leaders" button) and the All Leaders page (everyone). */
/*  Each entry is a name + title + photo. Senior leaders carry a full    */
/*  bio (shown in a popup on click) and are marked `featured`. Missing   */
/*  photos fall back to an initials placeholder.                         */
/* ------------------------------------------------------------------ */

export type Person = {
  name: string;
  role?: string;
  image: string;
  bio?: string[];
  
  /** Shown on the main Leadership page; everyone appears on All Leaders. */
  featured?: boolean;
  organization?: string;
};

export const people: Person[] = [
  {
    name: "Anirudh Khaitan",
    role: "Chairman",
    image: "/images/leadership/anirudh.png",
    featured: true,
    
    bio: [
      "Mr. Anirudh Khaitan is an educationist and entrepreneur with a deep commitment to building institutions that prepare young people for a rapidly changing world. As the Chairman of Khaitan Public School and Khaitan World School, he has been actively involved in shaping the vision, culture, and long-term development of the schools.",
      "With a strong belief that education must go beyond academic achievement, Mr. Khaitan focuses on creating learning environments that nurture curiosity, character, and global awareness. Under his leadership, the schools emphasize strong academic foundations, innovative teaching practices, and the holistic development of students through sports, arts, leadership, and experiential learning.",
      "Mr. Khaitan also serves as the President of the Khushi Foundation, a non-profit initiative committed to improving educational opportunities for children in government schools. Through the foundation, he has supported initiatives aimed at enhancing learning environments, strengthening foundational education, and expanding access to quality educational resources for underserved communities.",
      "With over a decade of experience in institutional development and strategic leadership, Mr. Khaitan works closely with educators, administrators, and parents to ensure that the schools continuously evolve with the changing needs of students and the future of education. He is particularly interested in leveraging technology and data-driven approaches to improve personalized learning and educational outcomes.",
      "Through his work in both education and social impact, Mr. Khaitan remains committed to the belief that schools play a transformative role in society by developing confident, responsible, and compassionate young citizens.",
    ],
    organization: "Khaitan Education Centre"
  },
  {
    name: "Mamta Kapoor",
    role: "Executive Director, Academic",
    image: "/images/leadership/mamta.png",
    featured: true,
    bio: [
      "Ms. Kapoor is an educator with over twenty years of experience in national and international settings. An alumna of Garhwal University, Ms. Kapoor topped the University in her Post Graduate Degree in Zoology with a specialization in Environmental Sciences. In addition, she holds a Master's in leadership and management from the University of Leicester UK and has spent over 13 years working across all key stages in diverse multicultural schools in London. She has served as a K-12 administrator, strategy manager, department head and professional development workshop facilitator.",
      "She relocated to India in 2010 and joined the founder leadership team of Step-by-Step School, Noida, where she led teaching, learning and professional development for over a decade.",
      "An instructional coach, she is passionate about curriculum design and assessments. Skilled in educational leadership and strategy management, she is excited to build teacher capacity through evidence-based practice and offers school-based consultancy and school improvement programmes.",
      "She brings with her a wealth of experience in innovative teacher-learning methodologies and school management systems. A nature and wellness enthusiast and committed yoga practitioner, meditation and painting are her favourite de-stressing activities.",
    ],
    organization: "Khaitan Education Centre"

  },

  {
    name: "Akshat Tewari",
    role: "Director-Curriculum and Assessment",
    image: "/images/leadership/akshat-tewari.png",
    featured: true,
    bio: [
      "Akshat Tewari is a seasoned professional with over ten years of leadership experience in the Education and IT sectors. Before joining Khaitan Education Centre (KEC) as the Director of Curriculum and Assessments, he significantly contributed as the Director of Academics at the Sitare Foundation. There, he successfully developed and implemented Sitare’s educational model and continues to serve as an Advisor to the Board.",
      "Holding a Bachelor of Technology degree in Electronics and Communication, Akshat’s journey began as an engineer with a US-based MNC. During his tenure, he volunteered with several NGOs, initiating projects to teach children in slums, orphanages, and juvenile homes. The profound impact of this work on at-risk children began to reshape his perspective on schooling and education, inspiring him to leave his corporate job for a more meaningful contribution in the education sector.",
      "Since then, Akshat has dedicated himself to K-12 education, working as a data-driven educator with reputed organizations and schools, including Teach for India and Step by Step School.",
    ],
    organization: "Khaitan Education Centre"

  },

  {
    name: "Vishwa Srivastava",
    role: "Director of Professional Learning",
    image: "/images/leadership/vishwa-srivastava.png",
    featured: true,
    bio: [
      "With over 18 years of experience across progressive, international, and CBSE schools in India, Vishwa Srivastava is the Director of Professional Learning at Khaitan Education Centre. His work lies at the intersection of curriculum design, teacher development, literacy, school systems, and educational innovation — helping build stronger learning cultures for both children and educators.",
      "Vishwa's work focuses on designing the KEYS curriculum for Lower Foundation, building and streamlining the English programme across stages, and strengthening teacher training and professional development. He works closely with school teams to create clearer academic structures, improve classroom practice, and build a more cohesive learning experience across KEC.",
      "Vishwa holds a diploma-certificate in School Management and Leadership from Harvard Business School, along with Master's degrees in Psychology and English Literature, and a Bachelor of Education. His professional journey includes significant work with The Riverside School, Design for Change, I Am A Teacher, Heritage Xperiential Learning School, and Learning Matters.",
      "Known for blending research-informed pedagogy with practical school improvement, Vishwa brings together expertise in curriculum, literacy, psychology, teacher coaching, assessment, and educational technology. His work at KEC continues to focus on building systems where teachers grow professionally, classrooms become more reflective, and children experience deeper, more meaningful learning.",
    ],
    organization: "Khaitan Education Centre"

  },
  {
    name: "Monika Sharma",
    role: "Associate Director – Technology & Innovation",
    image: "/images/leadership/monika-sharma.png",
    featured: true,
    bio: [
      "With a profound experience spanning over 30 years in the education and operations management sectors, Monika Sharma is the Associate Director – Technology & Innovation at Khaitan Education Centre. Her expertise lies in weaving technology into the educational fabric, markedly enhancing learning experiences at KEC.",
      "Monika is an alumnus of IMT Ghaziabad, holding a Master's in Business Administration, complemented by her advanced studies in Computer Applications and System Designing. With a profound background in Psychology from Delhi University, she has also amassed rich corporate experience with giants like Vodafone, Standard Chartered, and GE.",
      "Her unique mix of technical, business, and psychological expertise empowers her to lead innovative educational technology initiatives at KEC, blending her corporate acumen with a passion for transformative learning.",
    ],
    organization: "Khaitan Education Centre"

  },
  {
    name: "Anshu Sharma",
    role: "Principal",
    image: "/images/leadership/anshu-sharma.png",
    featured: true,
    bio: [
      "Ms. Sharma is an experienced educator and educational leader with over 24 years of dedicated service in some of India’s most progressive schools. Passionate about pedagogical innovation and student-centered learning, she believes in nurturing curiosity, critical thinking, and a lifelong love for learning.",
     "She holds a Bachelor of Science from Sophia College, Mumbai, and a Master’s degree in Science from M.S. University, Vadodara. Her academic excellence earned her a seat for a Ph.D. at IIT Bombay, which she chose to forgo in order to pursue her true passion—working with young people and shaping meaningful learning experiences. With extensive research experience in Biochemistry and a GATE percentile of 94.7, she brings a strong scientific and analytical perspective to education.",
"Ms. Sharma’s professional journey has included leadership and teaching roles at renowned institutions such as Mother’s International School, Delhi, Delhi Public School, Noida, and Step by Step School, Noida. Over the years, she has led curriculum innovation initiatives, designed experiential and inquiry-driven learning programs, and facilitated professional development for educators. Her contribution to education has been recognized by the Federation of Public Schools, Delhi, for her innovation in teaching and learning practices.",
"Committed to continuous professional growth, Ms. Sharma has successfully completed a Leadership Programme at the Indian Institute of Management (IIM), Kolkata, strengthening her expertise in educational leadership and organizational excellence. She has also received specialized training in Project-Based Learning (PBL) in San Francisco, USA, enabling her to champion authentic, real-world learning experiences that empower students to become problem-solvers and change-makers.",
"Further enriching her educational leadership portfolio, Ms. Sharma is a Design Thinking and Innovation Specialist, having received advanced training at IIT Bombay. She is passionate about fostering creativity, empathy, innovation, and entrepreneurial thinking among both students and educators, helping schools build cultures of continuous improvement and future readiness.",
"A recipient of The K.C. Mahindra Honour Award at Sophia College, Mumbai, for her research work, Ms. Sharma encourages students to reflect deeply, make informed choices, and develop resilience in the face of challenges. She firmly believes that meaningful education goes beyond academic achievement and should equip learners with the skills, values, and mindset required to thrive in an ever-changing world.",
"An optimistic and positive individual, Ms. Sharma enjoys travelling and reading, drawing inspiration from diverse cultures, ideas, and experiences. She is a strong advocate of collaboration, hard work, and collective learning, and believes that excellence is best achieved when individuals learn, grow, and succeed together."
    ]
  },
  {
    name: "Kavita Guglani",
    role: "Head of School – Foundation Years",
    image: "/images/leadership/kavita-guglani.png",
    featured: true,
    bio: [
      "With over 20 years of experience in education, Kavita Guglani leads the Foundation Years at Khaitan World School with deep expertise in Early Years teaching and learning. A passionate advocate for play-based inquiry and personalised learning, she is committed to creating intentional, nurturing environments where our youngest learners develop curiosity, agency and joy in discovery.",
      "Kavita believes the early years lay the foundation for life, not just for school. Under her leadership, the Foundation Years programme honours each child's unique pace and interests, fostering strong partnerships with parents and empowering educators to make every day of learning purposeful and meaningful.",
    ],
  },
  {
    name: "Pooja Babbar",
    role: "Head of Junior School",
    image: "/images/leadership/pooja-babbar.png",
    featured: true,
    bio: [
      "With 22 years of experience in education, Pooja Babbar is a dynamic academic leader driven by a vision to create meaningful and future-ready learning experiences. She brings deep expertise in the Primary Years Programme (PYP), inquiry-based pedagogy, and the development of writing skills that nurture confident, critical, and compassionate learners.",
      "A co-author of the CBSE Experiential Learning Manual, Pooja is a CBSE Certified Trainer and Resource Person who has mentored educators and championed innovative teaching practices. She is also certified in SEE Learning from Emory University, Atlanta, USA, equipping her to foster social, emotional, and ethical competencies alongside academic excellence.",
      "Her leadership is rooted in empathy, innovation, and an unwavering belief that every child can thrive, excel, and realise their fullest potential.",
    ],
  },
  {
    name: "Suruchi Sharma",
    role: "Academic Coordinator – Foundation",
    image: "/images/leadership/suruchi-sharma.png",
    bio: [
      "With over 16 years of extensive experience in Early Childhood Education and academic leadership, Suruchi Sharma is the Academic Coordinator – Foundation Years at Khaitan World School. Her expertise lies in designing and implementing innovative, child-centred programmes that foster holistic development and meaningful learning experiences.",
      "Suruchi holds an M.A., B.Ed. (English and Commerce), along with internationally recognised UK qualifications, including NCFE CACHE Level 3 in Early Years Childcare and Education and NCFE CACHE Level 5 in Leadership for Health and Social Care and Children and Young People's Services. She brings over a decade of international experience in the Middle East and has worked across globally recognised curricula, including Cambridge, CBSE (International), EYFS, the Reggio Emilia approach, and the Global Montessori Plus programme, integrating global best practices into early childhood education.",
      "A Certified Jolly Phonics Trainer and a KHDA-approved STEAM Trainer for the Early Years and Early Primary, Suruchi has mentored young learners for FIRST LEGO League — a global STEAM programme — and KHDA-approved Innovation Fairs. She is passionate about fostering creativity, critical thinking, and inquiry-based learning while empowering educators through curriculum development, teacher mentoring, and innovative teaching practices to create future-ready, child-centred learning environments that inspire confident, curious and lifelong learners.",
    ],
  },
  {
    name: "Rashmi Tyagi",
    role: "Academic Coordinator – Preparatory",
    image: "/images/leadership/rashmi-tyagi.png",
    bio: [
      "Rashmi Tyagi is the Academic Coordinator – Preparatory at Khaitan World School, with over a decade of experience in education. Since taking on this role, she has been supporting academic excellence across the Preparatory Stage through effective curriculum implementation, teacher mentoring, and student-centred learning practices.",
      "An MBA in Finance, B.Ed., and CTET-qualified educator, Rashmi brings expertise in curriculum planning, assessment, and instructional practices. She has played a key role in the implementation of the Balanced Literacy Programme for Grades 3–5, progression mapping, and assessment initiatives aligned with the National Curriculum Framework.",
      "Passionate about creating meaningful learning experiences, Rashmi works closely with teachers, students, and parents to foster an inclusive, engaging, and supportive learning environment.",
    ],
  },
  {
    name: "Nidhi Yadav",
    role: "Academic Coordinator – Senior Wing",
    image: "/images/leadership/nidhi-yadav.png",
    bio: [
      "With nearly two decades of experience in education, academic administration, and institutional leadership, Dr. Nidhi Yadav serves as the Academic Coordinator – Senior Wing at Khaitan World School. Recognized for her strategic vision, collaborative leadership style, and commitment to educational excellence, she plays a pivotal role in driving academic quality, fostering innovation, and building high-performing learning communities.",
      "She holds a Ph.D. in Life Sciences (Microbiology) and is a Gold Medalist in Microbiology. Her academic qualifications include a PGDM, B.Ed. (Science), M.Sc. Microbiology, and B.Sc. Microbiology. She is also CTET-qualified, has successfully cleared the Graduate Aptitude Test in Engineering (GATE), and holds certifications in GCP-ICH, Leadership Education & Abilities Development (LEAD), and Six Sigma (White Belt). This strong academic foundation, combined with her extensive professional experience, enables her to bring both scholarly depth and strategic insight to educational leadership.",
      "Throughout her career, she has successfully led multidisciplinary teams, mentored educators, streamlined academic processes, and implemented data-driven strategies that have enhanced student achievement and institutional effectiveness. Her expertise spans curriculum planning, faculty development, assessment management, school operations, and organizational excellence.",
      "Beyond academics, she is known for her ability to build strong stakeholder partnerships, foster a positive school culture, and lead change with clarity and purpose. Her experience across both educational institutions and healthcare organizations has equipped her with a unique blend of strategic management, quality assurance, organizational development, and leadership skills.",
      "A published researcher, mentor, and lifelong learner, she is passionate about shaping future-ready educational ecosystems where innovation, excellence, and holistic development thrive. Through her leadership, she continues to inspire educators and students alike to achieve their highest potential while contributing meaningfully to the broader educational landscape.",
    ],
  },
  {
    name: "Akancha Priyadarshini",
    role: "Performing Arts & Event Coordinator",
    image: "/images/leadership/akancha-priyadarshini.png",
    bio: [
      "Akancha Priyadarshini is an acclaimed performing artist, choreographer, researcher, and arts educator with over 15 years of professional experience in the fields of dance, performance, and cultural engagement. Trained under eminent gurus of Mayurbhanj Chhau and Indian Contemporary Dance, she has performed at more than 250 national and international festivals and represented Indian performing arts across seven countries.",
      "A recipient of the prestigious Junior Fellowship from the Centre for Cultural Resources and Training (CCRT), Ministry of Culture, Government of India, Akancha became the first woman from Jharkhand to receive this distinction for Mayurbhanj Chhau. She was also recognized by WASME on International Women's Day for her significant contribution to the field of Art and Culture.",
      "Over the years, she has curated numerous dance festivals, devised interdisciplinary productions, and contributed as a choreographer to large-scale cultural spectacles, including productions for Parliament House and the landmark Kevadia performance featuring over 900 artists. Having performed extensively with the renowned Sadhya Dance Company, Akancha specializes in integrating movement, social causes, and arts-based learning, creating meaningful artistic experiences that connect communities, education, and culture.",
    ],
  },
  {
    name: "Deependra Parihar",
    role: "PE & Sports Coordinator",
    image: "/images/leadership/deependra-parihar.png",
    bio: [
      "With over 13 years of experience in physical education, sports coaching, and athlete development, Deependra Parihar serves as the Sports Coordinator at Khaitan World School. He holds Bachelor's and Master's Degrees in Physical Education and is currently pursuing a Ph.D. in the field. His professional credentials include a Post Graduate Diploma in Sports Coaching (Basketball), Post Graduate Certification in Yoga, Sports Management Certification, NBA India Coaches Education Program Certification, and qualifications such as CTET and MP TET.",
      "A former National Basketball Player and former Head Coach of the NBA Basketball School Program India, Deependra has played a pivotal role in promoting grassroots sports and nurturing young athletes. As the Founder of Sportzyogi.com, a platform recognized by Khelo India and Fit India, he contributes to the advancement of sports education and professional development. Honoured with the MVP Award by the Government of Madhya Pradesh, he is committed to fostering excellence, leadership, and holistic growth through sports.",
    ],
  },
  // {
  //   name: "Nidhi Srivastava",
  //   role: "Head of Admission",
  //   image: "/images/leadership/nidhi-srivastava.png",
  // },
  {
    name: "Raman Kochhar",
    role: "Head of Administration",
    image: "/images/leadership/raman-kochhar.png",
    bio: [
      "Raman Kochhar serves as the Admin Head at Khaitan World School, bringing over 20 years of extensive experience in educational administration, operations management, and campus development. With a strong foundation in institutional administration and continuous professional learning through specialized training programs, he has developed expertise in facility management, transport operations, security systems, statutory compliance, procurement, and infrastructure planning.",
      "Throughout his career, Raman has been instrumental in establishing efficient administrative processes and fostering safe, well-organized, and student-centric learning environments. His leadership focuses on operational excellence, resource optimization, and maintaining the highest standards of campus management.",
      "At Khaitan World School, he plays a pivotal role in ensuring the seamless functioning of day-to-day operations while supporting the school's vision of academic excellence and holistic development. His commitment to continuous improvement and collaborative leadership contributes significantly to creating an environment where students and educators can thrive.",
    ],
  },
];

/* Initials shown behind every portrait — visible only if the photo is
   absent (graceful placeholder) or while it loads. */
export const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
