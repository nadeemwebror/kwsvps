"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const faqs = [
  {
    question: "What curriculum does Khaitan World School follow?",
    answer:
      "KWS follows the CBSE (Central Board of Secondary Education) curriculum, enhanced with experiential learning, project-based approaches, and a strong emphasis on 21st-century skills.",
  },
  {
    question: "What are the school timings?",
    answer:
      "School hours are from 8:00 AM to 2:30 PM for all grades. Extended hours are available for co-curricular activities.",
  },
  {
    question: "What is the admission process?",
    answer:
      "The admission process includes an enquiry form submission, campus visit, interaction session, and document verification. Visit our Admissions page for detailed guidelines.",
  },
  {
    question: "Does the school provide transport?",
    answer:
      "Yes, KWS has a fleet of 13 GPS-enabled buses covering major routes across Ghaziabad and surrounding areas.",
  },
  {
    question: "What co-curricular activities are offered?",
    answer:
      "We offer a wide range including sports (cricket, football, basketball, swimming), performing arts (music, dance, drama), visual arts, robotics, coding, MUN, debate, and 20+ clubs.",
  },
  {
    question: "What is the student-teacher ratio?",
    answer:
      "We maintain a healthy 15:1 student-teacher ratio to ensure personalized attention for every child.",
  },
  {
    question: "Is there a school infirmary?",
    answer:
      "Yes, KWS has a fully equipped 2-bed infirmary with an experienced nurse and a medical tie-up with a nearby hospital.",
  },
  {
    question: "What technology is used in classrooms?",
    answer:
      "As a Microsoft Showcase School, we use interactive smart boards, digital projectors, and integrated learning platforms across all classrooms.",
  },
  {
    question: "Does the school have a counselling program?",
    answer:
      "Yes, we have dedicated student counsellors providing academic guidance, career counselling, and emotional well-being support.",
  },
  {
    question: "How can I schedule a campus tour?",
    answer:
      "You can schedule a campus tour by visiting our Campus Tour page or calling us at +91-9289121401.",
  },
];

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/*  FAQ Item Component                                                 */
/* ------------------------------------------------------------------ */

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: { question: string; answer: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      {...stagger(index * 0.05)}
      className="border border-gray-100 rounded-xl overflow-hidden shadow-sm"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-cream/50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-charcoal text-base pr-4">
          {faq.question}
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-maroon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 transition-transform duration-300 ${
              isOpen ? "rotate-45" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-0">
              <p className="text-warm-gray text-sm leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2024/12/kwsschoolup.jpg)",
          }}
          role="img"
          aria-label="FAQs — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            FAQs
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Answers to frequently asked questions about our school.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                Frequently Asked <span className="text-maroon">Questions</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-12 max-w-3xl"
              >
                Find answers to the most common questions about admissions,
                curriculum, facilities, and life at Khaitan World School.
              </motion.p>

              {/* FAQ Accordion */}
              <div className="flex flex-col gap-3">
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    faq={faq}
                    index={i}
                    isOpen={openIndex === i}
                    onToggle={() => handleToggle(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
