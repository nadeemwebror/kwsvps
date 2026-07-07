"use client";

import { motion } from "framer-motion";
import { GALLERY_ITEMS } from "@/lib/constants";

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

// Use first 6 gallery items as award image placeholders
const awardImages = GALLERY_ITEMS.slice(0, 6);

export default function AwardsBar() {
  return (
    <section className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Awards and <span className="text-maroon">Accolades</span>
          </h2>
          <p className="text-warm-gray text-lg mt-4 max-w-2xl mx-auto">
            Discover our latest achievements and the recognitions that celebrate our commitment to excellence in education.
          </p>
        </motion.div>

        {/* Image gallery grid - 3x2 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12"
        >
          {awardImages.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 aspect-[4/3]"
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View All button */}
        <div className="text-center">
          <button className="px-8 py-3 border-2 border-maroon text-maroon font-serif font-semibold rounded-lg hover:bg-maroon-dark hover:text-white transition-colors duration-300">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
