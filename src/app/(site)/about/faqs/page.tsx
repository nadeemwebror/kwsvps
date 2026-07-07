"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const faqs = [
  {
    question: "Do your teachers teach in English?",
    answer:
      "Yes. English is the medium of instruction from Nursery onwards. Students at KWS consistently perform above national averages in English and Mathematics. Our English language curriculum is designed to develop strong communication, comprehension, and critical thinking skills.",
  },
  {
    question: "What curriculum does the school follow?",
    answer:
      "Khaitan World School is a CBSE-affiliated school. The curriculum is aligned with CBSE standards and the National Education Policy (NEP), while incorporating global perspectives and experiential learning practices.",
  },
  {
    question:
      "How does the school prepare students for AI and emerging technologies?",
    answer:
      "KWS prepares students for the future through TechZone. Students gain hands-on experience in Artificial Intelligence, Coding, Robotics, Animation, Sound Engineering, and Prompt Engineering. The structured curriculum helps learners become creators, innovators, and problem-solvers.",
  },
  {
    question: "What are the school timings?",
    answer:
      "Nursery–UKG: 09:00 AM – 12:30 PM. Grade I onwards: 07:45 AM – 02:05 PM.",
  },
  {
    question: "Does the school provide transportation?",
    answer:
      "Yes. The school operates a fleet of fully air-conditioned buses equipped with GPS tracking and CCTV surveillance for student safety. Transportation is available across Ghaziabad, Raj Nagar Extension, Vasundhara, and nearby areas.",
  },
  {
    question: "Does the school offer extracurricular activities and sports?",
    answer:
      "Yes. KWS offers a wide range of co-curricular and sports opportunities including theatre, dance, drama, music, and visual arts. Sports facilities include a shooting range, table tennis, badminton courts, skating rink, pickleball court, and various indoor and outdoor sports activities.",
  },
  {
    question: "What is the admission process and age criteria?",
    answer:
      "Age criteria (as of 31st July of the admission year): Nursery 3+, LKG 4+, UKG 5+, Grade I 6+. For higher classes, admission is subject to seat availability and successful completion of the previous grade from a recognized school. Contact: +91 92891 21401.",
  },
  {
    question: "What is the student-teacher ratio?",
    answer:
      "Nursery, LKG & UKG: 13:1. Grade I & II: 15:1. Grade III onwards: 30:1.",
  },
  {
    question:
      "How long does it take for admission test results to be declared?",
    answer:
      "Admission test results are generally declared on the same day.",
  },
  {
    question: "Is the registration fee refundable?",
    answer:
      "No. The registration fee of ₹1,100 is a one-time, non-refundable charge.",
  },
  {
    question: "Is Khaitan World School a CBSE-affiliated school?",
    answer:
      "Yes. Khaitan World School is affiliated with the Central Board of Secondary Education (CBSE) and follows all CBSE guidelines and standards.",
  },
  {
    question: "What clubs are available for students?",
    answer:
      "Students can choose from a wide range of clubs, including Robotics, Coding, Art, Dance, Music, Drama, Public Speaking, STEM, Environmental, and Literary Clubs.",
  },
  {
    question: "What sports facilities does the school offer?",
    answer:
      "We offer a variety of indoor and outdoor sports, including football, basketball, cricket, skating, taekwondo, pickleball, shooting, athletics, and more. We also have an after-school academy facility.",
  },
  {
    question: "Are professional coaches available?",
    answer:
      "Yes. Qualified and experienced coaches train students to develop their skills and prepare them for competitions.",
  },
  {
    question: "How do you ensure my child's safety?",
    answer:
      "Student safety is our highest priority. The campus is equipped with CCTV surveillance, trained security personnel, secure entry and exit protocols, and regular safety drills.",
  },
  {
    question: "How do you handle medical emergencies?",
    answer:
      "The school has a well-equipped medical room with trained staff, and emergency response protocols are in place for immediate care.",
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
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-charcoal text-base pr-4">
          {faq.question}
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-light-gray text-maroon">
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
              "url(/assets/kwsschoolup.jpg)",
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
      <section className="bg-light-gray py-16">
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
