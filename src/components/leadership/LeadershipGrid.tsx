"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { type Person, initials } from "@/lib/leadership";

/* ------------------------------------------------------------------ */
/*  Animation helper                                                   */
/* ------------------------------------------------------------------ */

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/*  Person card — framed photo, name, title                            */
/* ------------------------------------------------------------------ */

function PersonCard({
  person,
  i,
  onSelect,
}: {
  person: Person;
  i: number;
  onSelect?: (person: Person) => void;
}) {
  const clickable = Boolean(person.bio && onSelect);
  const [imgFailed, setImgFailed] = useState(false);
  // Same-size cards: long roles shrink their own font so the card keeps a
  // uniform height instead of growing taller than its neighbours.
  const role = person.role ?? "";
  const roleSize =
    role.length > 38
      ? "text-[11px]"
      : role.length > 26
      ? "text-xs"
      : "text-sm";
  return (
    <motion.div
      {...stagger((i % 4) * 0.08)}
      onClick={clickable ? () => onSelect!(person) : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect!(person);
              }
            }
          : undefined
      }
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-label={clickable ? `Read more about ${person.name}` : undefined}
      /* max-w keeps the cards compact — surplus track width falls into the
         gaps instead of inflating each card. Held at 190px so the 440×550
         source portraits render below their native size (crisp on 2× displays)
         rather than being upscaled. */
      className={`group relative mx-auto flex h-full w-full max-w-[190px] flex-col ${
        clickable
          ? "cursor-pointer focus:outline-none"
          : ""
      }`}
    >
      <div
        className={`relative flex flex-1 flex-col items-center overflow-hidden rounded-[22px] bg-[#faf7f2] pb-5 shadow-lg shadow-black/10 transition-all duration-300 ${
          clickable
            ? "group-hover:-translate-y-1.5 group-hover:shadow-2xl group-focus-visible:ring-2 group-focus-visible:ring-maroon"
            : "group-hover:-translate-y-1.5 group-hover:shadow-2xl"
        }`}
      >
        {/* Portrait panel runs flush to the card edges so the photo's white
            backdrop reads as the top half of the card. The sources are
            white-background cut-outs at mixed sizes (mostly 440×550, a couple
            near-square), so the image is `contain`-fitted: nothing is ever
            cropped, and the letterbox space disappears into the white panel.
            object-bottom keeps every portrait on the same shoulder line. */}
        <div className="relative mb-3.5 flex aspect-[9/10] w-full items-end justify-center overflow-hidden bg-white">
          {/* Initials placeholder — only when the photo is missing or fails to load */}
          {(!person.image || imgFailed) && (
            <span className="absolute bottom-2 flex h-28 w-28 items-center justify-center rounded-full bg-light-gray font-serif text-3xl text-maroon/40 select-none">
              {initials(person.name)}
            </span>
          )}
          {person.image && !imgFailed && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={(node) => {
                // Catches images that 404'd before React hydrated and could
                // attach onError (server-rendered <img>).
                if (node && node.complete && node.naturalWidth === 0) {
                  setImgFailed(true);
                }
              }}
              src={person.image}
              alt={person.name}
              onError={() => setImgFailed(true)}
              className="relative h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
        </div>
        {/* Text region — flex-1 so every card settles to the same height */}
        <div className="flex flex-1 flex-col items-center px-3.5">
          <h3 className="font-cursive font-bold text-maroon text-[20px] md:text-[22px] leading-tight text-center">
            {person.name}
          </h3>
          {person.role && (
            <p
              className={`text-charcoal ${roleSize} font-bold mt-1.5 leading-snug text-center`}
            >
              {person.role}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Bio modal                                                          */
/* ------------------------------------------------------------------ */

function PersonModal({
  person,
  onClose,
}: {
  person: Person | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!person) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [person, onClose]);

  return (
    <AnimatePresence>
      {person && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={person.name}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#faf7f2] shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 grid place-items-center w-9 h-9 rounded-full bg-[#faf7f2]/90 text-charcoal hover:bg-maroon hover:text-white shadow transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="grid sm:grid-cols-[minmax(0,260px)_1fr]">
              {/* Portrait */}
              <div className="flex items-center sm:items-start justify-center bg-gradient-to-br from-maroon to-maroon-dark sm:rounded-l-2xl p-6 sm:p-8">
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-xl overflow-hidden shrink-0 shadow-lg ring-1 ring-white/20">
                  <span className="absolute inset-0 flex items-center justify-center font-serif text-5xl text-white/40 select-none">
                    {initials(person.name)}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={person.image}
                    alt={person.name}
                    onError={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                    className="relative w-full h-full object-contain object-bottom"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="p-7 md:p-9">
                {person.role && (
                  <p className="text-maroon text-xs font-semibold uppercase tracking-[0.18em]">
                    {person.role}
                  </p>
                )}
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mt-2">
                  {person.name}
                </h2>
                <div className="h-px w-12 bg-gold my-5" />
                <div className="space-y-4">
                  {person.bio?.map((para, idx) => (
                    <p key={idx} className="text-warm-gray text-sm md:text-[15px] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Grid — renders the cards and manages the bio modal                 */
/* ------------------------------------------------------------------ */

export default function LeadershipGrid({ people }: { people: Person[] }) {
  const [selected, setSelected] = useState<Person | null>(null);

  return (
    <>
      {/* Flex-wrap (not grid) so an incomplete last row stays centered */}
      <div className="flex flex-wrap justify-center gap-5">
        {people.map((person, i) => (
          <div
            key={person.name}
            className="basis-[calc(50%-10px)] lg:basis-[calc(33.333%-14px)] xl:basis-[calc(25%-15px)]"
          >
            <PersonCard person={person} i={i} onSelect={setSelected} />
          </div>
        ))}
      </div>

      <PersonModal person={selected} onClose={() => setSelected(null)} />
    </>
  );
}
