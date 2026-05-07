"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Button from "../ui/Button";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-cream-dark" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-maroon/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl" />

      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B1A1A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-maroon/10 text-maroon px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
          >
            <span className="w-2 h-2 bg-maroon rounded-full animate-pulse" />
            Admissions Open 2025-26
          </motion.div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[1.1] mb-6">
            Where Every Child{" "}
            <span className="text-maroon relative">
              Discovers
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 10C50 2 100 2 150 6C200 10 250 4 298 2" stroke="#C9A84C" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{" "}
            Their Brilliance
          </h1>

          <p className="text-lg text-warm-gray leading-relaxed max-w-xl mb-8">
            For over 25 years, Khaitan World School has been a beacon of educational
            excellence in Ghaziabad — blending rigorous academics with character
            development, creativity, and innovation.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Button href="/admissions" size="lg">
              Start Your Journey <ArrowRight size={18} className="ml-1" />
            </Button>
            <button className="inline-flex items-center gap-3 text-charcoal font-medium hover:text-maroon transition-colors group">
              <span className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center group-hover:bg-maroon/20 transition-colors">
                <Play size={18} className="text-maroon ml-0.5" />
              </span>
              Watch Our Story
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-6 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="font-serif font-bold text-2xl text-maroon">25+</p>
              <p className="text-xs text-warm-gray">Years Legacy</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="text-center">
              <p className="font-serif font-bold text-2xl text-maroon">#1</p>
              <p className="text-xs text-warm-gray">Innovators</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="text-center">
              <p className="font-serif font-bold text-2xl text-maroon">3000+</p>
              <p className="text-xs text-warm-gray">Students</p>
            </div>
          </div>
        </motion.div>

        {/* Video showcase */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative">
            {/* Main campus video */}
            <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-maroon/10 relative">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={HERO_VIDEO_DESKTOP} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/20 to-transparent pointer-events-none" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xl">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-charcoal">CBSE Affiliated</p>
                  <p className="text-xs text-warm-gray">Recognized Excellence</p>
                </div>
              </div>
            </motion.div>

            {/* Award card */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
            >
              <p className="text-gold text-2xl mb-1">🏆</p>
              <p className="font-semibold text-xs text-charcoal">#1 Innovators</p>
              <p className="text-[10px] text-warm-gray">Times School Survey</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
