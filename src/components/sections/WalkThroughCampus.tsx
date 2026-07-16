"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "Walk through the campus." section
 * (khaitan-world-ghaziabad.vercel.app): a full-viewport muted looping video
 * with the copy overlaid on the left, over the dark #221d22 base.
 */
const WALKTHROUGH_VIDEO = "/videos/walkthrough-web.mp4";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function WalkThroughCampus() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Play the film only while the section is on screen; pause it otherwise.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative min-h-[600px] h-screen overflow-hidden bg-[#221d22]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      {/* Full-bleed background video — playback gated by visibility */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={WALKTHROUGH_VIDEO} type="video/mp4" />
      </video>

      {/* Readability overlays — same treatment as the hero */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(rgba(33,28,33,0.46) 0%, rgba(33,28,33,0) 20%, rgba(33,28,33,0) 42%, rgba(33,28,33,0.86) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(33,28,33,0.52) 0%, rgba(33,28,33,0.12) 42%, rgba(33,28,33,0) 66%)",
        }}
      />

      {/* Copy — left aligned, vertically centered */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
        <motion.p
          {...fadeUp}
          className="text-[#b8996f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4"
        >
          Take a look inside
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="text-[#faf7f2] font-extrabold text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] max-w-[9em] mb-5"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          Walk through the{" "}
          <span className="whitespace-nowrap">
            <MarkerWord>campus</MarkerWord>.
          </span>
        </motion.h2>
        <motion.p
          {...fadeUp}
          className="max-w-[27rem] text-[1.05rem] md:text-[1.2rem] leading-[1.6] text-[#faf6f2]/92"
        >
          A boutique campus on NH-58: learning studios, a central atrium,
          sports fields, studios for the arts, and spaces designed as the
          third teacher.
        </motion.p>
      </div>
    </section>
  );
}
