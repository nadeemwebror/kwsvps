"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const tabs = ["Class XII Achievers", "Class X", "IIT-JEE", "NEET"];

const studentsByTab = {
  "Class XII Achievers": [
    { name: "Aditya Singh", percentage: 96.2, initials: "AS" },
    { name: "Priya Sharma", percentage: 95.8, initials: "PS" },
    { name: "Rohan Malhotra", percentage: 94.5, initials: "RM" },
    { name: "Zara Khan", percentage: 93.9, initials: "ZK" },
  ],
  "Class X": [
    { name: "Nikita Desai", percentage: 98.4, initials: "ND" },
    { name: "Arjun Patel", percentage: 97.6, initials: "AP" },
    { name: "Maya Gupta", percentage: 96.8, initials: "MG" },
    { name: "Kabir Nair", percentage: 95.3, initials: "KN" },
  ],
  "IIT-JEE": [
    { name: "Vedant Kumar", percentage: 99.2, initials: "VK" },
    { name: "Shreya Iyer", percentage: 98.9, initials: "SI" },
    { name: "Akshat Verma", percentage: 98.1, initials: "AV" },
    { name: "Diya Chakraborty", percentage: 97.5, initials: "DC" },
  ],
  NEET: [
    { name: "Ananya Singh", percentage: 99.5, initials: "AS" },
    { name: "Rohit Deshmukh", percentage: 98.7, initials: "RD" },
    { name: "Pooja Joshi", percentage: 98.2, initials: "PJ" },
    { name: "Siddharth Roy", percentage: 97.8, initials: "SR" },
  ],
};

export default function StudentsSpotlight() {
  const [activeTab, setActiveTab] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const currentTab = tabs[activeTab];
  const students = studentsByTab[currentTab as keyof typeof studentsByTab];
  const visibleStudents = students.slice(carouselIndex, carouselIndex + 3);

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev === 0 ? Math.max(0, students.length - 3) : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) =>
      prev + 3 >= students.length ? 0 : prev + 1
    );
  };

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Students"
          highlight="Spotlight"
          description="Celebrating the academic achievements of our exceptional students across all streams and exams."
        />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-8 mb-16 border-b border-gray-200 pb-6">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(idx);
                setCarouselIndex(0);
              }}
              className="relative font-serif text-lg font-semibold transition-colors duration-300 pb-2"
            >
              <span className={activeTab === idx ? "text-maroon" : "text-warm-gray hover:text-charcoal"}>
                {tab}
              </span>
              {/* Underline indicator */}
              <AnimatePresence>
                {activeTab === idx && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-maroon rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div className="flex items-center justify-between gap-6 mb-12">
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
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {visibleStudents.map((student) => (
                  <motion.div
                    key={student.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    {/* Placeholder Avatar */}
                    <div className="h-40 bg-gradient-to-br from-maroon to-maroon-light flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-gold/20 flex items-center justify-center border-4 border-gold/40">
                        <span className="font-serif text-4xl font-bold text-gold">
                          {student.initials}
                        </span>
                      </div>
                    </div>

                    {/* Student Info */}
                    <div className="p-6 text-center">
                      <h3 className="font-serif text-lg font-bold text-charcoal mb-2">
                        {student.name}
                      </h3>
                      <div className="inline-block bg-maroon/10 rounded-full px-4 py-2">
                        <p className="font-serif text-2xl font-bold text-maroon">
                          {student.percentage}%
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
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

        {/* Result at a Glance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-navy to-navy-light rounded-2xl p-8 text-white text-center shadow-lg"
        >
          <h3 className="font-serif text-2xl font-bold mb-4">Result at a Glance</h3>
          <p className="text-xl mb-6 opacity-90">
            {currentTab} Success Rate
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-3xl font-bold text-gold">98%</p>
              <p className="text-sm opacity-75">Pass Rate</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gold">25+</p>
              <p className="text-sm opacity-75">Distinctions</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gold">150+</p>
              <p className="text-sm opacity-75">Selections</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
