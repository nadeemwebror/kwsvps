"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import { PROGRAMS, PLACEHOLDER_IMAGE, WING_HOVER_CONTENT } from "@/lib/programs";
import MarkerWord from "@/components/ui/MarkerWord";

const programs = PROGRAMS;

const hoverContent = WING_HOVER_CONTENT;

const beyondClassroomLinks = [
  { label: "Community Outreach", href: "/community-outreach" },
  { label: "Outbound Program", href: "/outbound-adventures" },
  { label: "Well-being & Counseling", href: "/wellbeing" },
];

/* Only show the range line when it names actual classes — the blanket
   "All Classes" / "All School" label is left off the cards. */
const hasClassRange = (range?: string) =>
  Boolean(range) && !/^all\b/i.test(range!.trim());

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

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

export default function LearningPrograms() {
  return (
    <section
      id="academics"
      /* scroll-mt clears the fixed 88px header when linked to as /#academics */
      className="py-14 bg-[#faf7f2] scroll-mt-[88px]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-10"
        >
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Academics
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            One school, every <MarkerWord>stage</MarkerWord> of the journey.
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-2xl mx-auto">
            From the foundational years to the senior school, each stage is
            built around where your child is right now, held together by our
            six pillars of excellence.
          </p>
        </motion.div>

        {/* 3-column grid of image cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap gap-6"
        >
          {programs.filter((value)=> value.isHomeVisible != false).map((program) => {
            /* Same copy the desktop hover overlay shows — rendered inline
               below lg, where there is no hover to reveal it. */
            const description =
              hoverContent[program.slug]?.description ?? program.cardDescription;
            const points = hoverContent[program.slug]?.points ?? [];

            return (
            <motion.div
              key={program.slug}
              variants={itemVariants}
              className="min-w-0 [flex:1_1_100%] md:[flex:1_1_40%] lg:[flex:1_1_28%] lg:hover:[flex:3.2_1_28%] transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
            >
              <Link
                href={program.href ?? `/academics/${program.slug}`}
                className="block h-full"
              >
                {/* Touch screens have no hover, so below lg the reveal is
                    simply always on: the copy sits over the image exactly as
                    the hover state shows it, rather than in a block underneath
                    that doubles the card's height. From lg it goes back to
                    being hover-driven, so every hover class here is lg-gated
                    (touch browsers latch :hover on tap and would otherwise
                    strand the card mid-transition). */}
                {/* Below lg the card is a 4:3 box rather than a height the copy
                    pushes around: the image fills it, so a card that grew with
                    its description would crop the photo tighter than its
                    neighbours and no two cards in the column would frame alike.
                    4:3 is the ratio most of these photos are shot at.
                    The spacer and the copy share one grid cell, which makes 4:3
                    a floor rather than a hard cap — the frame holds at every
                    width where the copy fits, and on a genuinely narrow card
                    the box gives way instead of clipping the text. */}
                <div className="group relative grid rounded-xl overflow-hidden cursor-pointer shadow-lg lg:block lg:h-full lg:hover:shadow-2xl transition-shadow duration-300">
                  <div aria-hidden className="col-start-1 row-start-1 aspect-4/3 lg:hidden" />

                  {/* Image area. Below lg it is pulled out of the flow so the
                      copy laid over it is what sets the card's height; at lg
                      the image is back in the flow and its own height is the
                      card. */}
                  <div className="absolute inset-0 lg:relative lg:inset-auto">
                    {program.heroImage === PLACEHOLDER_IMAGE ? (
                      <div className="h-full lg:h-72 bg-[#dcd7cd] flex flex-col items-center justify-center gap-2 text-[#221d22]/45">
                        <ImagePlus size={40} className="opacity-70" />
                        <span className="text-sm font-medium">
                          Image Placeholder
                        </span>
                      </div>
                    ) : (
                      <div
                        className="h-full lg:h-72 bg-cover bg-center transition-transform duration-700 lg:group-hover:scale-105"
                        style={{ backgroundImage: `url(${program.heroImage})` }}
                      />
                    )}

                    {/* Slim strip — title + class range. Only for the resting
                        state at lg; below lg the overlay is always up and
                        carries the title itself, so the strip would just
                        repeat it. */}
                    <div className="hidden lg:block absolute inset-x-0 bottom-0 bg-charcoal/40 backdrop-blur-[2px] px-5 py-1.5 text-center transition-opacity duration-300 lg:group-hover:opacity-0">
                      <h3
                        className="text-base font-bold text-white drop-shadow-lg"
                        style={{ fontFamily: "var(--font-fraunces), serif" }}
                      >
                        {program.title}
                      </h3>
                      {hasClassRange(program.classRange) && (
                        <p className="text-white/90 text-[11px] font-semibold leading-tight">
                          {program.classRange}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Darkened image — permanent below lg, faded in on hover
                      from lg */}
                  <div className="absolute inset-0 bg-black/60 lg:opacity-0 lg:transition-opacity lg:duration-500 lg:group-hover:opacity-100" />

                  {/* Centered content: title drops in from the top, the
                      program's cardDescription rises in from the bottom.
                      `my-auto` rather than `justify-center` does the centring,
                      because a centred flex child that outgrows its scroll
                      container puts its own top out of reach. */}
                  <div className="col-start-1 row-start-1 flex flex-col px-5 py-4 text-center sm:px-6 sm:py-5 lg:absolute lg:inset-0 lg:py-0 lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100">
                    <div className="my-auto">
                      <h3
                        className="text-white text-xl lg:text-2xl font-bold drop-shadow-lg lg:-translate-y-6 lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
                        style={{ fontFamily: "var(--font-fraunces), serif" }}
                      >
                        {program.title}
                      </h3>
                      {/* The class range lived in the strip that is now lg-only */}
                      {hasClassRange(program.classRange) && (
                        <p className="lg:hidden text-white/85 text-[11px] font-semibold uppercase tracking-[0.14em] mt-1 drop-shadow">
                          {program.classRange}
                        </p>
                      )}
                      <div className="lg:translate-y-6 lg:opacity-0 lg:transition-all lg:duration-500 lg:delay-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                        {/* Tighter on the narrowest phones so the copy still
                            clears the 4:3 frame without scrolling inside it:
                            at 360px the description, the three checkpoints and
                            the old spacing ran 22px past the frame. */}
                        <p className="text-white/90 text-sm leading-normal sm:leading-relaxed drop-shadow mt-2 sm:mt-3">
                          {description}
                        </p>
                        {points.length > 0 && (
                          <ul className="mt-2 space-y-1 sm:mt-3 sm:space-y-1.5 inline-block text-left">
                            {points.map((point) => (
                              <li
                                key={point}
                                className="flex items-center gap-2 text-white/90 text-sm drop-shadow"
                              >
                                <CheckIcon className="text-[#f87171]" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
            );
          })}
          {/* Invisible spacer — keeps the two cards in the last lg row at
              one-third width so they match the grid above */}
          <div aria-hidden className="hidden lg:block min-w-0 [flex:1_1_28%]" />
        </motion.div>

        {/* Beyond the classroom — reference-style row linking out to the
            three co-curricular sections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          /* `rounded-full` only once the row actually fits on one line. The
             label plus the three links need ~740px; below that the strip wraps,
             and a pill radius on a four-line block resolves to half its height
             — the corners swell into an ellipse that eats into the text. A
             fixed radius keeps the same soft-cornered look while stacked. */
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 bg-[#f2ece2] rounded-3xl lg:rounded-full px-5 sm:px-7 py-3 sm:py-4"
        >
          <span className="basis-full lg:basis-auto text-[#815b1f] text-[10.9px] font-bold uppercase tracking-[0.18em]">
            Beyond the classroom
          </span>
          {beyondClassroomLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              /* The 44px tap height is for touch; dropped at lg so the pill
                 keeps its original slim proportions on pointer devices, where
                 the bar's height is the design. */
              className="group inline-flex items-center min-h-11 lg:min-h-0 gap-1.5 text-[#8f151a] text-[0.92rem] font-semibold hover:underline underline-offset-4"
            >
              {label}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
