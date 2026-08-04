"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const directors = [
  {
    name: "Mamta Kapoor",
    role: "Executive Director",
    image:
      "/assets/mamta_founder_new.jpeg",
    paragraphs: [
      "Education, for me, has always been more than a profession; it is a lifelong commitment to helping children discover who they are and what they can become.",
      "Every child enters school with a unique story, voice, strength and possibility. Our responsibility as educators is not to make children fit into predetermined moulds, but to create environments in which they feel known, valued and empowered to grow.",
      "I believe deeply in academic rigour, but academic achievement alone cannot be the final purpose of education. The world our children will inherit will require them to think independently, communicate with confidence, make responsible choices and respond to uncertainty with courage and adaptability. They will need knowledge, but they will also need empathy, resilience, curiosity, integrity and a strong sense of self.",
      "This is why student agency and social-emotional well-being remain pivotal. Children must have opportunities to ask questions, exercise choice, take ownership of their learning, learn from failure and discover that their voice matters. When children feel emotionally secure, intellectually challenged and genuinely trusted, meaningful learning becomes possible.",
      "As an educator, school leader and mother, I remain convinced that the true measure of education is not simply how well children perform while they are in school, but who they become because of it.",
      "Our greatest responsibility is to prepare them not only to be exam-ready, but to be life-ready and future-ready, confident in their abilities, compassionate in their choices and prepared to contribute meaningfully to the world they will inherit.",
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
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/executive-director-message.jpeg)",
          }}
          role="img"
          aria-label="Directors — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            EXECUTIVE DIRECTOR&apos;S MESSAGE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Insights from our executive director on pedagogy and the future of learning.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0 space-y-16">
              {directors.map((director, idx) => (
                <motion.div
                  key={director.name}
                  {...stagger(idx * 0.15)}
                  className={`rounded-2xl px-8 py-6 md:px-12 md:py-8 ${
                    idx % 2 === 0 ? "bg-[#faf7f2] shadow-sm" : "bg-[#faf7f2] border border-gray-100 shadow-sm"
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
                        Executive Director&apos;s{" "}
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
              {/* <motion.div {...fadeUp}>
                <Link
                  href="/about/chairman-message"
                  className="block rounded-2xl bg-maroon px-8 py-6 md:px-12 md:py-8 text-center hover:bg-maroon/90 transition-colors"
                >
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">
                    Message from the Founder
                  </h3>
                  <p className="text-white/80 text-sm">
                    Read the Chairman&apos;s vision for Khaitan World School &rarr;
                  </p>
                </Link>
              </motion.div> */}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
