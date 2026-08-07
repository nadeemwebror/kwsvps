"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  PARENT_GROUPS,
  PARENT_TESTIMONIALS,
  type ParentGroup,
  type Testimonial,
} from "@/lib/constants";

const TABS = ["Parents", "Teachers", "Students"] as const;

type Tab = (typeof TABS)[number];

/* Parents are split by wing (Foundation / Junior / Senior); Teachers is one
   flat list, and Students is always the calling page's own — see `students`. */
const testimonialsByTab: Record<"Teachers", Testimonial[]> = {
  Teachers: [
    {
      name: "Ms. Rekha Sharma",
      role: "Senior Faculty, Mathematics",
      text: "Teaching at Khaitan World School has been the most fulfilling chapter of my career. The school empowers us with resources, autonomy, and continuous professional development — allowing us to bring out the best in every child.",
      image: "",
    },
    {
      name: "Mr. Ankit Verma",
      role: "Head of Sports Department",
      text: "The emphasis on holistic development here is genuine, not just a tagline. I have the freedom to design programs that build character through sport, and the leadership truly values what we bring to the table.",
      image: "",
    },
    {
      name: "Ms. Priya Singh",
      role: "Primary Wing Coordinator",
      text: "Every day at KWS, I see the magic of child-centered learning in action. The school encourages innovation, values each teacher's expertise, and creates a community where both educators and students thrive together.",
      image: "",
    },
  ],
};

/* The tab that carries wing sub-pills, and where it reads its quotes. */
const groupedTabs = {
  Parents: PARENT_TESTIMONIALS,
} as const;

type GroupedTab = keyof typeof groupedTabs;

const isGrouped = (tab: Tab): tab is GroupedTab => tab in groupedTabs;

/* Only offer a wing whose list is actually filled — an empty group would leave
   the carousel with nothing to show. */
const filledGroups = (tab: GroupedTab) =>
  PARENT_GROUPS.filter((g) => groupedTabs[tab][g].length > 0);

/**
 * `tabs` limits which voices appear. `parentGroup` picks which wing the Parents
 * tab opens on. With `lockGroup` that wing is the only one — a wing page speaks
 * for its own families rather than offering the other two.
 */
