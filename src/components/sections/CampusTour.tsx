"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { CAMPUS_IMAGE } from "@/lib/constants";

export default function CampusTour() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Explore Our Campus"
          title="A World-Class"
          highlight="Campus"
          description="Spread across lush green acres, our campus is designed to inspire learning and exploration at every corner."
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video group cursor-pointer"
        >
          <Image
            src={CAMPUS_IMAGE}
            alt="Khaitan World School Campus"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/50 transition-colors duration-500" />
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-maroon transition-colors duration-500"
              >
                <Play size={32} className="text-white ml-1" />
              </motion.div>
              <p className="text-white/80 font-serif text-xl">Take a Virtual Campus Tour</p>
              <p className="text-white/50 text-sm mt-1">Click to explore our facilities</p>
            </div>
          </div>

          {/* Grid overlay for premium feel */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />
        </motion.div>

        {/* Facility highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {[
            { label: "Smart Classrooms", icon: "🖥️" },
            { label: "Science Labs", icon: "🔬" },
            { label: "Sports Complex", icon: "🏟️" },
            { label: "Library & Media", icon: "📚" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-center p-6 rounded-2xl bg-cream hover:bg-maroon/5 transition-colors group cursor-pointer"
            >
              <span className="text-3xl">{item.icon}</span>
              <p className="mt-2 text-sm font-semibold text-charcoal group-hover:text-maroon transition-colors">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
