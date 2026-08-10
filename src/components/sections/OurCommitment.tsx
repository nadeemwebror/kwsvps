"use client";

import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * "Our commitment — Six pillars of excellence." Built on the same card as the
 * Academics grid above: an image with a slim title strip, which darkens on
 * hover to bring the title and the pillar's description forward. No checklist
 * here — the description carries the card on its own. Below lg there is no
 * hover to reveal that description, so the card renders it inline instead.
 *
 * `image` is empty on every pillar for now, so each card shows the shared
 * "Image Placeholder" panel; point it at a file in public/assets/ to fill one
 * in (e.g. "/assets/commitment/academic-excellence.jpg").
 */

const pillars = [
  {
    title: "Academic Excellence",
    body: "Critical thinking, creative problem-solving and adaptability through project-based learning.",
    image: "/assets/commitment/academic-excellence.jpg",
  },
  {
    title: "Social Emotional Well-being",
    body: "The tools to manage stress, express emotions positively and meet challenges with confidence.",
    image: "/assets/commitment/social-emotional-wellbeing.jpg",
  },
  {
    title: "Citizen Leaders",
    body: "Leadership, social responsibility and civic engagement, led with integrity and empathy.",
    image: "/assets/commitment/citizen-leaders.jpg",
  },
  {
    title: "Creative Expression",
    body: "Confidence, emotional intelligence and an innovative mindset through the arts.",
    image: "/assets/commitment/creative-expression.jpg",
  },
 

  {
    title: "Sports & Physical Education",
    body: "Healthy habits, fitness and a lifelong commitment to wellbeing.",
    image: "/assets/commitment/sports-physical-education.jpg",
  },
  {
    title: "Technology & Innovation",
    body: "Technology-rich experiences that prepare students for the fourth industrial revolution.",
    image: "/assets/commitment/technology-innovation.jpg",
  },
  
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function OurCommitment() {
  return (
    <section
      className="py-14 bg-[#f2ece2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-10">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Our commitment
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Six pillars of{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>excellence</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-xl mx-auto">
            Every part of KWS, the building, the teachers and the curriculum,
            is built to help each child become a better human being.
          </p>
        </motion.div>

        {/* Same expanding row as Academics: three to a row at lg, and the
            hovered card widens while its neighbours give up the space */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap gap-6"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={itemVariants}
              className="min-w-0 [flex:1_1_100%] md:[flex:1_1_40%] lg:[flex:1_1_28%] lg:hover:[flex:3.2_1_28%] transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
            >
              {/* Below lg the card is image + a readable body; from lg it
                  collapses back to the bare image the hover state acts on, so
                  every hover-driven class here is lg-gated (touch browsers
                  latch :hover on tap and would otherwise leave the title strip
                  faded out). */}
              <div className="group relative flex h-full flex-col rounded-xl overflow-hidden shadow-lg lg:hover:shadow-2xl transition-shadow duration-300 bg-white border border-[#211921]/10 lg:bg-transparent lg:border-0">
                {/* Image area */}
                <div className="relative">
                  {pillar.image ? (
                    <div
                      className="h-52 sm:h-60 lg:h-72 bg-cover bg-center transition-transform duration-700 lg:group-hover:scale-105"
                      style={{ backgroundImage: `url(${pillar.image})` }}
                    />
                  ) : (
                    <div className="h-52 sm:h-60 lg:h-72 bg-[#dcd7cd] flex flex-col items-center justify-center gap-2 text-[#221d22]/45">
                      <ImagePlus size={40} className="opacity-70" />
                      <span className="text-sm font-medium">
                        Image Placeholder
                      </span>
                    </div>
                  )}

                  {/* Slim strip — pillar name, hidden while the card is hovered */}
                  <div className="absolute inset-x-0 bottom-0 bg-charcoal/40 backdrop-blur-[2px] px-5 py-1.5 text-center transition-opacity duration-300 lg:group-hover:opacity-0">
                    <h3
                      className="text-base font-bold text-white drop-shadow-lg"
                      style={{ fontFamily: "var(--font-fraunces), serif" }}
                    >
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                {/* Touch/small-screen body — the hover copy, always visible */}
                <div className="px-5 py-4 lg:hidden">
                  <p className="text-[#221d22]/70 text-[0.95rem] leading-[1.6]">
                    {pillar.body}
                  </p>
                </div>

                {/* Hover state (lg and up) — darkened image with the title
                    dropping in from the top and the description rising in from
                    the bottom */}
                <div className="hidden lg:block absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="hidden lg:flex absolute inset-0 flex-col items-center justify-center px-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <h3
                    className="text-white text-2xl font-bold drop-shadow-lg -translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    style={{ fontFamily: "var(--font-fraunces), serif" }}
                  >
                    {pillar.title}
                  </h3>
                  <div className="translate-y-6 opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-white/90 text-sm leading-relaxed drop-shadow mt-3">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
