"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * "Hear from our parents — Families who chose Khaitan." A single portrait
 * testimonial film, centred, that plays with sound on tap.
 *
 * Video/poster files live in public/assets/parents/.
 */

const TESTIMONIAL = {
  video: "/assets/parents/parent-testimonial.mp4",
  poster: "/assets/parents/poster-parent-testimonial.jpg",
};

/* Placeholder quotes flanking the film — lorem until the real parent
   quotes come in. */
const QUOTES = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Lorem Ipsum",
    role: "Parent, Class V",
  },
  {
    quote:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure.",
    name: "Dolor Sit",
    role: "Parent, Class VIII",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function FamiliesWhoChoseKhaitan() {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const vid = ref.current;
    if (!vid) return;
    if (playing) {
      vid.pause();
      setPlaying(false);
      return;
    }
    vid.muted = false;
    void vid.play();
    setPlaying(true);
  };

  return (
    <section
      className="py-14 bg-[#f2ece2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-10">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Hear from our parents
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Families who chose{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>Khaitan</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-xl mx-auto">
            Real parents on what the school has meant for their children. Tap
            the video to play with sound.
          </p>
        </motion.div>

        {/* Quote · film · quote — the quotes stack under the video below lg */}
        <motion.div
          {...fadeUp}
          className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-6 lg:gap-8"
        >
          <QuoteCard {...QUOTES[0]} className="lg:order-1" />

          <div className="order-first lg:order-2 w-full max-w-[420px] shrink-0">
            <button
              type="button"
              onClick={toggle}
              className="relative block w-full aspect-[9/16] cursor-pointer group rounded-2xl overflow-hidden bg-[#faf7f2] border border-[#211921]/12"
              aria-label={
                playing
                  ? "Pause the parent testimonial"
                  : "Play the parent testimonial with sound"
              }
            >
              <video
                ref={ref}
                src={TESTIMONIAL.video}
                poster={TESTIMONIAL.poster}
                playsInline
                preload="metadata"
                onEnded={() => setPlaying(false)}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {!playing && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#bf1e24] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="#fcfaf6"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              )}
            </button>
          </div>

          <QuoteCard {...QUOTES[1]} className="lg:order-3" />
        </motion.div>
      </div>
    </section>
  );
}

function QuoteCard({
  quote,
  name,
  role,
  className = "",
}: {
  quote: string;
  name: string;
  role: string;
  className?: string;
}) {
  return (
    <figure
      className={`w-full max-w-[420px] lg:max-w-none lg:flex-1 lg:self-center rounded-[20px] bg-[#faf7f2] border border-[#211921]/12 p-7 ${className}`}
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="#bf1c23"
        opacity="0.22"
        aria-hidden="true"
      >
        <path d="M9.5 5C6.5 6.7 4.8 9.4 4.8 12.7v6.3h6.5v-6.5H8.1c0-2.4 1-4.1 3-5.2L9.5 5Zm9 0c-3 1.7-4.7 4.4-4.7 7.7v6.3h6.5v-6.5h-3.2c0-2.4 1-4.1 3-5.2L18.5 5Z" />
      </svg>
      <blockquote
        className="mt-4 text-[#221d22]/80 text-[1.02rem] leading-[1.7]"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        {quote}
      </blockquote>
      <figcaption className="mt-5 pt-4 border-t border-[#211921]/10">
        <span className="block text-[#221d22] font-semibold text-[0.95rem]">
          {name}
        </span>
        <span className="block text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.14em] mt-1">
          {role}
        </span>
      </figcaption>
    </figure>
  );
}
