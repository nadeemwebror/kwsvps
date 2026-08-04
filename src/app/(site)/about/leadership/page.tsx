"use client";

import { motion } from "framer-motion";
import LeadershipGrid from "@/components/leadership/LeadershipGrid";
import { people } from "@/lib/leadership";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function LeadershipPage() {
  return (
    <>
      {/* Hero — matches the other About Us pages */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/images/leadership/our_leadership_banner.jpg)",
          }}
          role="img"
          aria-label="Our Leadership — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Our Life Lines
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            The educators, leaders and mentors who shape everyday life at
            Khaitan World School.
          </motion.p>
        </div>
      </section>

      {/* Leadership team */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <p className="text-maroon text-xs md:text-sm font-bold uppercase tracking-[0.3em]">
              Leadership Team
            </p>
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mt-3">
              The mentors driving <span className="text-maroon">our vision</span>
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-2xl mx-auto mt-4">
              At Khaitan World School, we believe great schools are built by
              great people. Our team comprises passionate, highly qualified
              professionals committed to nurturing every child&apos;s potential
              through innovation, compassion and excellence.
            </p>
          </motion.div>

          <LeadershipGrid people={people} />
        </div>
      </section>
    </>
  );
}
