"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Users,
  ClipboardCheck,
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  BookOpen,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import SidebarNav from "@/components/ui/SidebarNav";
import { REGISTRATION_URL } from "@/lib/constants";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const staggerChild = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

const sectionNavLinks = [
  { label: "Quick Links", href: "#quick-links" },
  { label: "Admissions Guidelines", href: "#guidelines" },
  { label: "Process", href: "#process" },
  { label: "Fee Structure", href: "#fees" },
  { label: "Schedule Visit", href: "#visit" },
  { label: "FAQs", href: "#faqs" },
];

const processSteps = [
  {
    icon: FileText,
    step: "01",
    title: "Submit Enquiry",
    desc: "Fill the online enquiry form or visit our admissions office. Our team will get in touch within 24 hours.",
  },
  {
    icon: Users,
    step: "02",
    title: "Campus Visit & Interaction",
    desc: "Schedule a campus tour, meet our faculty, and experience the KWS environment first-hand.",
  },
  {
    icon: ClipboardCheck,
    step: "03",
    title: "Document Submission",
    desc: "Complete the registration form and submit all required documents for verification.",
  },
  {
    icon: GraduationCap,
    step: "04",
    title: "Admission Confirmed",
    desc: "Receive your admission confirmation letter and officially join the KWS family!",
  },
];

const coreFees = [
  { label: "Registration Fee (one-time, non-refundable)", amount: "₹1,100" },
  { label: "Admission Fee (one-time, non-refundable)", amount: "₹9,000" },
  { label: "Composite Fee — monthly (payable quarterly)", amount: "₹13,800" },
  {
    label: "Innovation Hub / TechZone (Class III onwards) — monthly",
    amount: "₹618",
  },
];

const siblingConcessions = [
  "50% sibling concession on the admission fee",
  "20% sibling concession for the eldest child on the school fee",
];

const feeDueDates = [
  { quarter: "Quarter 1 (Apr – Jun)", due: "15th April" },
  { quarter: "Quarter 2 (Jul – Sep)", due: "15th July" },
  { quarter: "Quarter 3 (Oct – Dec)", due: "15th October" },
  { quarter: "Quarter 4 (Jan – Mar)", due: "15th January" },
];

const transportFees = [
  { area: "Nearby Village", fee: "₹2,353" },
  { area: "Meerut Road", fee: "₹2,745" },
  { area: "Rajnagar", fee: "₹2,745" },
  { area: "Rajnagar Extension", fee: "₹2,745" },
  { area: "Sanjay Nagar", fee: "₹2,745" },
  { area: "Gandhi Nagar", fee: "₹3,137" },
  { area: "Maliwara Chowk", fee: "₹3,137" },
  { area: "Lohia Nagar", fee: "₹3,267" },
  { area: "Patel Marg", fee: "₹3,267" },
  { area: "Patel Nagar", fee: "₹3,267" },
  { area: "Shastri Nagar", fee: "₹3,399" },
  { area: "Avantika", fee: "₹3,529" },
  { area: "Karhera", fee: "₹3,529" },
  { area: "Navyug Market", fee: "₹3,529" },
  { area: "Chiranjeev Vihar", fee: "₹3,660" },
  { area: "Golf Links", fee: "₹3,660" },
  { area: "Govindpuram", fee: "₹3,790" },
  { area: "Model Town", fee: "₹3,790" },
  { area: "Nehru Nagar", fee: "₹3,790" },
  { area: "Rajinder Nagar Sahibabad", fee: "₹3,790" },
  { area: "Siddharth Vihar", fee: "₹3,790" },
  { area: "Wave City", fee: "₹4,051" },
  { area: "Murad Nagar", fee: "₹4,183" },
  { area: "Modinagar", fee: "₹4,574" },
];

