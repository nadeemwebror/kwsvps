"use client";

import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * "Recognitions — Proof, not just promises." Same card as the Academics and
 * Our commitment grids: an image with a slim title strip that darkens on
 * hover to bring the title and the citation forward. Four to a row at lg.
 *
 * `image` is empty on every entry for now, so each card shows the shared
 * "Image Placeholder" panel; point it at a file in public/assets/ to fill one
 * in (e.g. "/assets/recognitions/times-school-survey.jpg").
 */

const recognitions = [
  {
    title: "Ranked #1",
    body: "Times School Survey, Ghaziabad Innovators Category, 2024 and 2025",
    image: "/assets/recognitions/times-school-survey.jpg",
    fit: "contain" as const,
  },
  {
    title: "Among Top 10 Schools",
    body: "Education World India School Rankings, Co-ed Day Schools category, 2024–25.",
    image: "/assets/recognitions/education-world-top-10.jpg",
  },
  {
    title: "Ranked #2 in Ghaziabad & #6 in India",
    body: "Education World India School Rankings, Learning Assessment & Outcomes Excellence, 2025–26.",
    image: "/assets/recognitions/education-world-india.jpg",
  },
  {
    title: "Microsoft Showcase School",
    body: "Microsoft, Selected for 2025–26.",
    image: "/assets/recognitions/microsoft-showcase-school.jpg",
    fit: "contain" as const,
  },
  {
    title: "Recycling Champion",
    body: "Unit for Nature pledge and sustainability recognition",
    image: "/assets/recognitions/recycling-champion.jpeg",
  },
  {
    title: "Global Standards with COBIS",
    body: "Completed the Council of British International Schools (COBIS) Affiliate School Programme in August 2026.",
    image: "/assets/recognitions/cobis-affiliate-school.jpg",
    fit: "contain" as const,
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

export default function Recognitions() {
  return (
    <section
      className="py-14 bg-[#f2ece2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-10">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Recognitions
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Proof, not just{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>promises</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-xl mx-auto">
            Independent surveys and bodies have recognised KWS across
            academics, innovation and sustainability.
          </p>
        </motion.div>

        {/* Three to a row at lg, so six fill two rows and each card is wide
            enough to read — squeezed onto one line they were down to ~185px,
            which left the contained certificates too small to make out. A 30%
            basis is what fits exactly three once the 24px gaps are counted; a
            fourth cannot fit and wraps. The hovered card still widens while its
            neighbours give up the space, as in the sections above. */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap gap-6"
        >
          {recognitions.map((recognition) => (
            <motion.div
              key={recognition.title}
              variants={itemVariants}
              className="min-w-0 [flex:1_1_100%] sm:[flex:1_1_45%] lg:[flex:1_1_30%] lg:hover:[flex:3.2_1_30%] transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
            >
              <div className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                {/* Image area, square. Award creatives and certificates carry
                    their own typography, so those are set `fit: "contain"` and
                    sit whole on white — the certificates are white-backed
                    themselves, so anything tinted showed as a visible border
                    around them; photographs fill the frame.
                    A square is what lets a contained certificate show at full
                    width — the old fixed 288px height was taller than a card is
                    wide once five share the row, so landscape certificates were
                    shrunk to fit the height and stranded in empty bands. */}
                {recognition.image ? (
                  <div
                    className={`aspect-square bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105 ${
                      recognition.fit === "contain"
                        ? "bg-contain bg-white"
                        : "bg-cover"
                    }`}
                    style={{ backgroundImage: `url(${recognition.image})` }}
                  />
                ) : (
                  <div className="aspect-square bg-[#dcd7cd] flex flex-col items-center justify-center gap-2 text-[#221d22]/45">
                    <ImagePlus size={40} className="opacity-70" />
                    <span className="text-sm font-medium">
                      Image Placeholder
                    </span>
                  </div>
                )}

                {/* Slim strip — award name, hidden while the card is hovered */}
                <div className="absolute inset-x-0 bottom-0 bg-charcoal/40 backdrop-blur-[2px] px-5 py-1.5 text-center transition-opacity duration-300 group-hover:opacity-0">
                  <h3
                    className="text-base font-bold text-white drop-shadow-lg"
                    style={{ fontFamily: "var(--font-fraunces), serif" }}
                  >
                    {recognition.title}
                  </h3>
                </div>

                {/* Hover state — darkened image with the title dropping in from
                    the top and the citation rising in from the bottom */}
                <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <h3
                    className="text-white text-2xl font-bold drop-shadow-lg -translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    style={{ fontFamily: "var(--font-fraunces), serif" }}
                  >
                    {recognition.title}
                  </h3>
                  <div className="translate-y-6 opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-white/90 text-sm leading-relaxed drop-shadow mt-3">
                      {recognition.body}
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
