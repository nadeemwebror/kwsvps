"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    title: "Academic Excellence",
    description:
      "Academic excellence extends beyond grades; it's about equipping students for a dynamic, ever-changing world with critical thinking and creative problem-solving.",
    image: "https://khaitanworld.com/wp-content/uploads/2024/12/aenew.jpg",
  },
  {
    title: "Emotional Resilience",
    description:
      "Emotional resilience is a cornerstone of student success, empowering students to manage stress, express emotions positively, and navigate challenges with confidence.",
    image: "https://khaitanworld.com/wp-content/uploads/2024/12/emotionnew.jpg",
  },
  {
    title: "Technology & Innovation",
    description:
      "Preparing students for a future where technology and innovation are essential, through experiences that go beyond conventional learning.",
    image: "https://khaitanworld.com/wp-content/uploads/2024/12/technew.jpg",
  },
  {
    title: "Physical Wellness",
    description:
      "Physical wellness is fundamental to a balanced educational journey, encouraging healthy habits and a lifelong commitment to well-being.",
    image: "https://khaitanworld.com/wp-content/uploads/2024/12/phsycalnew.jpg",
  },
  {
    title: "Creative Expression",
    description:
      "Creative expression develops confidence, emotional intelligence, and critical thinking that empower innovative problem-solving.",
    image: "https://khaitanworld.com/wp-content/uploads/2024/12/creativenew.jpg",
  },
  {
    title: "Citizen Leaders",
    description:
      "Empowering students to become responsible, compassionate citizen leaders with integrity, empathy, and social awareness.",
    image: "https://khaitanworld.com/wp-content/uploads/2024/12/citizennew.jpg",
  },
];

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const fadeLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const fadeRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OurCommitmentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2024/12/kwsschoolup.jpg)",
          }}
          role="img"
          aria-label="Our Commitment — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            OUR COMMITMENT
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Six pillars of excellence that define our educational philosophy.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                Our Six <span className="text-maroon">Pillars</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-14 max-w-3xl"
              >
                At Khaitan World School, our commitment to holistic education is
                built on six interconnected pillars. Each one plays a vital role
                in shaping well-rounded individuals who are ready for the future.
              </motion.p>

              {/* Pillar Cards — alternating layout */}
              <div className="space-y-16">
                {pillars.map((pillar, i) => {
                  const isEven = i % 2 === 0;
                  const lastWord = pillar.title.split(" ").pop();
                  const titleStart = pillar.title
                    .split(" ")
                    .slice(0, -1)
                    .join(" ");

                  return (
                    <div
                      key={pillar.title}
                      className={`flex flex-col ${
                        isEven ? "md:flex-row" : "md:flex-row-reverse"
                      } gap-8 items-center`}
                    >
                      <motion.div
                        {...(isEven ? fadeLeft : fadeRight)}
                        className="w-full md:w-1/2"
                      >
                        <div className="rounded-2xl overflow-hidden shadow-md">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={pillar.image}
                            alt={pillar.title}
                            className="w-full h-72 object-cover"
                          />
                        </div>
                      </motion.div>
                      <motion.div
                        {...(isEven ? fadeRight : fadeLeft)}
                        className="w-full md:w-1/2"
                      >
                        <span className="text-maroon/40 font-bold text-6xl leading-none">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mt-2 mb-4">
                          {titleStart}{" "}
                          <span className="text-maroon">{lastWord}</span>
                        </h3>
                        <div className="w-12 h-1 bg-maroon rounded-full mb-4" />
                        <p className="text-warm-gray leading-relaxed">
                          {pillar.description}
                        </p>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
