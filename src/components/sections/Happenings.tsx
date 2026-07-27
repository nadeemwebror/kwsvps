"use client";

import { motion } from "framer-motion";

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

const sports = [
  { title: "Inter-School Cricket Tournament", date: "March 8, 2025" },
  { title: "Swimming Championship", date: "February 20, 2025" },
  { title: "Athletics Meet", date: "April 5, 2025" },
  { title: "Basketball League Finals", date: "March 22, 2025" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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
  emoji: string;
  title: string;
  items: Array<{ title: string; date?: string; year?: string }>;
  showViewAll?: boolean;
}

function HappeningsCard({ emoji, title, items, showViewAll = false }: HappeningsCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-[#faf7f2] rounded-xl px-8 py-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300"
    >
      {/* Emoji icon */}
      <div className="text-4xl mb-4">{emoji}</div>

      {/* Title in italic serif */}
      <h3 className="font-serif text-2xl font-bold text-charcoal italic mb-2">
        {title}
      </h3>

      {/* Maroon underline */}
      <div className="w-12 h-1 bg-maroon rounded-full mb-6" />

      {/* Items list */}
      <div className="space-y-0">
        {items.map((item, idx) => (
          <div key={item.title}>
            <div className="flex items-center justify-between gap-3 py-3">
              <p className="text-charcoal text-sm font-medium flex-1">{item.title}</p>
              <span className="inline-block bg-maroon text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                {item.date || item.year}
              </span>
            </div>
            {idx < items.length - 1 && <div className="h-px bg-gray-100" />}
          </div>
        ))}
      </div>

      {/* View All button */}
      {showViewAll && (
        <button className="mt-6 px-6 py-2 border-2 border-maroon text-maroon font-serif font-semibold text-sm rounded-lg hover:bg-maroon-dark hover:text-white transition-colors duration-300">
          View All
        </button>
      )}
    </motion.div>
  );
}

export default function Happenings() {
  return (
    <section className="py-14 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Events &amp; <span className="text-maroon">Achievements</span>
          </h2>
          <p className="text-warm-gray text-lg mt-4 max-w-2xl mx-auto">
            A snapshot of the vibrant life at Khaitan World School.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <HappeningsCard
            emoji="📅"
            title="School Events"
            items={events}
          />
          <HappeningsCard
            emoji="🏆"
            title="School Awards"
            items={awards}
            showViewAll
          />
          <HappeningsCard
            emoji="🏅"
            title="Student Achievements"
            items={sports}
            showViewAll
          />
        </motion.div>
      </div>
    </section>
  );
}
