"use client";

import { motion } from "framer-motion";
import HeroBackground from "@/components/ui/HeroBackground";

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ChairmanMessagePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full aspect-square flex items-end md:aspect-auto md:h-hero">
        <HeroBackground
          src="/assets/aniup1.jpg"
          alt="Chairman Anirudh Khaitan"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-10 md:pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            CHAIRMAN&apos;S MESSAGE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            A vision for holistic education from our Chairman, Anirudh Khaitan.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-2xl px-8 py-6 md:px-12 md:py-8"
              >
                <div className="flex flex-col md:flex-row gap-10">
                  {/* Portrait */}
                  <div className="md:w-72 shrink-0">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/assets/chairman-anirudh-khaitan.jpg"
                        alt="Anirudh Khaitan — Chairman"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-charcoal mt-6">
                      Anirudh Khaitan
                    </h3>
                    <p className="text-warm-gray text-sm">Chairman</p>
                  </div>

                  {/* Message */}
                  <div className="flex-1 space-y-5 text-warm-gray leading-relaxed">
                    <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6">
                      Chairman&apos;s <span className="text-maroon">Message</span>
                    </h2>

                    <p className="font-serif text-charcoal text-xl md:text-2xl italic leading-snug border-l-4 border-maroon pl-5">
                      &ldquo;The most important thing in life is
                      communication.&rdquo;
                    </p>

                    <p>
                      For me, the heart of it is clarity and simplicity. When you
                      can share your ideas clearly and truly connect with the
                      people around you, you begin to reach your real potential.
                    </p>

                    <p>
                      This belief is what drives the way we run our schools. Across
                      all our schools, our whole ethos is built on one idea:
                      helping children grow into confident, effective
                      communicators.
                    </p>

                    <p>
                      I have spent more than twenty years in education, and not a
                      day goes by that I don&apos;t feel lucky to be part of it. I
                      have watched this whole landscape change enormously over
                      those years, but one thing never changes. We are still
                      working with small humans. These little people look up to us
                      to teach them the right values, and they trust us to get them
                      ready for the world outside. This is a big responsibility,
                      and it has to be met honestly.
                    </p>

                    <p>
                      At Khaitan Education Centre, we never treat a child as a test
                      score. Academics matter, of course, but so do sport, the
                      arts, service, and the everyday work of building character.
                      We are not only teaching students. We are helping to raise
                      good human beings and responsible citizens.
                    </p>

                    <p>
                      None of this happens without exceptional teachers, which is
                      why our teachers sit at the centre of everything we do. We
                      keep investing in them, and we give them the best tools
                      available today, including a careful and responsible use of
                      technology and AI. But at Khaitan, technology will always
                      support good teaching, never replace it.
                    </p>

                    <p>
                      To our parents: thank you for trusting us with what matters
                      most to you. Education is a partnership, and we are proud to
                      walk this road alongside you.
                    </p>

                    <p>
                      Welcome to the Khaitan family! Let&apos;s build something
                      wonderful together.
                    </p>

                    <p className="font-serif text-charcoal font-semibold pt-4">
                      — Anirudh Khaitan
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Video Section */}
              <motion.div
                {...fadeUp}
                className="mt-12"
              >
                <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
                  {/* referrerPolicy is load-bearing: the host serves the site
                      behind an nginx that injects `Referrer-Policy: same-origin`,
                      which strips the Referer from the embed request. YouTube
                      cannot then verify the embedding domain and the player dies
                      with "Error 153 — Video player configuration error". The
                      attribute overrides the document policy for this request. */}
                  <iframe
                    src="https://www.youtube.com/embed/I1l1sEdt9Ws"
                    title="Anirudh Khaitan Introduction — Chairman, Khaitan World School"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
