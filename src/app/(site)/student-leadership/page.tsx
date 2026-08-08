"use client";

import { motion } from "framer-motion";
import StandardHero from "@/components/ui/StandardHero";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";
import HoverMediaCard from "@/components/ui/HoverMediaCard";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/** A card with no `image` yet shows the standard image placeholder. */
type Initiative = { title: string; description: string; image?: string };

const initiatives: Initiative[] = [
  // {
  //   title: "Kechnovation",
  //   description:
  //     "Our annual inter-school tech festival, celebrating innovation across coding, robotics and AI through to animation, music production and graphic design. Entirely student-led, Kechnovation is where young creators turn ideas into digital experiences and inspire others through technology.",
  // },
  {
    title: "Khaitan MUN Conference",
    description:
      "A Model United Nations platform where students become global citizens — debating international issues, drafting resolutions and honing diplomacy.",
    image: "/assets/student-leadership/mun-conference-v2.jpg",
  },
  {
    title: "Leadership Camp",
    description:
      "A dynamic experience designed to cultivate resilience, team spirit and visionary thinking through immersive outdoor activities.",
    image: "/assets/student-leadership/leadership-camp.jpg",
  },
  {
    title: "#WalkTheTalk",
    description:
      "A signature Khaitan initiative that inspires purposeful action by combining community learning, reflection and impact-driven journeys.",
    image: "/assets/student-leadership/walk-the-talk-v2.jpg",
  },
  {
    title: "Student Entrepreneurship in Action",
    description:
      "Students take ownership as they engage with visitors, manage interactions, and showcase their ideas. Such experiences build confidence, communication, teamwork, and real-world entrepreneurial skills.",
    image: "/assets/student-leadership/student-entrepreneurship.jpg",
  },
];

const slides: Slide[] = [
  {
    caption: "Student council in session with the leadership team.",
    image: "/assets/student-leadership/council-table.jpg",
  },
  {
    caption: "Student-led sustainability through creative upcycling.",
    image: "/assets/student-leadership/newspaper-show.jpg",
  },
  {
    
    caption: "Building leadership through teamwork, resilience, and hands-on skills.",
    image: "/assets/student-leadership/scouts-leading.jpg",
  },
  {
    caption: "Leading with discipline, service, and responsibility.",
    image: "/assets/student-leadership/scouts-parade.jpg",
  },
  {
    caption: "Leading Through Voice — Students take the mic and lead conversations.",
    image: "/assets/student-leadership/podcast-v1.jpg",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function StudentLeadershipPage() {
  return (
    <>
      <StandardHero
        title="Student Leadership"
        subtitle="Leadership is not just taught here — it is experienced, on stage, in debate rooms and out in the real world."
        image="/assets/student-leadership/banner-final.jpg"
        scrim="gradient"
      />

      {/* Leadership initiative events */}
      <section className="bg-light-gray py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Leadership initiative <span className="text-maroon">events</span>
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-3xl mx-auto">
              At Khaitan World School, leadership is not just taught; it is
              experienced. Through a dynamic range of platforms and immersive
              experiences, students develop confidence, communication, and the
              courage to lead with empathy and vision. Whether on stage, in
              debate rooms, or in real-world scenarios, leadership is nurtured
              in every voice.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {initiatives.map((item, i) => (
              <HoverMediaCard
                key={item.title}
                title={item.title}
                description={item.description}
                image={item.image}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
      {/* Photo gallery */}
      <section className="bg-[#faf7f2] py-10 md:py-12">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
        >
          Leadership in <span className="text-maroon">action</span>
        </motion.h2>
        <ImageSlideshow slides={slides} />
      </section>
    </>
  );
}
