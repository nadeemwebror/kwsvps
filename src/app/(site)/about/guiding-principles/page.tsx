"use client";

import { motion } from "framer-motion";
import { ImagePlus, Quote } from "lucide-react";
import { PENDING_MEDIA } from "@/lib/constants";

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const fadeLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const fadeRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Values — 3×3 mosaic: a string names a value card, an object is a
    photo tile, `null` still renders the dashed photo placeholder       */
/* ------------------------------------------------------------------ */

type ValuesCell = string | { image: string; alt: string } | null;

const VALUES_GRID: ValuesCell[] = [
  { image: "/assets/accountability.jpg", alt: "Accountability is there" },
  "Accountability",
  { image: "/assets/safety.jpg", alt: "Safety" },
  "Respect", "Integrity", "Safety",
  { image: "/assets/value-respect.jpg", alt: "Sports Fun Fiesta at Khaitan World School" },
  "Empathy and Ethics",
  { image: "/assets/empathy.jpg", alt: "Empathy and Ethics" },
  
];



const values = [
  {
    title: "Accountability",
    description:
      "We take ownership for our actions and mistakes, and ensure tasks are completed on time with dedication and care.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-14 h-14"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
        />
      </svg>
    ),
  },
  {
    title: "Respect",
    description:
      "We treat everyone with kindness and dignity, value diverse perspectives, and show appreciation for others' efforts, time, and space.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-14 h-14"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
        />
      </svg>
    ),
  },
  {
    title: "Integrity",
    description:
      "We do what is right, even when no one is watching, honor my commitments and uphold trust in all my actions.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-14 h-14"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
        />
      </svg>
    ),
  },
  {
    title: "Safety",
    description:
      "Create a safe and caring space where everyone feels valued, protected and supported in all aspects of school life; ensuring physical, emotional, and digital well-being for all.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-14 h-14"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
  {
    title: "Empathy and Ethics",
    description:
      "We listen to others with an open heart and mind, consider their feelings and needs, and act with fairness and compassion in every decision we make.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-14 h-14"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Commitment — six pillars                                           */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    title: "Academic Excellence",
    description:
      "Academic excellence extends beyond grades; it's about equipping students for a dynamic, ever-changing world with critical thinking and creative problem-solving.",
    image: "/assets/pillar-academic-excellence.jpg",
  },
  {
    title: "Emotional Resilience",
    description:
      "Emotional resilience is a cornerstone of student success, empowering students to manage stress, express emotions positively, and navigate challenges with confidence.",
    image: "/assets/pillar-emotional-resilience.jpg",
  },
  {
    title: "Technology & Innovation",
    description:
      "Preparing students for a future where technology and innovation are essential, through experiences that go beyond conventional learning.",
    image: "/assets/pillar-technology-innovation.jpg",
  },
  {
    title: "Physical Wellness",
    description:
      "Physical wellness is fundamental to a balanced educational journey, encouraging healthy habits and a lifelong commitment to well-being.",
    image: "/assets/pillar-physical-wellness.jpg",
  },
  {
    title: "Creative Expression",
    description:
      "Creative expression develops confidence, emotional intelligence, and critical thinking that empower innovative problem-solving.",
    image: "/assets/pillar-creative-expression.jpg",
  },
  {
    title: "Citizen Leaders",
    description:
      "Empowering students to become responsible, compassionate citizen leaders with integrity, empathy, and social awareness.",
    image: "/assets/pillar-citizen-leaders-road-safety.jpg",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function GuidingPrinciplesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/prupose.jpg)" }}
          role="img"
          aria-label="Our Guiding Principles — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Our Guiding Principles
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            The purpose, values and commitments that drive everything we do at
            Khaitan World School.
          </motion.p>
        </div>
      </section>

      {/* ── Our Purpose ─────────────────────────────────────────────── */}
      <section id="our-purpose" className="bg-light-gray py-10 md:py-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-8 text-center"
          >
            Our <span className="text-maroon">Purpose</span>
          </motion.h2>

          {/* Vision — image left, text right */}
          <div className="flex flex-col md:flex-row gap-10 items-center mb-12">
            <motion.div {...fadeLeft} className="w-full md:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/our-vision.jpg"
                  alt="Our Vision"
                  className="w-full h-80 object-cover"
                />
              </div>
            </motion.div>
            <motion.div {...fadeRight} className="w-full md:w-1/2">
              <h3 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-4">
                Our <span className="text-maroon">Vision</span>
              </h3>
              <div className="w-16 h-1 bg-maroon rounded-full mb-6" />
              <p className="text-warm-gray leading-relaxed text-base">
                Our vision is to nurture a resilient, responsible and
                compassionate school community where students, teachers and
                parents are valued partners in learning. Together, we raise
                life-long learners who are inspired to become happy, confident
                and successful change agents.
              </p>
            </motion.div>
          </div>

          {/* Mission — text left, image right */}
          <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
            <motion.div {...fadeRight} className="w-full md:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/our-mission.jpg"
                  alt="Our Mission"
                  className="w-full h-80 object-cover"
                />
              </div>
            </motion.div>
            <motion.div {...fadeLeft} className="w-full md:w-1/2">
              <h3 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-4">
                Our <span className="text-maroon">Mission</span>
              </h3>
              <div className="w-16 h-1 bg-maroon rounded-full mb-6" />
              <p className="text-warm-gray leading-relaxed text-base">
                We are committed to provide quality learning experiences in a
                caring, inspiring and creative environment. We aspire to enable
                all learners to recognize and achieve their greatest potential
                and empower them with the knowledge, skills and attitude they
                need to become active, responsible and engaged citizens.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Values ──────────────────────────────────────────────── */}
      <section id="our-values" className="bg-[#faf7f2] py-10 md:py-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-8">
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
              School <span className="text-maroon">Values</span>
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-2xl mx-auto">
              Our values are the foundation of our school community. They shape
              how we learn, grow, and interact with one another every day.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {VALUES_GRID.map((cell, index) => {
              const photo = typeof cell === "object" && cell !== null ? cell : null;
              const value =
                typeof cell === "string"
                  ? values.find((v) => v.title === cell)
                  : undefined;

              return (
                <motion.div
                  key={
                    photo?.image ?? (typeof cell === "string" ? cell : `placeholder-${index}`)
                  }
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                    ease: "easeOut" as const,
                  }}
                  className={
                    photo
                      ? /* relative + absolute img so the photo fills the tile
                           without its intrinsic height stretching the row */
                        "relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 min-h-[220px]"
                      : value
                        ? "bg-light-gray rounded-2xl px-8 py-6 shadow-sm border border-gray-100"
                        : "border-2 border-dashed border-warm-gray/40 bg-light-gray/60 rounded-2xl flex flex-col items-center justify-center gap-2 text-warm-gray/80 min-h-[220px]"
                  }
                >
                  {photo ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : value ? (
                    <>
                      <div className="text-maroon mb-5">{value.icon}</div>
                      <h3 className="font-heading text-charcoal text-xl font-bold mb-3">
                        {value.title}
                      </h3>
                      <p className="text-warm-gray text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </>
                  ) : (
                    <>
                      <ImagePlus size={28} className="opacity-60" />
                      <span className="text-xs font-medium">
                        Image Placeholder
                      </span>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Principal's Message */}
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-8">
              Principal&apos;s <span className="text-maroon">Message</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="w-full md:w-72 shrink-0">
                {PENDING_MEDIA.ourValues.principalPortrait ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PENDING_MEDIA.ourValues.principalPortrait}
                    alt="Anshu Sharma, Principal, Khaitan World School"
                    className="aspect-[3/4] w-full object-cover rounded-2xl shadow-md bg-light-gray"
                  />
                ) : (
                  <div className="aspect-[3/4] border-2 border-dashed border-warm-gray/40 bg-light-gray/60 rounded-2xl flex flex-col items-center justify-center gap-2 text-warm-gray/80">
                    <ImagePlus size={28} className="opacity-60" />
                    <span className="text-xs font-medium">
                      Image Placeholder
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="space-y-5 text-warm-gray leading-relaxed">
                  <Quote size={32} className="text-maroon/30" />
                  <p>
                    Every morning, as I watch our children walk through the
                    school gates, I am reminded that each one carries a world of
                    dreams, questions, and endless possibilities. At Khaitan
                    World School it is our privilege to nurture not only their
                    minds but also their hearts.
                  </p>
                  <p>
                    We are raising children in a world that is changing every
                    day. While we cannot predict what the future will look like,
                    we can prepare them to face it with confidence, kindness,
                    and an open mind. We want our learners to be curious enough
                    to ask questions, courageous enough to try something new,
                    humble enough to learn from others, and compassionate enough
                    to make a positive difference wherever they go.
                  </p>
                  <p>
                    At our school, every child is seen, heard, and valued. We
                    celebrate individuality, encourage diverse perspectives, and
                    believe that mistakes are not setbacks but opportunities to
                    grow. Our classrooms are places where children are inspired
                    to think freely, dream boldly, and discover the joy of
                    learning.
                  </p>
                  <p>
                    Education is most meaningful when schools and families walk
                    hand in hand. Thank you for trusting us with your children.
                    Together, let us help them become confident learners,
                    thoughtful individuals, and caring human beings who are
                    ready not just for the future, but to shape it with purpose
                    and empathy.
                  </p>
                </div>

                <p className="font-cursive text-3xl text-maroon mt-8">
                  Anshu Sharma
                </p>
                <p className="font-cursive text-xl text-warm-gray">Principal</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Our Commitment ──────────────────────────────────────────── */}
      <section
        id="our-commitment"
        className="bg-light-gray py-10 md:py-12 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4 text-center"
          >
            Our Six <span className="text-maroon">Pillars</span>
          </motion.h2>
          <motion.p
            {...fadeUp}
            className="text-warm-gray leading-relaxed mb-10 max-w-3xl mx-auto text-center"
          >
            At Khaitan World School, our commitment to holistic education is
            built on six interconnected pillars. Each one plays a vital role in
            shaping well-rounded individuals who are ready for the future.
          </motion.p>

          <div className="space-y-16">
            {pillars.map((pillar, i) => {
              const isEven = i % 2 === 0;
              const lastWord = pillar.title.split(" ").pop();
              const titleStart = pillar.title.split(" ").slice(0, -1).join(" ");

              return (
                <div
                  key={pillar.title}
                  className={`flex flex-col ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } gap-8 items-center`}
                >
                  <motion.div
                    {...(isEven ? fadeLeft : fadeRight)}
                    className="w-full md:w-1/2"
                  >
                    <div className="rounded-2xl overflow-hidden shadow-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-72 object-cover"
                      />
                    </div>
                  </motion.div>
                  <motion.div
                    {...(isEven ? fadeRight : fadeLeft)}
                    className="w-full md:w-1/2"
                  >
                    <span className="text-maroon/40 font-bold text-6xl leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mt-2 mb-4">
                      {titleStart} <span className="text-maroon">{lastWord}</span>
                    </h3>
                    <div className="w-12 h-1 bg-maroon rounded-full mb-4" />
                    <p className="text-warm-gray leading-relaxed">
                      {pillar.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
