"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const tabs = ["Class XII Achievers", "Class X", "IIT-JEE", "NEET"];

const tabDescriptions: Record<string, string> = {
  "Class XII Achievers":
    "Our Class XII students have consistently excelled in CBSE Board Examinations, achieving outstanding results year after year.",
  "Class X":
    "Our Class X students have demonstrated exceptional academic performance, with many securing top positions in the CBSE Board Examinations.",
  "IIT-JEE":
    "Our students have made us proud by clearing one of the toughest engineering entrance exams in the country.",
  NEET:
    "Our aspiring medical professionals have shown remarkable dedication, clearing NEET with flying colors.",
};

const studentsByTab: Record<string, { name: string; percentage: number; initials: string }[]> = {
  "Class XII Achievers": [
    { name: "Aditya Singh", percentage: 96.2, initials: "AS" },
    { name: "Priya Sharma", percentage: 95.8, initials: "PS" },
    { name: "Rohan Malhotra", percentage: 94.5, initials: "RM" },
    { name: "Zara Khan", percentage: 93.9, initials: "ZK" },
    { name: "Nisha Verma", percentage: 93.4, initials: "NV" },
    { name: "Karan Joshi", percentage: 92.8, initials: "KJ" },
  ],
  "Class X": [
    { name: "Nikita Desai", percentage: 98.4, initials: "ND" },
    { name: "Arjun Patel", percentage: 97.6, initials: "AP" },
    { name: "Maya Gupta", percentage: 96.8, initials: "MG" },
    { name: "Kabir Nair", percentage: 95.3, initials: "KN" },
    { name: "Sanya Reddy", percentage: 94.9, initials: "SR" },
    { name: "Vivaan Das", percentage: 94.1, initials: "VD" },
  ],
  "IIT-JEE": [
    { name: "Vedant Kumar", percentage: 99.2, initials: "VK" },
    { name: "Shreya Iyer", percentage: 98.9, initials: "SI" },
    { name: "Akshat Verma", percentage: 98.1, initials: "AV" },
    { name: "Diya Chakraborty", percentage: 97.5, initials: "DC" },
    { name: "Rahul Pandey", percentage: 97.0, initials: "RP" },
    { name: "Ishita Saxena", percentage: 96.4, initials: "IS" },
  ],
  NEET: [
    { name: "Ananya Singh", percentage: 99.5, initials: "AS" },
    { name: "Rohit Deshmukh", percentage: 98.7, initials: "RD" },
    { name: "Pooja Joshi", percentage: 98.2, initials: "PJ" },
    { name: "Siddharth Roy", percentage: 97.8, initials: "SR" },
    { name: "Meera Bhat", percentage: 97.2, initials: "MB" },
    { name: "Aman Tiwari", percentage: 96.5, initials: "AT" },
  ],
};

const glanceStats: Record<string, { passRate: string; distinctions: string; selections: string }> = {
  "Class XII Achievers": { passRate: "98%", distinctions: "25+", selections: "150+" },
  "Class X": { passRate: "100%", distinctions: "40+", selections: "200+" },
  "IIT-JEE": { passRate: "95%", distinctions: "15+", selections: "30+" },
  NEET: { passRate: "96%", distinctions: "18+", selections: "35+" },
};

export default function StudentsSpotlight() {
  const [activeTab, setActiveTab] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const currentTab = tabs[activeTab];
  const students = studentsByTab[currentTab];
  const stats = glanceStats[currentTab];

  // Show 3 student cards + 1 result-at-a-glance card = 4 visible
  const visibleStudents = students.slice(carouselIndex, carouselIndex + 3);

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev === 0 ? Math.max(0, students.length - 3) : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev + 3 >= students.length ? 0 : prev + 1));
  };

  return (
    <section className="py-14 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-6"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Students <span className="text-maroon">Spotlight</span>
          </h2>
          <p className="text-warm-gray text-lg mt-4 max-w-2xl mx-auto">
            Celebrating the academic achievements of our exceptional students across all streams and exams.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-8 mb-4 border-b border-gray-200 pb-0">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(idx);
                setCarouselIndex(0);
              }}
              className="relative font-serif text-lg font-semibold transition-colors duration-300 pb-4"
            >
              <span
                className={
                  activeTab === idx
                    ? "text-maroon"
                    : "text-warm-gray hover:text-charcoal"
                }
              >
                {tab}
              </span>
              {activeTab === idx && (
                <motion.div
                  layoutId="spotlight-underline"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-maroon"
                  transition={{ duration: 0.3, ease: "easeOut" as const }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab description */}
        <p className="text-center text-warm-gray text-sm mb-10 max-w-2xl mx-auto">
          {tabDescriptions[currentTab]}
        </p>

        {/* Carousel */}
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-maroon text-white hover:bg-maroon-dark transition-colors duration-300 flex-shrink-0"
            aria-label="Previous students"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${carouselIndex}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" as const }}
                className="grid grid-cols-1 md:grid-cols-4 gap-5"
              >
                {/* Student cards */}
                {visibleStudents.map((student) => (
                  <div
                    key={student.name}
                    className="bg-[#faf7f2] rounded-xl overflow-hidden shadow-md border border-gray-100 text-center"
                  >
                    {/* Placeholder photo */}
                    <div className="h-44 bg-gradient-to-br from-maroon/80 to-maroon-light/60 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center border-4 border-white/30">
                        <span className="font-serif text-3xl font-bold text-white">
                          {student.initials}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif text-base font-bold text-charcoal">
                        {student.name}
                      </h3>
                      <p className="text-maroon font-bold text-xl mt-1">
                        {student.percentage}%
                      </p>
                    </div>
                  </div>
                ))}

                {/* Result at a Glance card */}
                <div className="bg-gradient-to-br from-maroon to-maroon-light rounded-xl px-6 py-4 text-white flex flex-col justify-center shadow-md">
                  <h3 className="font-serif text-xl font-bold mb-2 italic">
                    Result at a Glance
                  </h3>
                  <p className="text-white/70 text-sm mb-4">
                    {currentTab} Summary
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-sm">Pass Rate</span>
                      <span className="text-gold font-bold text-lg">{stats.passRate}</span>
                    </div>
                    <div className="h-px bg-white/10" />
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-sm">Distinctions</span>
                      <span className="text-gold font-bold text-lg">{stats.distinctions}</span>
                    </div>
                    <div className="h-px bg-white/10" />
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-sm">Selections</span>
                      <span className="text-gold font-bold text-lg">{stats.selections}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-maroon text-white hover:bg-maroon-dark transition-colors duration-300 flex-shrink-0"
            aria-label="Next students"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
