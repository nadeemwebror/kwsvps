"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MarkerWord from "@/components/ui/MarkerWord";
import VideoSoundToggle from "@/components/ui/VideoSoundToggle";

/*
 * Replica of the reference "Walk through the campus." section
 * (khaitan-world-ghaziabad.vercel.app): a full-viewport muted looping video
 * with the copy overlaid on the left, over the dark #221d22 base.
 */
/*
 * Two encodes of the same 83-second film — nothing is trimmed, they differ
 * only in resolution and bitrate. The original was a single 1080p file at
 * 7.3 Mbps (72MB), which every phone pulled in full over mobile data for what
 * renders as a heavily-cropped, scrimmed background.
 */
const WALKTHROUGH_VIDEO_DESKTOP = "/videos/walkthrough-desktop.mp4";
const WALKTHROUGH_VIDEO_MOBILE = "/videos/walkthrough-mobile.mp4";
const WALKTHROUGH_POSTER = "/videos/walkthrough-poster.jpg";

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
      className="relative min-h-[520px] sm:min-h-[600px] h-[100vh] h-[100svh] overflow-hidden bg-[#221d22]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      {/* Full-bleed background video — playback gated by visibility */}
      {/* The browser takes the first <source> whose media query matches, so the
          narrow case has to come first. The poster covers the gap before the
          first frame decodes, instead of a black rectangle. */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster={WALKTHROUGH_POSTER}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src={WALKTHROUGH_VIDEO_MOBILE}
          media="(max-width: 767px)"
          type="video/mp4"
        />
        <source src={WALKTHROUGH_VIDEO_DESKTOP} type="video/mp4" />
      </video>

      {/* Light scrim — darkest on the left where the copy sits */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/12 to-black/0"
      />

      {/* Lifted clear of the WhatsApp button that floats bottom-right on
          small screens; the desktop side rails sit vertically centred, so
          they are not in the way. */}
      <VideoSoundToggle
        videoRef={videoRef}
        label="campus walkthrough"
        className="absolute bottom-24 right-4 lg:bottom-8 lg:right-8"
      />

      {/* Copy — left aligned, vertically centered */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-6 flex flex-col justify-center">
        <motion.p
          {...fadeUp}
          className="text-[#b8996f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4"
        >
          Take a look inside
        </motion.p>
        <motion.h2
          {...fadeUp}
          className="text-[#faf7f2] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] max-w-[9em] mb-5"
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
