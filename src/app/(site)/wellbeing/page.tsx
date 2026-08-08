"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Sparkles, Wind, Users } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    icon: HeartHandshake,
    title: "In-School Counsellors",
    body: "Always available for one-on-one and group support.",
  },
  {
    icon: Sparkles,
    title: "Emotional Wellness Initiatives",
    body: "Including journaling, circle time, and safe space discussions.",
  },
  {
    icon: Wind,
    title: "Mindfulness in Daily Routine",
    body: "Integrated breathing exercises and reflective moments.",
  },
  {
    icon: Users,
    title: "Parent-Teacher Support Bridge",
    body: "Regular check-ins and workshops on mental health.",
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

export default function WellbeingPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-hero flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/wellbeing-hero.jpg)" }}
          role="img"
          aria-label="Students stretching together in a circle on the KWS sports field"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.22) 70%, rgba(0,0,0,0.38) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Well-being &amp; Counselling
          </motion.h1>
        </div>
      </section>

      {/* ══════ HOW WE SUPPORT STUDENTS ══════ */}
      <section className="bg-light-gray py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
              A commitment, not an{" "}
              <span className="text-maroon">initiative</span>
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-3xl mx-auto">
              At Khaitan, student wellbeing isn&apos;t just an initiative; it&apos;s a
              commitment. Through dedicated counselling support and holistic
              wellness practices, we nurture emotionally strong, confident
              individuals.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUp}
                transition={{
                  duration: 0.6,
                  delay: (i % 4) * 0.08,
                  ease: "easeOut" as const,
                }}
                className="bg-[#faf7f2] border border-[#211921]/12 rounded-[20px] px-[1.6rem] py-[1.4rem]"
              >
                <span
                  className={`inline-flex w-[52px] h-[52px] rounded-full items-center justify-center ${
                    i % 2 === 0 ? "bg-[#bf1c23]/14" : "bg-[#9c712a]/14"
                  }`}
                >
                  <p.icon
                    size={22}
                    className={i % 2 === 0 ? "text-[#8f151a]" : "text-[#815b1f]"}
                  />
                </span>
                <h3 className="font-heading text-charcoal text-xl font-bold mt-4">
                  {p.title}
                </h3>
                <p className="text-warm-gray leading-relaxed mt-2">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
