"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const directors = [
  {
    name: "Asheesh Kumar Sharma",
    role: "Founding CEO, Franchise Division",
    image:
      "https://khaitanworld.com/wp-content/uploads/2022/09/asheesh_new.jpg",
    paragraphs: [
      "At Khaitan World School we believe that education must go beyond the traditional approach of textbook learning. Our character-building curriculum is designed to shape students into individuals who are not only academically proficient but also morally grounded and socially aware.",
      "We draw inspiration from the timeless wisdom of the Vedas, the Gita, and Buddhist philosophy to incorporate values of empathy, discipline, and self-awareness into our pedagogy. These are not add-ons but integral threads woven into every classroom interaction.",
      "Our mission is to create institutions that prepare young people for a balanced life and strong character — citizens who contribute positively to their communities and lead with conviction and compassion.",
    ],
  },
  {
    name: "Mamta Kapoor",
    role: "Executive Director, Academic",
    image:
      "https://khaitanworld.com/wp-content/uploads/2022/09/mamta_founder_new.jpg",
    paragraphs: [
      "We live in a rapidly changing world that demands far more than rote knowledge. Our students need skills, attitudes, and the confidence to navigate complexity with grace. Khaitan World School is built around six pillars that ensure every learner receives a comprehensive, well-rounded education.",
      "Our teachers are not mere instructors — they are guides who inspire students to explore, question, and inquire. The classroom at KWS is a space for dialogue, discovery, and creative expression, where curiosity is celebrated and every voice matters.",
      "We see the relationship between parents and the school as a sacred partnership — vasudhaiva kutumbakam, the world is one family. When home and school work in harmony, children flourish in ways that neither can achieve alone.",
    ],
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

export default function DirectorsMessagePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2024/12/directorup.jpg)",
          }}
          role="img"
          aria-label="Directors — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            DIRECTORS&apos; MESSAGE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Insights from our directors on pedagogy and the future of learning.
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
            <div className="flex-1 min-w-0 space-y-16">
              {directors.map((director, idx) => (
                <motion.div
                  key={director.name}
                  {...stagger(idx * 0.15)}
                  className={`rounded-2xl p-8 md:p-12 ${
                    idx % 2 === 0 ? "bg-cream" : "bg-white border border-gray-100 shadow-sm"
                  }`}
                >
                  <div
                    className={`flex flex-col md:flex-row gap-10 ${
                      idx % 2 === 1 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Portrait */}
                    <div className="md:w-64 shrink-0">
                      <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={director.image}
                          alt={director.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-charcoal mt-6">
                        {director.name}
                      </h3>
                      <p className="text-warm-gray text-sm">{director.role}</p>
                    </div>

                    {/* Text */}
                    <div className="flex-1 space-y-5 text-warm-gray leading-relaxed">
                      <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6">
                        {director.name.split(" ")[0]}&apos;s{" "}
                        <span className="text-maroon">Message</span>
                      </h2>
                      {director.paragraphs.map((p, pi) => (
                        <p key={pi}>{p}</p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Founder Banner */}
              <motion.div {...fadeUp}>
                <Link
                  href="/about/chairman-message"
                  className="block rounded-2xl bg-maroon p-8 md:p-12 text-center hover:bg-maroon/90 transition-colors"
                >
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">
                    Message from the Founder
                  </h3>
                  <p className="text-white/80 text-sm">
                    Read the Chairman&apos;s vision for Khaitan World School &rarr;
                  </p>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
