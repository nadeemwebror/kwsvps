"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AWARDS } from "@/lib/constants";

export default function AwardsBar() {
  return (
    <section className="bg-white border-y border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          {AWARDS.map((award, i) => (
            <motion.div
              key={award.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="flex items-center gap-4 group"
            >
              <div className="w-16 h-16 bg-cream rounded-xl flex items-center justify-center group-hover:bg-maroon/10 transition-colors overflow-hidden p-2">
                <Image
                  src={award.logo}
                  alt={award.name}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-semibold text-charcoal text-sm">{award.name}</p>
                <p className="text-warm-gray text-xs">{award.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
