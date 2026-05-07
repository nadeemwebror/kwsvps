"use client";

import { motion } from "framer-motion";
import {
  BookOpen, FlaskConical, Laptop, Music, Trophy, Brain,
  Microscope, Globe, Calculator, Palette, Dumbbell, Code
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";

const curriculum = [
  { icon: BookOpen, title: "Primary (I-V)", desc: "Foundation years focused on literacy, numeracy, and curiosity-driven learning through play and exploration." },
  { icon: Brain, title: "Middle (VI-VIII)", desc: "Building critical thinking, subject depth, and interdisciplinary connections through project-based learning." },
  { icon: FlaskConical, title: "Secondary (IX-X)", desc: "CBSE board preparation with strong conceptual understanding, practicals, and exam readiness." },
  { icon: Laptop, title: "Senior Secondary (XI-XII)", desc: "Specialized streams — Science, Commerce, Humanities — with career counseling and competitive exam prep." },
];

const facilities = [
  { icon: Microscope, label: "Science Labs" },
  { icon: Laptop, label: "Computer Labs" },
  { icon: Globe, label: "Smart Classrooms" },
  { icon: BookOpen, label: "Library" },
  { icon: Music, label: "Music Room" },
  { icon: Palette, label: "Art Studio" },
  { icon: Dumbbell, label: "Sports Complex" },
  { icon: Code, label: "Robotics Lab" },
  { icon: Calculator, label: "Math Lab" },
  { icon: Trophy, label: "Auditorium" },
  { icon: FlaskConical, label: "Chemistry Lab" },
  { icon: Brain, label: "Counseling Center" },
];

const methodologies = [
  {
    title: "Experiential Learning",
    desc: "Students learn through hands-on projects, field trips, and real-world problem solving that make concepts come alive.",
  },
  {
    title: "Technology-Enhanced",
    desc: "Smart classrooms, digital resources, and coding curriculum prepare students for the digital age from day one.",
  },
  {
    title: "Personalized Approach",
    desc: "Small class sizes and differentiated instruction ensure every child receives attention aligned with their learning style.",
  },
  {
    title: "Assessment for Growth",
    desc: "Continuous, formative assessment provides meaningful feedback that drives improvement rather than just grades.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        title="Our"
        highlight="Academics"
        subtitle="A rigorous, dynamic CBSE curriculum designed to develop curious minds, critical thinkers, and future-ready learners."
        breadcrumb="Academics"
      />

      {/* Curriculum */}
      <section id="curriculum" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="CBSE Curriculum"
            title="Academic"
            highlight="Programs"
            description="Our curriculum is designed to build strong foundations, encourage exploration, and prepare students for academic and life success."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {curriculum.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-cream rounded-2xl p-8 hover:shadow-lg transition-all duration-500 border border-transparent hover:border-maroon/10 group"
              >
                <div className="w-14 h-14 bg-maroon/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-maroon transition-colors">
                  <item.icon size={24} className="text-maroon group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif text-lg font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section id="methodology" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="How We Teach"
            title="Teaching"
            highlight="Methodology"
            description="We employ innovative, student-centered teaching practices that go beyond textbooks."
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {methodologies.map((m, i) => (
              <motion.div
                key={m.title}
                {...fadeUp}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-10 h-10 bg-maroon rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">
                  {i + 1}
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">{m.title}</h3>
                <p className="text-warm-gray leading-relaxed text-sm">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="World-Class Infrastructure"
            title="Our"
            highlight="Facilities"
            description="State-of-the-art facilities that create the perfect environment for holistic learning."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {facilities.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="bg-cream rounded-2xl p-6 text-center hover:bg-maroon group transition-all duration-500 cursor-pointer"
              >
                <f.icon size={28} className="mx-auto text-maroon group-hover:text-white transition-colors" />
                <p className="mt-3 text-sm font-semibold text-charcoal group-hover:text-white transition-colors">
                  {f.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-maroon to-maroon-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Ready to Give Your Child the Best Education?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Schedule a campus visit and see our facilities firsthand.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="/admissions"
              className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-4 rounded-full hover:bg-cream transition-all shadow-lg"
            >
              Apply Now
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-maroon transition-all"
            >
              Schedule Visit
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
