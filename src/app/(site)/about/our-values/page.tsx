"use client";

import { motion } from "framer-motion";
import { ImagePlus, Quote } from "lucide-react";
import AboutSidebar from "@/components/ui/AboutSidebar";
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

/* ------------------------------------------------------------------ */
/*  Values data                                                        */
/* ------------------------------------------------------------------ */

/**
 * 3×3 mosaic layout — `null` renders a photo placeholder, a string renders the
 * matching card from `values`.
 */
const VALUES_GRID: (string | null)[] = [
  null, "Accountability", null,
  "Respect", "Integrity", "Safety",
  null, "Empathy and Ethics", null,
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
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OurValuesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/prupose.jpg)",
          }}
          role="img"
          aria-label="Our Values — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            SCHOOL VALUES
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: "easeOut" as const,
            }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            The principles that guide everything we do at Khaitan World School.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-light-gray py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.div {...fadeUp}>
                <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  School <span className="text-maroon">Values</span>
                </h2>
                <p className="text-warm-gray leading-relaxed mb-12 max-w-2xl">
                  Our values are the foundation of our school community. They
                  shape how we learn, grow, and interact with one another every
                  day.
                </p>
              </motion.div>

              {/* Values — 3×3 mosaic: value cards interleaved with photo tiles */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                {VALUES_GRID.map((title, index) => {
                  const value = title
                    ? values.find((v) => v.title === title)
                    : undefined;

                  return (
                    <motion.div
                      key={title ?? `placeholder-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: (index % 3) * 0.08,
                        ease: "easeOut" as const,
                      }}
                      className={
                        value
                          ? "bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
                          : "border-2 border-dashed border-warm-gray/40 bg-white/70 rounded-2xl flex flex-col items-center justify-center gap-2 text-warm-gray/80 min-h-[220px]"
                      }
                    >
                      {value ? (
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

              {/* Principal's Message — photo left, message right */}
              <motion.div {...fadeUp}>
                <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-8">
                  Principal&apos;s <span className="text-maroon">Message</span>
                </h2>
                <div className="flex flex-col md:flex-row gap-10 items-start">
                  {/* Rectangular portrait — left (placeholder until
                      PENDING_MEDIA.ourValues.principalPortrait is set) */}
                  <div className="w-full md:w-72 shrink-0">
                    {PENDING_MEDIA.ourValues.principalPortrait ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={PENDING_MEDIA.ourValues.principalPortrait}
                        alt="Principal, Khaitan World School"
                        className="aspect-[3/4] w-full object-cover rounded-2xl shadow-md"
                      />
                    ) : (
                      <div className="aspect-[3/4] border-2 border-dashed border-warm-gray/40 bg-white/70 rounded-2xl flex flex-col items-center justify-center gap-2 text-warm-gray/80">
                        <ImagePlus size={28} className="opacity-60" />
                        <span className="text-xs font-medium">
                          Image Placeholder
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Message — right */}
                  <div className="flex-1 min-w-0">
                    <div className="space-y-5 text-warm-gray leading-relaxed">
                      <Quote size={32} className="text-maroon/30" />
                      <p className="italic">
                        Placeholder for the Principal&apos;s message — an opening
                        note welcoming families and sharing the school&apos;s
                        guiding philosophy.
                      </p>
                      <p className="italic">
                        Placeholder for the Principal&apos;s thoughts on
                        values-based education and how the school&apos;s values
                        shape everyday learning.
                      </p>
                      <p className="italic">
                        Placeholder for the Principal&apos;s vision — nurturing
                        confident, compassionate, and globally minded citizens.
                      </p>
                      <p className="italic">
                        Placeholder for a closing message and invitation to visit
                        the campus.
                      </p>
                    </div>

                    {/* Name below the message */}
                    <p className="font-cursive text-3xl text-maroon mt-8">
                      Principal&apos;s Name
                    </p>
                    <p className="font-cursive text-xl text-warm-gray">
                      Principal
                    </p>
                  </div>
                </div>

                {/* Campus images — from /assets */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 mt-12">
                  <div className="rounded-2xl overflow-hidden shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/kws-school.jpeg"
                      alt="Khaitan World School campus"
                      className="w-full h-48 md:h-56 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/our_vision1.jpg"
                      alt="Learning at Khaitan World School"
                      className="w-full h-48 md:h-56 object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
