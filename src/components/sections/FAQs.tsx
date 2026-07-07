"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is the admission process and age criteria?",
    answer:
      "Age criteria (as of 31st July of the admission year): Nursery 3+, LKG 4+, UKG 5+, Grade I 6+. For higher classes, admission is subject to seat availability and successful completion of the previous grade from a recognized school. Contact: +91 92891 21401.",
  },
  {
    question: "What curriculum does the school follow?",
    answer:
      "Khaitan World School is a CBSE-affiliated school. The curriculum is aligned with CBSE standards and the National Education Policy (NEP), while incorporating global perspectives and experiential learning practices.",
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
    question: "How do you ensure my child's safety?",
    answer:
      "Student safety is our highest priority. The campus is equipped with CCTV surveillance, trained security personnel, secure entry and exit protocols, and regular safety drills.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-light-gray">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Frequently Asked <span className="text-maroon">Questions</span>
          </h2>
        </motion.div>

        {/* Accordion items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" as const }}
                className="rounded-lg overflow-hidden"
              >
                {/* Header bar */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full text-left px-6 py-5 flex items-center justify-between gap-4 transition-colors duration-300 ${
                    isOpen
                      ? "bg-maroon text-white"
                      : "bg-white text-charcoal hover:bg-gray-50"
                  }`}
                >
                  <h3 className="font-serif text-lg font-semibold flex-1">
                    {faq.question}
                  </h3>
                  <span className="flex-shrink-0">
                    {isOpen ? (
                      <Minus size={20} className="text-white" />
                    ) : (
                      <Plus size={20} className="text-maroon" />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" as const }}
                      className="overflow-hidden"
                    >
                      <div className="bg-white px-6 py-5">
                        <p className="text-warm-gray leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
