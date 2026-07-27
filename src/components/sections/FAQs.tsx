"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/lib/faqs";

const faqs = FAQS.slice(0, 4);

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-14 bg-light-gray">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-10"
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
                      : "bg-[#faf7f2] text-charcoal hover:bg-[#f2ece2]"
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
                      <div className="bg-[#faf7f2] px-6 py-5">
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

        {/* View all */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="text-center mt-10"
        >
          <Link
            href="/about/faqs"
            className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-4 rounded-full hover:bg-maroon-dark transition-all shadow-lg"
          >
            View All FAQs
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
