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
              {/* Touch screens have no hover, so below lg the reveal is simply
                  always on: the copy sits over the image exactly as the hover
                  state shows it, rather than in a block underneath that
                  doubles the card's height. From lg it goes back to being
                  hover-driven, so every hover class here is lg-gated (touch
                  browsers latch :hover on tap and would otherwise strand the
                  card mid-transition). */}
              {/* Below lg the card is a 4:3 box rather than a height the copy
                  pushes around: the image fills it, so a card that grew with
                  its description would crop the photo tighter than its
                  neighbours and no two cards in the column would frame alike.
                  The spacer and the copy share one grid cell, which makes 4:3 a
                  floor rather than a hard cap — the frame holds at every width
                  where the copy fits, and on a genuinely narrow card the box
                  gives way instead of clipping the text. */}
              <div className="group relative grid rounded-xl overflow-hidden shadow-lg lg:block lg:h-full lg:hover:shadow-2xl transition-shadow duration-300">
                <div aria-hidden className="col-start-1 row-start-1 aspect-4/3 lg:hidden" />

                {/* Image area. Below lg it is pulled out of the flow so the
                    copy laid over it is what sets the card's height; at lg the
                    image is back in the flow and its own height is the card. */}
                <div className="absolute inset-0 lg:relative lg:inset-auto">
                  {pillar.image ? (
                    <div
                      className="h-full lg:h-72 bg-cover bg-center transition-transform duration-700 lg:group-hover:scale-105"
                      style={{ backgroundImage: `url(${pillar.image})` }}
                    />
                  ) : (
                    <div className="h-full lg:h-72 bg-[#dcd7cd] flex flex-col items-center justify-center gap-2 text-[#221d22]/45">
                      <ImagePlus size={40} className="opacity-70" />
                      <span className="text-sm font-medium">
                        Image Placeholder
                      </span>
                    </div>
                  )}

                  {/* Slim strip — pillar name. Only for the resting state at
                      lg; below lg the overlay is always up and carries the
                      name itself, so the strip would just repeat it. */}
                  <div className="hidden lg:block absolute inset-x-0 bottom-0 bg-charcoal/40 backdrop-blur-[2px] px-5 py-1.5 text-center transition-opacity duration-300 lg:group-hover:opacity-0">
                    <h3
                      className="text-base font-bold text-white drop-shadow-lg"
                      style={{ fontFamily: "var(--font-fraunces), serif" }}
                    >
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                {/* Darkened image — permanent below lg, faded in on hover from
                    lg */}
                <div className="absolute inset-0 bg-black/60 lg:opacity-0 lg:transition-opacity lg:duration-500 lg:group-hover:opacity-100" />

                {/* Title dropping in from the top, description rising in from
                    the bottom. `my-auto` rather than `justify-center` does the
                    centring, because a centred flex child that outgrows its
                    scroll container puts its own top out of reach. */}
                <div className="col-start-1 row-start-1 flex flex-col px-5 py-4 text-center sm:px-6 sm:py-5 lg:absolute lg:inset-0 lg:py-0 lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100">
                  <div className="my-auto">
                    <h3
                      className="text-white text-xl lg:text-2xl font-bold drop-shadow-lg lg:-translate-y-6 lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
                      style={{ fontFamily: "var(--font-fraunces), serif" }}
                    >
                      {pillar.title}
                    </h3>
                    <div className="lg:translate-y-6 lg:opacity-0 lg:transition-all lg:duration-500 lg:delay-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      <p className="text-white/90 text-sm leading-relaxed drop-shadow mt-3">
                        {pillar.body}
                      </p>
                    </div>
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
