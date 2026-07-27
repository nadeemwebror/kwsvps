"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Users, Palette, Heart, Cpu, Shield } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { COMMITMENTS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  GraduationCap,
  Users,
  Palette,
  Heart,
  Cpu,
  Shield,
};

export default function Commitments() {
  return (
    <section className="py-14 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="What We Stand For"
          title="Our"
          highlight="Commitment"
          description="We are committed to nurturing every dimension of your child's growth — academic, physical, emotional, and creative."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMITMENTS.map((item, i) => {
            const Icon = iconMap[item.icon] || GraduationCap;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group bg-[#faf7f2] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-maroon/20 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-xl flex items-center justify-center">
                    <Icon size={20} className="text-maroon" />
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 py-4">
                  <h3 className="font-serif text-xl font-bold text-charcoal mb-3 group-hover:text-maroon transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
