"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const schools = [
  {
    name: "Khaitan Public School, Ghaziabad",
    desc: "Founded in 2001 with nine students, today it has emerged as one of the best schools in Ghaziabad with more than 3200 students.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/wearebg1.jpg",
  },
  {
    name: "BDM International School",
    desc: "Affiliated with CBSE in Pratapgarh, West Bengal, with over 10,000 students.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/wearebg2.jpg",
  },
  {
    name: "The Khaitan School, Noida",
    desc: "Established in 1995, a Nursery-XII co-educational school in Noida affiliated to CBSE.",
    image: "https://khaitanworld.com/wp-content/uploads/2025/02/wearebg3.jpg",
  },
  {
    name: "Sunny Prep & High School",
    desc: "An English medium co-education school under the ICSE curriculum.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/wearebg4.jpg",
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

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function WhoWeArePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2025/02/who_we_are_banner.jpg)",
          }}
          role="img"
          aria-label="Who We Are — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            WHO WE ARE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            The legacy and family behind Khaitan World School.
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
                The Khaitan <span className="text-maroon">Legacy</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-12 max-w-3xl"
              >
                For over five decades the Khaitan family has been shaping the
                future of education across India. What began as a single
                institution has blossomed into a network of schools nurturing
                thousands of young minds from diverse backgrounds.
              </motion.p>

              {/* School Cards Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {schools.map((school, i) => (
                  <motion.div
                    key={school.name}
                    {...stagger(i * 0.1)}
                    className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={school.image}
                        alt={school.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                        {school.name}
                      </h3>
                      <p className="text-warm-gray text-sm leading-relaxed">
                        {school.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
