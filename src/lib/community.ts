export type CommunitySection = {
  slug: string;
  /** Page title shown in the hero and used as the menu label */
  title: string;
  /** Heading shown above the content */
  heading: string;
  /** Line under the heading */
  subheading?: string;
  /** Short line used on the Our Community overview cards */
  cardDescription: string;
  /** Hero background image */
  heroImage: string;
  
  /** Film shown mid-page — falls back to a placeholder block when unset */
  video?: string;
  /** Still shown before the film plays */
  videoPoster?: string;

  intro: string;
  blocks: { title: string; body: string }[];
  /** Carousel slides — placeholders until photos are set */
  slides: { caption: string; image?: string }[];
};

export const COMMUNITY_SECTIONS: CommunitySection[] = [
  {
    slug: "mentor-empowerment",
    title: "Mentor Empowerment",
    heading:
      "Creating Professional Development Opportunities and Supportive Ecosystems",
    cardDescription:
      "Induction, an integrated teaching framework, and continuous professional development for the educators at the heart of our school.",
    heroImage: "/assets/mentor-empowerment/banner.jpg",
    video: "/assets/mentor-empowerment/mentor-empowerment.mp4",
    videoPoster: "/assets/mentor-empowerment/mentor-empowerment-poster.jpg",
    intro:
      "Educators are the cornerstone of thriving schools. In the dynamic landscape of education, empowering teachers with the right tools, strategies, and support is crucial for fostering an environment where both educators and students thrive. The mentor empowerment programme is a comprehensive initiative designed to not only integrate teachers into the school's vision and values but also to continuously enhance their teaching practices and overall effectiveness.",
    blocks: [
      {
        title: "Robust Induction",
        body: "The induction process immerses new teachers in our vision and values, creating a shared understanding of our educational philosophy while emphasising the importance of fostering a positive learning environment where students can thrive. Guided by John Hattie's insight that effective learning occurs when teachers become learners of their own teaching and students become their own teachers, our programme cultivates reflective practitioners dedicated to continuous professional growth. Through mentorship and community support, educators refine their teaching practices to maximise student engagement and achievement.",
      },
      {
        title: "Integrated Teaching Framework",
        body: "The heart of the programme lies in the teaching framework, which incorporates elements from Marzano, Danielson, TEEP, and Hattie's metacognition work. This framework serves as a roadmap for teachers, guiding them through different stages of instructional design, assessment, and classroom management. A key focus is on creating collective teacher efficacy, as Hattie emphasises: “Teachers need to see themselves as evaluators, and the focus should be on how to evaluate the impact of their teaching on student learning.”",
      },
      {
        title: "Focus On Collective Teacher Efficacy",
        body: "A cornerstone of effective teaching, collective teacher efficacy reflects educators' confidence in their ability to influence student learning and achievement. We empower teachers to cultivate higher levels of efficacy through evidence-based strategies and supportive environments. By enhancing pedagogical skills, fostering a growth mindset, and promoting reflective practices, we equip educators with the tools to create impactful learning experiences. Our tailored programmes encourage collaboration, innovation, and continuous improvement, empowering teachers to navigate diverse classrooms with resilience and optimism.",
      },
      {
        title: "Continuous Professional Development Workshops",
        body: "Our mentor empowerment workshops go beyond conventional professional development programmes. We understand that teaching is not just a profession; it is a calling that demands continuous growth and adaptation. With this understanding, our workshops are tailored to address the evolving challenges of modern education, equipping teachers with the skills and strategies needed to thrive in today's dynamic classrooms. Guided by experts in education and professional development, our workshops delve into a spectrum of topics ranging from innovative teaching methodologies to effective classroom management, technology integration, and fostering a positive learning environment. We believe in nurturing the holistic development of educators, recognising that a fulfilled teacher is instrumental in shaping engaged and successful learners.",
      },
    ],
    slides: [
      {
        caption: "Sharing a joyful moment",
        image: "/assets/mentor-empowerment/sharing-moment.jpg",
      },
      {
        caption: "Our educators engage in group dialogues",
        image: "/assets/mentor-empowerment/group-dialogues.jpg",
      },
      {
        caption: "Deepening expertise through training sessions",
        image: "/assets/mentor-empowerment/training-sessions.jpg",
      },
      {
        caption: "Mentoring the mentors",
        image: "/assets/mentor-empowerment/mentoring-the-mentors-final-1.jpg",
      },
      {
        caption: "External training sessions",
        image: "/assets/mentor-empowerment/external-training.jpg",
      },
    ],
  },
  {
    slug: "parents-as-partners",
    title: "Parents as Partners",
    heading: "Strengthening Communities Through Collaboration",
    cardDescription:
      "Parent teacher meetings, workshops, the Parent School Association and Parent Seva — parents as valued stakeholders in our community.",
    heroImage: "/assets/parents-as-partners/banner.jpg",
    video: "/assets/parents-as-partners/parents-as-partners.mp4",
    videoPoster: "/assets/parents-as-partners/parents-as-partners-poster.jpg",
    intro:
      "At Khaitan World School, parental engagement is pivotal as parents are valued stakeholders in our community. Collaborating with parents shapes holistic student development and academic success, fostering a positive school culture across all levels. Through our Parent School Association, workshops, and forums, we ensure active participation, seeking parental insights to shape our practices and policies. Our workshops cover diverse topics such as career counselling, early childhood development, adolescent behaviour management, substance abuse awareness, and child safety measures. This collaborative partnership between educators and parents ensures the holistic development of our students and the seamless functioning of our school. We recognise the vital role parents play in their children's development as learners, and their participation helps shape and enhance the practices and policies of our school. With our commitment to an inclusive ecosystem, parents are as much a part of our community as our teachers.",
    blocks: [
      {
        title: "Regular Parent Teacher Meetings",
        body: "Scheduled conferences offer a structured platform for discussing a student's progress, strengths, and areas for improvement, facilitating open communication and active parental involvement in their child's educational journey. We invite parents to participate in these meetings, providing dedicated time for one-on-one discussions with teachers. It is an opportunity to gain valuable insights into your child's academic journey, set goals, address concerns, and celebrate achievements collaboratively. These meetings ensure continuous engagement between parents and teachers, fostering a supportive environment for student success.",
      },
      {
        title: "Workshops and Seminars",
        body: "We firmly believe in the partnership between home and school in a child's education. Through our workshops and conferences, we aim to foster an open, collaborative, and supportive environment where parents feel empowered to actively contribute to their child's success. From understanding curriculum goals in subjects like Math and English to effective communication strategies, these sessions strengthen the parent's role as a crucial influencer in their child's academic success. In navigating the digital age, workshops led by Cyber Risk Advisors cover online safety, digital citizenship, and utilising technology for learning. Additionally, workshops focusing on emotional well-being offer strategies to nurture resilience and create a positive home environment.",
      },
      {
        title: "Parent School Association (PSA)",
        body: "We recognise the vital role of parent involvement in fostering a strong school community. To ensure a structured and representative connection, we have established the Parent School Association (PSA). This body comprises elected class representatives from every stage of the school. Through this system, we aim to bridge the gap between the parents and the school, fostering a collaborative partnership for the holistic development of our students.",
      },
      {
        title: "Parent Walk-Ins",
        body: "In our efforts to strengthen the connection between the home and school, we encourage parents to participate in our walk-ins, held regularly. These sessions offer insights into the school curriculum, teaching methodologies, and ongoing activities. Additionally, we host academic workshops and seminars to equip parents with effective learning strategies, homework assistance techniques, and methods to foster a conducive learning environment at home. This shared understanding empowers parents to enhance and support their child's educational journey beyond the classroom, reinforcing learning experiences at home.",
      },
      {
        title: "Parent Seva",
        body: "We deeply value parent involvement and recognise the vital role they play in our school community. Parents are encouraged to volunteer in various capacities, including serving as exam scribes for our inclusion programme, assisting with bus duties, and contributing to the organisation of school events. Whether it is lending a hand during classroom activities, supporting extracurricular programmes, or supporting in form mornings and evenings, every contribution strengthens the bond between the home and the school. Together, we create a nurturing environment where students thrive, and parent engagement is a cornerstone of our success.",
      },
    ],
    slides: [
      {
        caption: "Together, parents and children wander through school exhibitions",
        image: "/assets/parents-as-partners/ptm-wall-of-fame.jpg",
      },
      {
        caption:
          "PTM—strengthening the parent–school partnership for every child's growth.",
        image: "/assets/parents-as-partners/ptm-meeting.jpg",
      },
      {
        caption: "Parents actively involved through the Parent School Association",
        image: "/assets/parents-as-partners/parent-school-association.jpg",
      },
      {
        caption:
          "Strengthening parent–school partnerships through meaningful dialogue.",
        image: "/assets/parents-as-partners/parent-dialogue.jpg",
      },
      {
        caption: "Parents and kids share the excitement of Sports Day",
        image: "/assets/parents-as-partners/sports-day-final.jpg",
      },
    ],
  },
  {
    slug: "didis-and-bhaiyas",
    title: "Didi's and Bhaiyas",
    heading: "Our Unsung Heroes",
    subheading: "Didi's and Bhaiyas",
    cardDescription:
      "The backbone of our institution — the support staff whose care and dedication keep every day at school running.",
    heroImage: "/assets/didis-and-bhaiyas/banner.jpg",
    intro:
      "Our didis and bhaiyas, the backbone of our institution, embody the spirit of our inclusive community. Their tireless dedication and unwavering support ensure the smooth functioning of our daily operations, from maintaining cleanliness to offering assistance with warmth and kindness. Beyond their roles, they weave a fabric of care and belongingness, making every individual feel valued and respected. Their presence fosters a sense of unity and solidarity, enriching our diverse community with their unique backgrounds and experiences.",
    blocks: [
      {
        title: "Umang Utsav",
        body: "Umang Utsav provides our support staff, affectionately known as didis and bhaiyas, with a platform to unveil their hidden talents through various performances including singing, poetry recitations, and dance. This not only showcases their diverse abilities but also nurtures a sense of belonging and pride within the school community. Through active participation in hosting and performances, Umang Utsav underscores inclusivity and appreciation for every member's contributions, reinforcing the school's ethos of unity and support. The event concludes with the recognition and rewarding of standout performers, further strengthening the bond between staff and school, thereby enhancing the overall school experience for all participants.",
      },
    ],
    slides: [
      {
        caption:
          "Life skills in action—learning gratitude, respect and empathy.",
        image: "/assets/didis-and-bhaiyas/life-skills-in-action-final.jpg",
      },
      {
        caption: "Umang Utsav — talents beyond the everyday role",
        image: "/assets/didis-and-bhaiyas/umang-utsav.jpg",
      },
      {
        caption: "Beyond their everyday roles—our Bhaiyas at play.",
        image: "/assets/didis-and-bhaiyas/bhaiyas-at-play.jpg",
      },
      {
        caption:
          "Growing stronger. Empowering our support staff through learning.",
        image: "/assets/didis-and-bhaiyas/empowering-support-staff.jpg",
      },
      {
        caption: "One community, every member valued",
        image: "/assets/didis-and-bhaiyas/one-community.jpg",
      },
    ],
  },
];

export function getCommunitySection(slug: string): CommunitySection | undefined {
  return COMMUNITY_SECTIONS.find((s) => s.slug === slug);
}
