"use client";

import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const schools = [
  {
    name: "Khaitan Public School, Ghaziabad",
    desc: "Founded in 2001 with nine students, today it has emerged as one of the best schools in Ghaziabad with more than 3200 students.",
    image: "/assets/wearebg1.jpg",
  },
  {
    name: "Khaitan World School, Amroha",
    desc: "Our first franchise school, extending the Khaitan way of learning to Amroha.",
    image: "/assets/wearebg-amroha.jpg",
  },
  {
    name: "BDM International School",
    desc: "Affiliated with CBSE in Pratapgarh, West Bengal, with over 10,000 students.",
    image: "/assets/wearebg2.jpg",
  },
  {
    name: "The Khaitan School, Noida",
    desc: "Established in 1995, a Nursery-XII co-educational school in Noida affiliated to CBSE.",
    image: "/assets/wearebg3.jpg",
  },
  {
    name: "Sunny Prep & High School",
    desc: "An English medium co-education school under the ICSE curriculum.",
    image: "/assets/wearebg4.jpg",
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
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/who_we_are_banner.jpg)",
          }}
          role="img"
          aria-label="Who We Are — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Who We Are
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
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                The Khaitan <span className="text-maroon">Legacy</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-8 max-w-3xl"
              >
                For over five decades the Khaitan family has been shaping the
                future of education across India. What began as a single
                institution has blossomed into a network of schools nurturing
                thousands of young minds from diverse backgrounds.
              </motion.p>

              {/* School Cards Grid — flex-wrap rather than a grid so the odd
                  card in the last row sits centred instead of hanging left */}
              <div className="flex flex-wrap justify-center gap-8">
                {schools.map((school, i) => (
                  <motion.div
                    key={school.name}
                    {...stagger(i * 0.1)}
                    className="w-full md:w-[calc(50%-1rem)] rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow bg-[#faf7f2]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={school.image}
                        alt={school.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-6 py-4">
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
