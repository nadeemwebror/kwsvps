"use client";

import { useEffect, useState, type RefObject } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Mute/unmute control for a background video.
 *
 * Background films autoplay muted — browsers block autoplay with sound — so
 * this is the only way a visitor can hear them. Unmuting counts as a user
 * gesture, so it is also the moment to start playback if the video was paused.
 *
 * Sound is opt-in every time: the video is remounted muted on each page load
 * rather than remembering a previous choice, so nobody is ambushed by audio.
 */
export default function VideoSoundToggle({
  videoRef,
  className = "",
  label = "video",
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Positioning classes — the button styles itself. */
  className?: string;
  /** Used in the accessible name, e.g. "campus walkthrough". */
  label?: string;
}) {
  const [muted, setMuted] = useState(true);

  // Keep the button in sync if anything else changes the element's volume.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => setMuted(video.muted);
    video.addEventListener("volumechange", sync);
    return () => video.removeEventListener("volumechange", sync);
  }, [videoRef]);

  /* Mute again once the film scrolls out of view. The hero keeps looping
     off-screen, so without this its audio would follow the visitor down the
     page. Sound is deliberately not restored on the way back — turning it on
     stays an explicit choice. */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.muted) {
          video.muted = true;
          setMuted(true);
        }
      },
      // Fires once less than half the film is on screen.
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [videoRef]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;

    const next = !video.muted;
    video.muted = next;
    setMuted(next);

    // Turning sound on while the film sits paused should also start it.
    if (!next && video.paused) void video.play().catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!muted}
      aria-label={muted ? `Turn on sound for the ${label}` : `Mute the ${label}`}
      title={muted ? "Turn on sound" : "Mute"}
      className={`z-20 grid place-items-center w-11 h-11 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm ring-1 ring-white/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${className}`}
    >
      {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
    </button>
  );
}
