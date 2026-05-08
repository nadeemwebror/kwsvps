"use client";

import { motion } from "framer-motion";
import { Calendar, Trophy, Zap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const events = [
  { title: "Annual Sports Day", date: "March 15, 2025" },
  { title: "Science Fair 2025", date: "February 28, 2025" },
  { title: "Cultural Fest", date: "April 10, 2025" },
  { title: "Parent-Teacher Meet", date: "January 30, 2025" },
];

const awards = [
  { title: "Excellence in Sports", year: "2024" },
  { title: "CBSE Merit Appreciation", year: "2023" },
  { title: "Green School Award", year: "2023" },
  { title: "Innovation in Academics", year: "2022" },
];

const cocurricular = [
  { title: "Debate Championship", date: "March 8, 2025" },
  { title: "Music Concert", date: "February 20, 2025" },
  { title: "Art Exhibition", date: "April 5, 2025" },
  { title: "Dance Performance", date: "March 22, 2025" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

interface HappeningsCardProps {
  title: string;
  icon: React.ReactNode;
  items: Array<{ title: string; date?: string; year?: string }>;
  showViewAll?: boolean;
}

function HappeningsCard({
  title,
  icon,
  items,
  showViewAll = false,
}: HappeningsCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
    >
      {/* Header with Icon */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-maroon/10 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <h3 className="font-serif text-2xl font-bold text-charcoal">
          {title}
        </h3>
      </div>

      {/* Colored underline */}
      <div className="w-12 h-1 bg-maroon rounded-full mb-6" />

      {/* Items List */}
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={item.title}>
            <div className="flex items-center justify-between gap-4">
              <p className="text-charcoal font-medium text-sm">{item.title}</p>
              {item.date && (
                <span className="inline-block bg-maroon text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                  {item.date}
                </span>
              )}
              {item.year && (
                <span className="inline-block bg-maroon text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                  {item.year}
                </span>
              )}
            </div>
            {idx < items.length - 1 && (
              <div className="h-px bg-gray-100 mt-4" />
            )}
          </div>
        ))}
      </div>

      {/* View All Button */}
      {showViewAll && (
        <button className="mt-6 text-maroon font-serif font-semibold hover:text-maroon-dark transition-colors duration-300 text-sm">
          View All →
        </button>
      )}
    </motion.div>
  );
}

export default function Happenings() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="School"
          highlight="Happenings"
          description="Stay updated with the latest events, achievements, and activities happening at Khaitan World School."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <HappeningsCard
            title="School Events"
            icon={<Calendar className="text-maroon" size={24} />}
            items={events}
          />
          <HappeningsCard
            title="School Awards"
            icon={<Trophy className="text-maroon" size={24} />}
            items={awards}
            showViewAll={true}
          />
          <HappeningsCard
            title="Sports & Co-Curricular"
            icon={<Zap className="text-maroon" size={24} />}
            items={cocurricular}
            showViewAll={true}
          />
        </motion.div>
      </div>
    </section>
  );
}
