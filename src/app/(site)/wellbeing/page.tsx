"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Sparkles, Wind, Users } from "lucide-react";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const slides: Slide[] = [
  {
    caption: "Celebrating World Mental Health Day with mindfulness and reflection.",
    image: "/assets/wellbeing/world-mental-health-day.jpg",
  },
  {
    caption: "Building psychological safety through candid conversations and open dialogue.",
    image: "/assets/wellbeing/psychological-safety.jpg",
  },
  {
    caption: "Healthy Food, Happy Minds, Stronger Well-being",
    image: "/assets/wellbeing/healthy-food.jpg",
  },
  {
    caption: "Career Counselling Session – Guiding Confident Choices.",
    image: "/assets/wellbeing/career-counselling.jpg",
  },
  {
    caption: "Regular Health Check-ups – Supporting Healthy Growth and Well-being.",
    image: "/assets/wellbeing/health-check-ups.jpg",
  },
];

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
          aria-label="Students sitting in a circle for a mindfulness session at Khaitan World School"
        />
        {/* The photo is evenly lit mid-grey carpet, with nothing dark under the
            title, so the light wash the darker heroes use left it barely
            legible. Weighted to the bottom, where the title sits. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.44) 60%, rgba(0,0,0,0.72) 100%)",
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
      <section className="bg-[#faf7f2] py-10 md:py-12">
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
                className="bg-light-gray border border-[#211921]/12 rounded-[20px] px-[1.6rem] py-[1.4rem]"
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

      {/* ══════ GALLERY ══════ */}
      <section className="bg-light-gray py-10 md:py-12">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
        >
          In <span className="text-maroon">practice</span>
        </motion.h2>
        <ImageSlideshow slides={slides} />
      </section>
    </>
  );
}