export default function Testimonials({
  tabs = TABS,
  parentGroup = filledGroups("Parents")[0],
  lockGroup = false,
  students,
}: {
  tabs?: readonly Tab[];
  parentGroup?: ParentGroup;
  /** Show only `parentGroup`, with no wing pills to switch away from it. */
  lockGroup?: boolean;
  /**
   * The students whose voices this page shows. Student quotes are never
   * grouped by wing — they belong to the subject the page is about, so a page
   * that has none simply does not offer the tab.
   */
  students?: readonly Testimonial[];
}) {
  const [activeTab, setActiveTab] = useState<Tab>(tabs[0]);
  const [activeGroup, setActiveGroup] = useState<ParentGroup>(parentGroup);
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  /* Quotes run from two lines to two paragraphs, and a card that resizes to fit
     each one makes the carousel jump every six seconds. So the quote sits in a
     fixed window and the long ones open on demand. */
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const quoteRef = useRef<HTMLDivElement | null>(null);

  const groups = isGrouped(activeTab) && !lockGroup ? filledGroups(activeTab) : [];
  const showGroups = groups.length > 1;
  const items: readonly Testimonial[] =
    activeTab === "Students"
      ? (students ?? [])
      : isGrouped(activeTab)
        ? groupedTabs[activeTab][activeGroup]
        : testimonialsByTab[activeTab];
  const current = items[index];

  /* Every route to a different quote goes through here, because each one also
     has to close the card behind it — the fixed window is the resting state,
     not a mode you can carry from one quote to the next. */
  const goTo = useCallback((to: number | ((i: number) => number)) => {
    setIndex(to);
    setExpanded(false);
  }, []);

  const switchTab = (tab: Tab) => {
    setActiveTab(tab);
    goTo(0);
  };

  const switchGroup = (group: ParentGroup) => {
    setActiveGroup(group);
    goTo(0);
  };

  const next = useCallback(
    () => goTo((i) => (i + 1) % items.length),
    [goTo, items.length],
  );
  const prev = () => goTo((i) => (i - 1 + items.length) % items.length);

  /* An opened quote also holds the carousel — advancing out from under someone
     mid-read is the one thing autoplay must not do. */
  useEffect(() => {
    if (isPaused || expanded || items.length <= 1) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next, isPaused, expanded, items.length]);

  /* Group is part of the key so switching wings cross-fades the card, the same
     as stepping through the carousel. */
  const slideKey = `${activeTab}-${activeGroup}-${index}`;

  /* Whether a quote overflows the window is a question about the rendered text,
     not its length — the cursive face and the viewport both move the answer, so
     measure it rather than guess from a character count.

     It has to be measured from a ref callback, not an effect: AnimatePresence
     holds the outgoing card until its fade finishes, so at the moment a
     slide-keyed effect runs the incoming quote is not in the DOM yet and the
     measurement describes the quote being replaced. The ref callback runs when
     the new node actually attaches, which is the only moment it is the right
     text. Expanding never remounts the node, so this stays a collapsed-state
     reading, which is the only one that means anything. */
  const attachQuote = useCallback((el: HTMLDivElement | null) => {
    quoteRef.current = el;
    if (el) setIsOverflowing(el.scrollHeight > el.clientHeight + 1);
  }, []);

  useEffect(() => {
    if (expanded) return;
    const measure = () => {
      const el = quoteRef.current;
      if (el) setIsOverflowing(el.scrollHeight > el.clientHeight + 1);
    };
    /* The webfont lands after first paint and is taller than the fallback,
       which is exactly the case that decides a borderline quote. */
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [expanded]);

  /* A tab with every wing still empty has nothing to carousel through — drop
     the section rather than render a card with no quote in it. */
  if (!current) return null;

  const getInitials = (name: string) =>
    name
      .replace(/^(Ms\.|Mr\.|Mrs\.|Dr\.)\s*/i, "")
      .split(" ")
      .map((w) => w[0])
      .join("")
      .substring(0, 2);

  return (
    <section className="py-14 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-4">
            Voices of <span className="text-maroon">Trust</span>
          </h2>
          <p className="text-warm-gray text-lg max-w-2xl mx-auto">
            Real voices. Real stories. Hear from the families who have entrusted
            their children&apos;s education to Khaitan World School.
          </p>
        </motion.div>

        {/* Tab pills — always shown, so a single tab still labels whose voices these are */}
        {/* Wraps: three pills at their desktop padding measure ~396px, which
            does not fit a 320px screen on one line. */}
        <div
          className={`flex flex-wrap justify-center gap-2 sm:gap-3 ${
            showGroups ? "mb-4" : "mb-8 md:mb-10"
          }`}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => switchTab(tab)}
              className={`px-5 sm:px-8 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === tab
                  ? "bg-maroon text-white shadow-md"
                  : "border-2 border-maroon text-maroon hover:bg-maroon/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Wing sub-pills under the grouped tabs. Deliberately lighter than the tabs
            above — smaller, borderless when idle — so the two rows read as a
            hierarchy rather than six equal choices. At px-4 the three measure
            265px, so they hold one line inside a 320px screen's 272px column;
            flex-wrap is the fallback if the copy ever grows. */}
        {showGroups && (
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-8 md:mb-10">
            {groups.map((group) => (
              <button
                key={group}
                onClick={() => switchGroup(group)}
                aria-pressed={activeGroup === group}
                className={`px-4 sm:px-5 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-all duration-300 ${
                  activeGroup === group
                    ? "bg-maroon/10 text-maroon ring-1 ring-maroon/40"
                    : "text-warm-gray hover:bg-maroon/5 hover:text-maroon"
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        )}

        {/* Testimonial card */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* The side arrows are hidden below sm and reappear beneath the card,
              next to the dots. Kept inline, the two 54px buttons plus their
              gaps claimed 156px of a 320px screen, leaving the card ~52px of
              inner width — so the 160px avatar inside it pushed 84px past the
              edge of the page. */}
          <div className="flex items-center gap-6">
            {/* Left arrow */}
            <button
              onClick={prev}
              aria-label="Previous"
              className="hidden sm:block p-4 rounded-full bg-maroon text-white hover:bg-maroon-dark transition-colors duration-300 flex-shrink-0 shadow-md"
            >
              <ChevronLeft size={22} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={slideKey}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" as const }}
                className="flex-1 min-w-0"
              >
                {/* Background card */}
                <div className="bg-[#faf7f2] rounded-2xl shadow-lg px-5 sm:px-8 md:px-14 py-6 sm:py-7 md:py-9 flex flex-col md:flex-row items-center gap-6 sm:gap-10 md:gap-14 overflow-hidden">
                  {/* Circular photo — slides in from left */}
                  <motion.div
                    key={`img-${slideKey}`}
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" as const }}
                    className="flex-shrink-0"
                  >
                    {current.image ? (
                      <div className="w-28 h-28 sm:w-40 sm:h-40 md:w-52 md:h-52 rounded-full overflow-hidden relative ring-[5px] ring-maroon/30 shadow-lg">
                        <Image
                          src={current.image}
                          alt={current.name}
                          fill
                          sizes="(max-width: 639px) 112px, (max-width: 767px) 160px, 208px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-28 h-28 sm:w-40 sm:h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-maroon/15 to-maroon/5 flex items-center justify-center ring-[5px] ring-maroon/30 shadow-lg">
                        <span className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-maroon">
                          {current.monogram ?? getInitials(current.name)}
                        </span>
                      </div>
                    )}
                  </motion.div>

                  {/* Text + name/role — slides in from right */}
                  <motion.div
                    key={`txt-${slideKey}`}
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" as const }}
                    className="flex-1 text-center md:text-left"
                  >
                    <span className="font-serif text-6xl text-maroon/25 leading-none select-none block">
                      &ldquo;
                    </span>
                    {/* The window is a fixed five lines at either type size —
                        243.75px is 5 × the 48.75px desktop line, 195px is 5 ×
                        the 39px mobile one — so it always clips on a line
                        boundary rather than through one, and every collapsed
                        card is the same height whether the quote is two lines
                        or two paragraphs. */}
                    <div className="-mt-4 mb-6">
                      <div className="relative">
                        <div
                          ref={attachQuote}
                          className={
                            expanded
                              ? ""
                              : "h-[195px] md:h-[243.75px] overflow-hidden"
                          }
                        >
                          {/* Longer quotes arrive as blank-line separated
                              paragraphs; run together they read as one wall. */}
                          <div className="space-y-4">
                            {current.text.split("\n\n").map((paragraph, i) => (
                              <p
                                key={i}
                                className="font-cursive text-charcoal text-[24px] md:text-[30px] leading-relaxed"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        </div>
                        {/* Fades the cut line into the card so the clipped
                            sentence reads as continuing, not as ending badly. */}
                        {!expanded && isOverflowing && (
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-[#faf7f2]" />
                        )}
                      </div>
                      {/* Held open even with no button in it, so a short quote
                          and a clipped one still measure the same. */}
                      <div className="h-7 mt-2">
                        {isOverflowing && (
                          <button
                            onClick={() => setExpanded((v) => !v)}
                            aria-expanded={expanded}
                            className="text-maroon text-sm font-semibold tracking-wide underline underline-offset-4 decoration-maroon/40 hover:decoration-maroon hover:text-maroon-dark transition-colors duration-300"
                          >
                            {expanded ? "Show less" : "Read more"}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="w-12 h-[3px] bg-gradient-to-r from-maroon to-gold mb-4 mx-auto md:mx-0" />
                    <h4 className="font-heading text-xl font-bold text-maroon">
                      {current.name}
                    </h4>
                    <p className="text-warm-gray text-[16px] mt-1">{current.role}</p>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right arrow */}
            <button
              onClick={next}
              aria-label="Next"
              className="hidden sm:block p-4 rounded-full bg-maroon text-white hover:bg-maroon-dark transition-colors duration-300 flex-shrink-0 shadow-md"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Controls — dots on every size, flanked by the arrows on phones,
              where they no longer sit beside the card. */}
          <div className="flex justify-center items-center gap-3 mt-8 md:mt-10">
            <button
              onClick={prev}
              aria-label="Previous"
              className="sm:hidden w-11 h-11 shrink-0 grid place-items-center rounded-full bg-maroon text-white shadow-md"
            >
              <ChevronLeft size={20} />
            </button>

            {items.map((_, i) => (
              /* The visible dot stays 12px, but the button around it is 44px
                 so it can actually be tapped. */
              <button
                key={i}
                onClick={() => goTo(i)}
                className="h-11 px-1 grid place-items-center group"
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index}
              >
                <span
                  className={`block h-3 rounded-full transition-all duration-300 ${
                    i === index ? "bg-maroon w-8" : "bg-maroon/20 w-3 group-hover:bg-maroon/40"
                  }`}
                />
              </button>
            ))}

            <button
              onClick={next}
              aria-label="Next"
              className="sm:hidden w-11 h-11 shrink-0 grid place-items-center rounded-full bg-maroon text-white shadow-md"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
