"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "Hear from our parents — Families who chose
 * Khaitan." section (khaitan-world-ghaziabad.vercel.app): three portrait
 * parent-testimonial videos that play with sound on tap.
 *
 * Video/poster files live in public/assets/parents/.
 */

const parents = [
  {
    name: "Ms. Kiran",
    role: "KWS parent",
    video: "/assets/parents/parent-kiran.mp4",
    poster: "/assets/parents/poster-parent-kiran.jpg",
  },
  {
    name: "Ms. Narita Arora",
    role: "KWS parent",
    video: "/assets/parents/parent-narita-arora.mp4",
    poster: "/assets/parents/poster-parent-narita-arora.jpg",
  },
  {
    name: "Mr. Vijay Mohan",
    role: "KWS parent",
    video: "/assets/parents/parent-vijay-mohan.mp4",
    poster: "/assets/parents/poster-parent-vijay-mohan.jpg",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function FamiliesWhoChoseKhaitan() {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);

  const toggle = (i: number) => {
    const vid = refs.current[i];
    if (!vid) return;
    if (playing === i) {
      vid.pause();
      setPlaying(null);
      return;
    }
    refs.current.forEach((v, j) => {
      if (v && j !== i) v.pause();
    });
    vid.muted = false;
    void vid.play();
    setPlaying(i);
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
            Real parents on what the school has meant for their children. Tap a
            video to play with sound.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {parents.map((p, i) => (
            <motion.figure
              key={p.name}
              {...fadeUp}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: "easeOut" as const,
              }}
              className="rounded-2xl overflow-hidden bg-[#faf7f2] border border-[#211921]/12"
            >
              <button
                type="button"
                onClick={() => toggle(i)}
                className="relative block w-full aspect-[3/4] cursor-pointer group"
                aria-label={
                  playing === i
                    ? `Pause ${p.name}'s testimonial`
                    : `Play ${p.name}'s testimonial with sound`
                }
              >
                <video
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  src={p.video}
                  poster={p.poster}
                  playsInline
                  preload="metadata"
                  onEnded={() => setPlaying(null)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {playing !== i && (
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
              <figcaption className="px-5 py-4">
                <span className="block text-[#221d22] font-bold text-[1rem]">
                  {p.name}
                </span>
                <span className="block text-[#221d22]/60 text-[0.85rem]">
                  {p.role}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
