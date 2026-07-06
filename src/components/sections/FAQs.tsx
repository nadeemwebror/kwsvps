"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is the admission process at Khaitan World School?",
    answer:
      "The admission process at KWS is transparent and merit-based. We conduct entrance assessments in English, Mathematics, and Reasoning for students seeking admission to classes I-XII. The process includes written tests, interviews, and interaction with parents. Seats are allocated based on performance and availability.",
  },
  {
    question: "What curriculum does KWS follow?",
    answer:
      "Khaitan World School follows the CBSE (Central Board of Secondary Education) curriculum. Our curriculum is designed to provide a well-rounded education that balances academic excellence with holistic development, including co-curricular activities, sports, and values education.",
  },
  {
    question: "What are the school timings and holidays?",
    answer:
      "School timings vary by class level. Classes I-III operate from 8:15 AM to 1:15 PM, Classes IV-VI from 8:15 AM to 3:30 PM, and Classes VII-XII from 8:15 AM to 3:45 PM. The school observes major national and state holidays, plus summer vacation (approximately 6 weeks in May-June) and winter vacation during December-January.",
  },
  {
    question: "What facilities and amenities are available on campus?",
    answer:
      "KWS offers world-class facilities including well-equipped science and computer labs, digital classrooms, a well-stocked library, sports complex with cricket field and basketball courts, performing arts auditorium, art studios, and cafeteria. All facilities are modern, secure, and designed for optimal student development.",
  },
  {
    question: "Does the school offer transportation and meal services?",
    answer:
      "Yes, KWS provides comprehensive transportation services with a fleet of well-maintained buses covering multiple routes across the city. We also offer a nutritious meal program in our cafeteria, with menus designed to meet dietary requirements and preferences of our students.",
  },
  {
    question: "How can I stay updated about school activities and progress?",
    answer:
      "We maintain regular communication with parents through our parent portal, regular progress reports, parent-teacher meetings, and newsletters. Parents receive updates on their child's academic performance, co-curricular activities, and general school news through email and SMS alerts.",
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
