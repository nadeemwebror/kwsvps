"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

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
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          title="Frequently Asked"
          highlight="Questions"
          description="Find answers to common questions about admissions, curriculum, facilities, and school operations."
        />

        {/* FAQ Container with top border */}
        <div className="border-t-4 border-maroon pt-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left"
                >
                  <div className="bg-white rounded-lg p-6 hover:shadow-md transition-shadow duration-300 border border-gray-200 hover:border-maroon/20">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-serif text-lg font-bold text-charcoal flex-1">
                        {faq.question}
                      </h3>
                      <motion.div
                        animate={{
                          rotate: openIndex === index ? 180 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown
                          className="text-maroon"
                          size={24}
                        />
                      </motion.div>
                    </div>

                    {/* Answer */}
                    <AnimatePresence>
                      {openIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 pt-4 border-t border-gray-100 text-warm-gray leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-warm-gray mb-4">Still have questions?</p>
          <a
            href="/contact"
            className="inline-block bg-maroon text-white font-serif font-semibold px-8 py-3 rounded-lg hover:bg-maroon-dark transition-colors duration-300"
          >
            Get in Touch with Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
