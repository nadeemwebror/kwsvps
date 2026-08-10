"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Phone } from "lucide-react";
import VideoSoundToggle from "@/components/ui/VideoSoundToggle";

/* The same campus film that runs on the homepage, reused as the hero backdrop.
   The poster is the film's own opening frame, so there is no jump from still
   to video once the first frame decodes — and it stays put as the backdrop if
   the video never loads at all. */
const HERO_VIDEO = "/videos/walkthrough-desktop.mp4";
const HERO_POSTER = "/videos/walkthrough-poster.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function CampusTourPage() {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  /* Set when the visitor silences the film by hand. Nothing below re-arms
     sound over an explicit choice to mute. */
  const mutedByVisitorRef = useRef(false);

  /*
   * The film runs with sound, and is paused and silenced the moment the hero
   * leaves the screen — so its audio never follows the visitor down the page,
   * and a film nobody is looking at stops costing bandwidth.
   *
   * Audible playback is not ours to grant, though: browsers only allow it once
   * the visitor has interacted with the page, and until then the unmuted
   * play() below rejects — some browsers pause the element merely for unmuting
   * it. Muted playback is the fallback so the picture runs either way, and the
   * first real interaction anywhere on the page is the gesture the browser was
   * holding out for, so sound is retried then.
   */
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    let onScreen = true;
    const playWithSound = () => {
      if (!onScreen) return;
      video.muted = mutedByVisitorRef.current;
      void video.play().catch(() => {
        video.muted = true;
        void video.play().catch(() => {});
      });
    };
    playWithSound();

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (!onScreen) {
          video.muted = true;
          video.pause();
          return;
        }
        playWithSound();
      },
      { threshold: 0.2 }
    );
    observer.observe(video);

    const retrySound = () => {
      if (video.muted && !mutedByVisitorRef.current) playWithSound();
    };
    /* Scrolling does not count as the interaction browsers are waiting for —
       only a pointer or key press does. */
    const gestures = ["pointerdown", "keydown", "touchstart"] as const;
    gestures.forEach((type) =>
      window.addEventListener(type, retrySound, { once: true, passive: true })
    );

    return () => {
      observer.disconnect();
      gestures.forEach((type) => window.removeEventListener(type, retrySound));
    };
  }, []);

  return (
    <>
      {/* ══════ HERO — Full-width walkthrough video with overlay ══════ */}
      <section className="relative w-full aspect-square flex items-end overflow-hidden md:aspect-auto md:h-hero">
        {/* `muted` and `playsInline` are what make autoplay permitted at all —
            without them the browser refuses to start, and iOS takes the film
            fullscreen instead of leaving it in the page. */}
        <video
          ref={heroVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_POSTER}
          aria-label="A walk through the Khaitan World School campus"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        {/* Much deeper than the scrim the still image needed. The copy now sits
            over a moving picture, so it has to survive every shot rather than
            one chosen frame — and the film's brightest are whiteboards and
            sunlit walls, against which white text at the old 0.38 disappeared
            outright. Weighted to the bottom third, where the copy actually
            sits, so the top of the frame stays open. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.42) 45%, rgba(0,0,0,0.72) 80%, rgba(0,0,0,0.85) 100%)",
          }}
        />
        {/* Top-right on phones: the bottom-right corner there already belongs
            to the floating WhatsApp button and the hero copy runs the full
            width. From lg both are clear, so it returns to the usual corner. */}
        <VideoSoundToggle
          videoRef={heroVideoRef}
          label="campus walkthrough"
          onToggle={(muted) => {
            mutedByVisitorRef.current = muted;
          }}
          className="absolute top-4 right-4 lg:top-auto lg:bottom-8 lg:right-8"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" as const }}
            className="text-white/80 text-sm font-bold tracking-[0.3em] uppercase mb-3"
          >
            Experience KWS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Campus Tour
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Step inside our world-class campus. See where curiosity meets
            opportunity and every space is designed to inspire.
          </motion.p>
        </div>
      </section>


      {/* ══════ INTRO — Why visit KWS ══════ */}
      <section className="py-12 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-14">
            {/* Text */}
            <motion.div {...fadeUp} className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-6">
                See It to <span className="text-maroon">Believe It</span>
              </h2>
              <p className="text-warm-gray text-lg leading-relaxed mb-6">
                A campus tour is the best way to experience what makes Khaitan
                World School truly special. Walk through our corridors, peek into
                classrooms buzzing with collaborative learning, and witness the
                energy of a school that puts students at the centre of everything.
              </p>
              <p className="text-warm-gray text-lg leading-relaxed mb-8">
                Whether you are exploring schools for your child or simply
                curious about our approach to education, we invite you to visit
                us and see our campus come alive.
              </p>
              <Link
                href="#schedule"
                className="inline-flex items-center gap-2 bg-maroon text-white text-sm font-bold tracking-widest uppercase px-10 py-4 hover:bg-maroon-dark transition-colors"
              >
                <Calendar size={18} />
                Schedule Your Visit
              </Link>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="flex-1 w-full"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-pop shadow-lg">
                <Image
                  src="/assets/campus-tour-see-it.jpg"
                  alt="A parent being shown around a KWS corridor lined with student artwork"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════ SCHEDULE A VISIT — CTA section ══════ */}
      <section id="schedule" className="py-12 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Schedule a <span className="text-maroon">Visit</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              Tours are available daily by appointment during the school year.
              Choose a time that works best for you.
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Schedule info card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="flex-1 bg-[#faf7f2] rounded-2xl shadow-lg px-10 py-7 md:px-12 md:py-8"
            >
              <h3 className="font-heading text-2xl font-bold text-charcoal mb-8">
                Tour Details
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-maroon/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock size={20} className="text-maroon" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Tour Hours
                    </h4>
                    <p className="text-warm-gray mt-1">
                      Monday – Friday: 9:00 AM – 3:00 PM
                    </p>
                    <p className="text-warm-gray">
                      Saturday: 9:00 AM – 12:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-maroon/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Calendar size={20} className="text-maroon" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Duration
                    </h4>
                    <p className="text-warm-gray mt-1">
                      Approximately 60–90 minutes including Q&A session
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-maroon/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={20} className="text-maroon" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Meeting Point
                    </h4>
                    <p className="text-warm-gray mt-1">
                      Main Reception, Khaitan World School
                    </p>
                    <p className="text-warm-gray">
                      NH 58, Meerut Road, Ghaziabad
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-maroon/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone size={20} className="text-maroon" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Book by Phone
                    </h4>
                    <p className="text-warm-gray mt-1">
                      +91-9289121401 / +91-9289121402
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-maroon text-white text-sm font-bold tracking-widest uppercase px-10 py-4 hover:bg-maroon-dark transition-colors"
                >
                  <Calendar size={18} />
                  Book a Tour
                </Link>
                <a
                  href="tel:+919289121401"
                  className="inline-flex items-center gap-2 border-2 border-maroon text-maroon text-sm font-bold tracking-widest uppercase px-8 py-4 hover:bg-maroon-dark hover:text-white transition-colors"
                >
                  <Phone size={18} />
                  Call Us
                </a>
              </div>
            </motion.div>

            {/* Map embed */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
              className="flex-1 rounded-2xl overflow-hidden shadow-lg min-h-[400px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.9762!2d77.4158!3d28.6737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1b5e3e3e3e3%3A0x1234567890abcdef!2sKhaitan%20World%20School!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KWS Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

    </>
  );
}