const feeNotes = [
  "Fees are payable quarterly, before or on the given due dates.",
  "A late fee of ₹50 per day applies after the due date; thereafter payment is accepted only via demand draft or online transfer.",
  "If the fee remains unpaid by the 30th of the month following the quarter, the child's name is struck off the rolls.",
  "A dishonoured cheque attracts a ₹250 service charge, plus applicable late fees until payment is made by demand draft.",
  "Extra charges on card payments, as applicable, are borne by the parent.",
  "The fee is refundable in full only if a new student has not availed the facility even for a single day.",
  "If the child has attended school even for a single day in the quarter, the entire quarter's fee is applicable.",
  "A student may be de-enrolled if absent for more than a month without notice, or if fees remain unpaid for more than 20 days past the due date.",
  "Withdrawal requires one month's written notice to head.admissions@khaitanworld.com.",
  "Books, uniforms, excursions, optional activities, and competitive exam charges are not included in the fee.",
  "The school does not charge any donation / capitation fees.",
];

const faqs = [
  {
    q: "What is the admission age criteria?",
    a: "For Nursery, the child should be 3+ years of age as on 31st March of the academic year. For LKG, the child should be 4+ years, and for UKG, 5+ years. Age criteria for higher classes follow CBSE norms.",
  },
  {
    q: "What documents are required for admission?",
    a: "Birth certificate, Aadhaar card of the child, passport-size photographs, previous school transfer certificate (if applicable), report card of the last class attended, and address proof of parents.",
  },
  {
    q: "Is there a sibling discount available?",
    a: "Yes, we offer a sibling concession for families enrolling more than one child at KWS. Please contact the admissions office for specific details.",
  },
  {
    q: "Can I visit the campus before applying?",
    a: "Absolutely! We encourage all prospective families to schedule a campus visit. You can book a tour through the Schedule a Visit section on this page or call our admissions office directly.",
  },
  {
    q: "What is the medium of instruction?",
    a: "The medium of instruction at KWS is English. We follow the CBSE curriculum and provide a strong foundation in Hindi as well.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" as const }}
      className="border border-gray-200 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-charcoal pr-4">{q}</span>
        <ChevronDown
          size={20}
          className={`text-maroon shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-60 pb-5" : "max-h-0"
        }`}
      >
        <p className="px-6 text-warm-gray leading-relaxed">{a}</p>
      </div>
    </motion.div>
  );
}

