"use client";

import { useEffect, useState, type RefObject } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Mute/unmute control for a background video.
 *
 * The button reports and flips the element's muted state, nothing more —
 * when sound comes on, and whether it survives scrolling away, belongs to the
 * section that owns the video. Unmuting here counts as a user gesture, so it
 * is also the moment to start playback if the video sits paused: a browser
 * that refused audible autoplay will accept it now.
 *
 * `onToggle` reports the visitor's explicit choice so the owning section can
 * honour it rather than overriding it on the next visibility change.
 */
export default function VideoSoundToggle({
  videoRef,
  className = "",
  label = "video",
  onToggle,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Positioning classes — the button styles itself. */
  className?: string;
  /** Used in the accessible name, e.g. "campus walkthrough". */
  label?: string;
  /** Called with the new muted state when the visitor presses the button. */
  onToggle?: (muted: boolean) => void;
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

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;

    const next = !video.muted;
    video.muted = next;
    setMuted(next);
    onToggle?.(next);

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
