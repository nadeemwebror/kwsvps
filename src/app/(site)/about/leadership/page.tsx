"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";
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
      {/* Hero — restrained, editorial */}
      <section className="relative w-full h-[68vh] min-h-[460px] flex items-end overflow-hidden bg-maroon">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/leadership/group-picture.jpg)" }}
          role="img"
          aria-label="Our Community — Khaitan World School"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white/80 text-xs md:text-sm font-bold tracking-[0.3em] uppercase"
          >
            Khaitan World School
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white font-serif font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight mt-3"
          >
            Our Leadership
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" as const }}
            className="h-[3px] w-20 bg-gold origin-left mt-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
            className="text-white/85 text-base md:text-lg max-w-2xl mt-6 leading-relaxed"
          >
            The educators, leaders and mentors who shape everyday life at Khaitan
            World School.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.div {...fadeUp} className="text-center mb-12">
                <p className="text-maroon text-xs md:text-sm font-bold uppercase tracking-[0.3em]">
                  Leadership Team
                </p>
                <h2 className="font-bold text-3xl md:text-5xl leading-tight tracking-tight mt-3">
                  <span className="text-charcoal">The educators driving</span>{" "}
                  <span className="text-maroon">our vision</span>
                </h2>
                <p className="text-warm-gray text-sm md:text-base max-w-2xl mx-auto mt-5 leading-relaxed">
                  At Khaitan World School, we believe great schools are built by
                  great people. Our team comprises passionate, highly qualified
                  professionals committed to nurturing every child&apos;s potential
                  through innovation, compassion and excellence.
                </p>
              </motion.div>

              <LeadershipGrid people={people} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