export default function AdmissionsPage() {
  return (
    <>
      {/* ── Hero with Title Overlay ── */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/ParentWalk-in.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            ADMISSIONS
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
          >
            <span className="inline-block bg-white/20 text-white font-semibold text-sm px-4 py-1.5 rounded-full mt-4 mb-4">
              Admissions Open 2026-27
            </span>
            <p className="text-white/90 text-lg leading-relaxed max-w-3xl">
              Begin your child&apos;s journey at Khaitan World School — one of
              Ghaziabad&apos;s finest CBSE schools offering a holistic learning
              experience. We welcome families who value academic excellence,
              character building, and global exposure. Limited seats available
              for the upcoming session.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Sidebar + Content Layout ── */}
      <section className="bg-light-gray py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <SidebarNav
                title="Admissions"
                links={sectionNavLinks}
                ctaLabel="Register Now"
                ctaHref={REGISTRATION_URL}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* ── Quick Links (3 Cards) ── */}
              <div id="quick-links" className="pb-20">
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Card 1 — I'm curious */}
                  <motion.div
                    {...staggerChild}
                    transition={{ duration: 0.5, delay: 0, ease: "easeOut" as const }}
                    className="bg-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <h3 className="font-serif italic text-maroon text-2xl mb-6">
                      I&apos;m curious
                    </h3>
                    <div className="flex flex-col gap-3">
                      <a
                        href="#guidelines"
                        className="inline-block bg-maroon text-white text-center rounded-full px-6 py-3 font-medium hover:bg-maroon-dark transition-colors text-sm"
                      >
                        Admissions Guidelines
                      </a>
                      <a
                        href="/fee-structure"
                        className="inline-block bg-maroon text-white text-center rounded-full px-6 py-3 font-medium hover:bg-maroon-dark transition-colors text-sm"
                      >
                        Fee Structure
                      </a>
                    </div>
                  </motion.div>

                  {/* Card 2 — I want to connect */}
                  <motion.div
                    {...staggerChild}
                    transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" as const }}
                    className="bg-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <h3 className="font-serif italic text-maroon text-2xl mb-6">
                      I want to connect
                    </h3>
                    <div className="flex flex-col gap-3">
                      <a
                        href="#enquiry"
                        className="inline-block bg-maroon text-white text-center rounded-full px-6 py-3 font-medium hover:bg-maroon-dark transition-colors text-sm"
                      >
                        Contact Admissions
                      </a>
                      <a
                        href="/about#leadership"
                        className="inline-block bg-maroon text-white text-center rounded-full px-6 py-3 font-medium hover:bg-maroon-dark transition-colors text-sm"
                      >
                        Meet the Team
                      </a>
                    </div>
                  </motion.div>

                  {/* Card 3 — I'm ready to apply */}
                  <motion.div
                    {...staggerChild}
                    transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" as const }}
                    className="bg-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <h3 className="font-serif italic text-maroon text-2xl mb-6">
                      I&apos;m ready to apply
                    </h3>
                    <div className="flex flex-col gap-3">
                      <a
                        href="#process"
                        className="inline-block bg-maroon text-white text-center rounded-full px-6 py-3 font-medium hover:bg-maroon-dark transition-colors text-sm"
                      >
                        Application Process
                      </a>
                      <a
                        href={REGISTRATION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-maroon text-white text-center rounded-full px-6 py-3 font-medium hover:bg-maroon-dark transition-colors text-sm"
                      >
                        Register Now
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* ── Admissions Guidelines ── */}
              <div id="guidelines" className="pb-20">
                <div className="max-w-4xl text-center">
                  <motion.h2
                    {...fadeUp}
                    className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-8"
                  >
                    Admissions <span className="text-maroon">Guidelines</span>
                  </motion.h2>
                  <motion.div
                    {...fadeUp}
                    className="text-warm-gray leading-relaxed text-left space-y-4"
                  >
                    <p>
                      Khaitan World School follows a transparent and merit-based
                      admission process. We seek students who are eager to learn and
                      families who share our vision of holistic education. Admissions
                      are open for classes Nursery through XII, subject to seat
                      availability.
                    </p>
                    <div className="bg-white rounded-2xl p-6 mt-6">
                      <h3 className="font-semibold text-charcoal text-lg mb-4">
                        Eligibility &amp; Documents Required
                      </h3>
                      <ul className="space-y-2 text-warm-gray">
                        <li className="flex items-start gap-2">
                          <BookOpen size={16} className="text-maroon mt-1 shrink-0" />
                          Age-appropriate class placement as per CBSE guidelines
                        </li>
                        <li className="flex items-start gap-2">
                          <BookOpen size={16} className="text-maroon mt-1 shrink-0" />
                          Birth certificate (original &amp; photocopy)
                        </li>
                        <li className="flex items-start gap-2">
                          <BookOpen size={16} className="text-maroon mt-1 shrink-0" />
                          Aadhaar card of the child and parents
                        </li>
                        <li className="flex items-start gap-2">
                          <BookOpen size={16} className="text-maroon mt-1 shrink-0" />
                          Passport-size photographs (4 nos.)
                        </li>
                        <li className="flex items-start gap-2">
                          <BookOpen size={16} className="text-maroon mt-1 shrink-0" />
                          Transfer Certificate &amp; Report Card from previous school
                        </li>
                        <li className="flex items-start gap-2">
                          <BookOpen size={16} className="text-maroon mt-1 shrink-0" />
                          Address proof (Aadhaar / Utility bill)
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* ── Admission Process ── */}
              <div id="process" className="pb-20 bg-white rounded-2xl p-8">
                <motion.h2
                  {...fadeUp}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-14"
                >
                  Admission <span className="text-maroon">Process</span>
                </motion.h2>

                <div className="grid sm:grid-cols-2 gap-8">
                  {processSteps.map((step, i) => (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.15,
                        duration: 0.5,
                        ease: "easeOut" as const,
                      }}
                      className="relative bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow group"
                    >
                      {/* Step number badge */}
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-maroon text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md">
                        {step.step}
                      </div>

                      <div className="pt-4">
                        <div className="w-16 h-16 bg-light-gray rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-maroon/10 transition-colors">
                          <step.icon size={28} className="text-maroon" />
                        </div>
                        <h3 className="font-serif text-lg font-bold text-charcoal mb-2">
                          {step.title}
                        </h3>
                        <p className="text-warm-gray text-sm leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* ── Fee Structure ── */}
              <div id="fees" className="py-20">
                <motion.h2
                  {...fadeUp}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
                >
                  Fee <span className="text-maroon">Structure</span>
                </motion.h2>
                <motion.p
                  {...fadeUp}
                  className="text-warm-gray text-center mb-12 max-w-2xl mx-auto"
                >
                  We believe quality education should be accessible. Our fee
                  structure is designed to be transparent and fair.
                </motion.p>

                {/* Core fees */}
                <motion.div
                  {...fadeUp}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100"
                >
                  <div className="bg-maroon text-white p-6">
                    <h3 className="font-serif text-xl font-bold">
                      Fee Structure 2026-27
                    </h3>
                    <p className="text-white/70 text-sm mt-1">
                      All classes — Nursery to Senior School
                    </p>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {coreFees.map((row) => (
                      <div
<<<<<<< HEAD
                        key={row.label}
                        className="flex justify-between items-center gap-4 px-6 py-4 hover:bg-cream/50 transition-colors"
=======
                        key={row.grade}
                        className="flex justify-between items-center px-6 py-4 hover:bg-gray-50 transition-colors"
>>>>>>> b1f098b8362c3d29ef483cb38f6aa1820226ee28
                      >
                        <span className="font-medium text-charcoal">
                          {row.label}
                        </span>
                        <span className="text-maroon font-semibold shrink-0">
                          {row.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Sibling concessions */}
                <motion.div {...fadeUp} className="grid sm:grid-cols-2 gap-6 mt-8">
                  {siblingConcessions.map((item) => (
                    <div
                      key={item}
                      className="bg-cream rounded-2xl p-6 text-center shadow-sm"
                    >
                      <p className="font-semibold text-charcoal">{item}</p>
                    </div>
                  ))}
                </motion.div>

                {/* Quarterly due dates */}
                <motion.div {...fadeUp} className="mt-12">
                  <h3 className="font-serif text-xl font-bold text-charcoal text-center mb-6">
                    Quarterly Payment Due Dates
                  </h3>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {feeDueDates.map((row) => (
                      <div
                        key={row.quarter}
                        className="bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-sm"
                      >
                        <p className="text-warm-gray text-sm mb-1">{row.quarter}</p>
                        <p className="font-bold text-maroon">{row.due}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Transport fees */}
                <motion.div
                  {...fadeUp}
                  className="mt-12 bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100"
                >
                  <div className="bg-maroon text-white p-6">
                    <h3 className="font-serif text-xl font-bold">
                      Transport Fees 2026-27
                    </h3>
                    <p className="text-white/70 text-sm mt-1">
                      Monthly fee by area / route
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2 divide-y divide-gray-100 sm:divide-y-0">
                    {transportFees.map((row) => (
                      <div
                        key={row.area}
                        className="flex justify-between items-center gap-4 px-6 py-3 border-b border-gray-100 hover:bg-cream/50 transition-colors"
                      >
                        <span className="text-charcoal text-sm">{row.area}</span>
                        <span className="text-maroon font-semibold text-sm shrink-0">
                          {row.fee}
                        </span>
                      </div>
                    ))}
                  </div>
<<<<<<< HEAD
                </motion.div>

                {/* Important notes */}
                <motion.div {...fadeUp} className="mt-12 bg-cream rounded-3xl p-8">
                  <h3 className="font-serif text-xl font-bold text-charcoal mb-5">
                    Important Fee Rules &amp; Notes
                  </h3>
                  <ul className="space-y-3">
                    {feeNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2 text-warm-gray text-sm leading-relaxed"
                      >
                        <BookOpen size={15} className="text-maroon mt-1 shrink-0" />
                        {note}
                      </li>
                    ))}
                  </ul>
                  <div className="text-center mt-6">
=======
                  <div className="p-6 bg-gray-50 text-center">
                    <p className="text-warm-gray text-xs">
                      * Fees are subject to revision. Contact admissions office for
                      exact figures.
                    </p>
>>>>>>> b1f098b8362c3d29ef483cb38f6aa1820226ee28
                    <a
                      href="#enquiry"
                      className="inline-block bg-maroon text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-maroon-dark transition-colors"
                    >
                      Request Fee Details
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* ── Schedule a Visit ── */}
              <div id="visit" className="py-20 bg-maroon rounded-2xl px-8 mb-20">
                <div className="text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" as const }}
                  >
                    <Calendar size={48} className="text-gold mx-auto mb-6" />
                    <h2 className="font-heading text-white text-3xl md:text-4xl font-bold tracking-tight mb-4">
                      Schedule a <span className="text-black">Visit</span>
                    </h2>
                    <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                      Experience the KWS campus, meet our educators, and see our
                      world-class facilities first-hand. We welcome walk-ins and
                      scheduled visits on all working days.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <a
<<<<<<< HEAD
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 bg-white text-maroon rounded-full px-8 py-3.5 font-semibold hover:bg-cream transition-all shadow-lg"
=======
                        href="#enquiry"
                        className="inline-flex items-center justify-center gap-2 bg-white text-maroon rounded-full px-8 py-3.5 font-semibold hover:bg-gray-100 transition-all shadow-lg"
>>>>>>> b1f098b8362c3d29ef483cb38f6aa1820226ee28
                      >
                        <MapPin size={18} />
                        Book a Campus Tour
                      </a>
                      <a
                        href="tel:+919289121401"
                        className="inline-flex items-center justify-center gap-2 bg-maroon text-white rounded-full px-8 py-3.5 font-semibold hover:bg-white hover:text-maroon transition-all shadow-lg"
                      >
                        <Phone size={18} />
                        Call: +91-9289121401
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* ── Enquiry CTA ── */}
              <div id="enquiry" className="pb-20">
                <motion.div
                  {...fadeUp}
                  className="bg-white rounded-3xl p-8 md:p-12 shadow-sm text-center"
                >
                  <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                    Admission <span className="text-maroon">Enquiry</span>
                  </h2>
                  <p className="text-warm-gray max-w-2xl mx-auto mb-8">
                    Fill out our enquiry form and our admissions team will get
                    back to you within 24 hours.
                  </p>
                  <Link
                    href="/admissions/enquiry"
                    className="inline-flex items-center gap-2 bg-maroon text-white rounded-full px-10 py-4 font-semibold text-lg hover:bg-maroon-dark transition-colors shadow-md hover:shadow-lg"
                  >
                    Start Your Enquiry
                    <ArrowRight size={18} />
                  </Link>
                </motion.div>

                {/* Contact shortcuts */}
                <div className="grid md:grid-cols-2 gap-6 mt-12">
                  <div className="flex items-center gap-4 bg-white rounded-2xl p-6 shadow-sm">
                    <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-maroon" />
                    </div>
                    <div>
                      <p className="text-sm text-warm-gray">Call Admissions</p>
                      <p className="font-semibold text-charcoal">+91-9289121401</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white rounded-2xl p-6 shadow-sm">
                    <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
                      <Mail size={20} className="text-maroon" />
                    </div>
                    <div>
                      <p className="text-sm text-warm-gray">Email Us</p>
                      <p className="font-semibold text-charcoal">
                        admission@khaitanworld.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── FAQs ── */}
              <div id="faqs">
                <motion.h2
                  {...fadeUp}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-12"
                >
                  Frequently Asked <span className="text-maroon">Questions</span>
                </motion.h2>

                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
