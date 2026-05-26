"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const advisors = [
  {
    name: "Mr. Kapil Dev",
    role: "Legendary Cricketer",
    image:
      "https://khaitanworld.com/wp-content/uploads/2022/09/1629364294_01.jpg",
    desc: "India’s legendary cricketer who led the country’s bowling attack for two decades. A true icon of sportsmanship and perseverance, his guidance inspires our students to aim high and play fair.",
  },
  {
    name: "Mrs. Ira Trivedi",
    role: "Bestselling Author & Yoga Acharya",
    image:
      "https://khaitanworld.com/wp-content/uploads/2022/09/1629372341_bb.jpg",
    desc: "A bestselling author and yoga acharya whose works have been published internationally. Her passion for wellness and storytelling enriches our approach to holistic education.",
  },
  {
    name: "Mr. Manit Jain",
    role: "Educationist & Harvard Alumnus",
    image:
      "https://khaitanworld.com/wp-content/uploads/2022/09/1629361522_03.jpg",
    desc: "A Harvard alumnus and Co-chair of FICCI’s School Education Committee, co-founder of Heritage Schools. His expertise in progressive education shapes our academic vision.",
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

export default function AdvisorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2024/12/advisionup.jpg)",
          }}
          role="img"
          aria-label="Our Advisors — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            OUR ADVISORS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Embellished personalities guiding our pursuit of excellence.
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
                Advisory <span className="text-maroon">Board</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-12 max-w-3xl"
              >
                We are deeply grateful for the distinguished members of our
                advisory board whose wisdom, experience, and dedication
                continually elevate the standard of education at Khaitan World
                School. Their guidance ensures we remain at the forefront of
                academic innovation and holistic development.
              </motion.p>

              {/* Advisor Cards */}
              <div className="grid md:grid-cols-3 gap-8">
                {advisors.map((advisor, i) => (
                  <motion.div
                    key={advisor.name}
                    {...stagger(i * 0.12)}
                    className="rounded-2xl bg-cream p-8 text-center hover:shadow-md transition-shadow"
                  >
                    <div className="w-40 h-40 mx-auto rounded-full overflow-hidden shadow-lg mb-6">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={advisor.image}
                        alt={advisor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-charcoal">
                      {advisor.name}
                    </h3>
                    <p className="text-maroon text-sm font-medium mt-1 mb-4">
                      {advisor.role}
                    </p>
                    <p className="text-warm-gray text-sm leading-relaxed">
                      {advisor.desc}
                    </p>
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
