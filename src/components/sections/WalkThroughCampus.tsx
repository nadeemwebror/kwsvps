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
  /* Set when the visitor silences the film by hand. Scrolling away and back
     re-arms sound by default, but never over an explicit choice to mute. */
  const mutedByVisitorRef = useRef(false);

  /*
   * The film runs with sound while the section is on screen, and is paused and
   * silenced the moment it leaves — so its audio never follows the visitor
   * down the page.
   *
   * Audible playback is not ours to grant, though: browsers only allow it once
   * the visitor has interacted with the page, and before that the play() below
   * rejects — some browsers pause the element merely for unmuting it. Falling
   * back to muted keeps the film running either way, and leaves the toggle to
   * turn sound on with the gesture the browser is holding out for.
   */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.muted = true;
          video.pause();
          return;
        }
        video.muted = mutedByVisitorRef.current;
        void video.play().catch(() => {
          video.muted = true;
          void video.play().catch(() => {});
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-[#221d22] lg:min-h-[600px] lg:h-[100vh] lg:h-[100svh]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      {/*
       * The film is 16:9. Filling a full-height section with it means scaling
       * until the height fits, and on a portrait viewport that pushes most of
       * the frame off-screen — a phone saw roughly the middle quarter of the
       * width, a vertical sliver with no readable subject in it. So below lg
       * the video keeps its own uncropped 16:9 box at the top of the section
       * and the copy stacks underneath on the same dark base. That covers
       * phones and portrait tablets, which is every viewport tall enough for
       * the crop to be the problem. From lg up the viewport is landscape
       * enough that little is lost, and the original full-bleed treatment with
       * the copy overlaid returns unchanged.
       */}
      <div className="relative w-full aspect-video lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
        {/* Playback gated by visibility. The browser takes the first <source>
            whose media query matches, so the narrow case has to come first. The
            poster covers the gap before the first frame decodes, instead of a
            black rectangle. */}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={WALKTHROUGH_POSTER}
          className="w-full h-full object-contain lg:object-cover"
        >
          <source
            src={WALKTHROUGH_VIDEO_MOBILE}
            media="(max-width: 767px)"
            type="video/mp4"
          />
          <source src={WALKTHROUGH_VIDEO_DESKTOP} type="video/mp4" />
        </video>

        {/* Light scrim — darkest on the left where the copy sits. Only earns
            its keep once the copy is over the video, which is lg and up. */}
        <div
          aria-hidden
          className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/35 via-black/12 to-black/0"
        />

        {/* Corner of the video itself while stacked; from lg this box is the
            whole section, so the toggle lands in the section's bottom-right.
            The WhatsApp button floats over the page rather than the video
            band, so nothing collides on the small layouts. */}
        <VideoSoundToggle
          videoRef={videoRef}
          label="campus walkthrough"
          onToggle={(muted) => {
            mutedByVisitorRef.current = muted;
          }}
          className="absolute bottom-3 right-3 lg:bottom-8 lg:right-8"
        />
      </div>

      {/* Copy — stacked under the video on the small layouts, overlaid and
          vertically centered from lg up */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 py-12 lg:py-0 lg:h-full flex flex-col justify-center">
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
