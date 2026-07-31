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

        <motion.div {...fadeUp} className="mx-auto w-full max-w-[420px]">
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
        </motion.div>
      </div>
    </section>
  );
}
