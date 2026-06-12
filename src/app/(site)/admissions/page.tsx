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
import SidebarNav from "@/components/ui/SidebarNav";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* Shared styling for every enquiry-form input / select */
const FIELD_CLS =
  "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white";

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

const feeRows = [
  { grade: "Nursery - KG", fee: "Contact for details" },
  { grade: "Class I - V", fee: "Contact for details" },
  { grade: "Class VI - VIII", fee: "Contact for details" },
  { grade: "Class IX - X", fee: "Contact for details" },
  { grade: "Class XI - XII", fee: "Contact for details" },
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
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-cream/50 transition-colors"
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
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [formError, setFormError] = useState("");

  async function handleEnquirySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const utm = new URLSearchParams(window.location.search);

    setFormStatus("submitting");
    setFormError("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          academicYear: fd.get("academicYear"),
          selectClass: fd.get("selectClass"),
          firstName: fd.get("firstName"),
          lastName: fd.get("lastName"),
          dateOfBirth: fd.get("dateOfBirth"),
          gender: fd.get("gender"),
          phone: fd.get("phone"),
          email: fd.get("email"),
          fatherName: fd.get("fatherName"),
          pinCode: fd.get("pinCode") || "",
          adCampaignName: utm.get("utm_ad_campaign") ?? "",
          campaignsName: utm.get("utm_campaign") ?? "",
          adsetName: utm.get("utm_adset") ?? "",
          campaignSourceName: utm.get("utm_source") ?? "",
          adName: utm.get("utm_ad") ?? "",
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "Submission failed");
      }
      setFormStatus("success");
      form.reset();
    } catch (err) {
      setFormStatus("error");
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <>
      {/* ── Hero with Title Overlay ── */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://khaitanworld.com/wp-content/uploads/2022/04/ParentWalk-in.jpg')",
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
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <SidebarNav
                title="Admissions"
                links={sectionNavLinks}
                ctaLabel="Register Now"
                ctaHref="/admissions#enquiry"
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
                        href="#fees"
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
                        href="#enquiry"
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
                    <div className="bg-cream rounded-2xl p-6 mt-6">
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
              <div id="process" className="pb-20 bg-cream rounded-2xl p-8">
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
                        <div className="w-16 h-16 bg-cream rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-maroon/10 transition-colors">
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

                <motion.div
                  {...fadeUp}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100"
                >
                  <div className="bg-maroon text-white p-6">
                    <h3 className="font-serif text-xl font-bold">
                      Fee Overview 2026-27
                    </h3>
                    <p className="text-white/70 text-sm mt-1">
                      Annual fee structure (approx.)
                    </p>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {feeRows.map((row) => (
                      <div
                        key={row.grade}
                        className="flex justify-between items-center px-6 py-4 hover:bg-cream/50 transition-colors"
                      >
                        <span className="font-medium text-charcoal">
                          {row.grade}
                        </span>
                        <span className="text-maroon font-semibold text-sm">
                          {row.fee}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 bg-cream/30 text-center">
                    <p className="text-warm-gray text-xs">
                      * Fees are subject to revision. Contact admissions office for
                      exact figures.
                    </p>
                    <a
                      href="#enquiry"
                      className="inline-block mt-3 bg-maroon text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-maroon-dark transition-colors"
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
                      Schedule a <span className="text-gold">Visit</span>
                    </h2>
                    <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                      Experience the KWS campus, meet our educators, and see our
                      world-class facilities first-hand. We welcome walk-ins and
                      scheduled visits on all working days.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <a
                        href="#enquiry"
                        className="inline-flex items-center justify-center gap-2 bg-white text-maroon rounded-full px-8 py-3.5 font-semibold hover:bg-cream transition-all shadow-lg"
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

              {/* ── Enquiry Form ── */}
              <div id="enquiry" className="pb-20">
                <motion.h2
                  {...fadeUp}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
                >
                  Admission <span className="text-maroon">Enquiry</span>
                </motion.h2>
                <motion.p
                  {...fadeUp}
                  className="text-warm-gray text-center mb-12 max-w-2xl mx-auto"
                >
                  Fill out the form below and our admissions team will get back to
                  you within 24 hours.
                </motion.p>

                <motion.form
                  {...fadeUp}
                  className="bg-cream rounded-3xl p-8 md:p-12 shadow-sm"
                  onSubmit={handleEnquirySubmit}
                >
                  {/* Student Information */}
                  <h3 className="font-heading text-charcoal text-xl font-bold mb-1">
                    Student Information
                  </h3>
                  <div className="h-px w-12 bg-gold mb-6" />
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Academic Year *
                      </label>
                      <select
                        name="academicYear"
                        required
                        className={FIELD_CLS}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select Academic Year
                        </option>
                        <option>2026-27</option>
                        <option>2027-28</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Select Class *
                      </label>
                      <select
                        name="selectClass"
                        required
                        className={FIELD_CLS}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select Class
                        </option>
                        <option>Nursery</option>
                        <option>LKG</option>
                        <option>UKG</option>
                        <option>Class I</option>
                        <option>Class II</option>
                        <option>Class III</option>
                        <option>Class IV</option>
                        <option>Class V</option>
                        <option>Class VI</option>
                        <option>Class VII</option>
                        <option>Class VIII</option>
                        <option>Class IX</option>
                        <option>Class X</option>
                        <option>Class XI</option>
                        <option>Class XII</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Student First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        className={FIELD_CLS}
                        placeholder="First name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Student Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        className={FIELD_CLS}
                        placeholder="Last name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        required
                        className={FIELD_CLS}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Gender *
                      </label>
                      <select
                        name="gender"
                        required
                        className={FIELD_CLS}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select Gender
                        </option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Primary Mobile Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className={FIELD_CLS}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Primary Email ID *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        className={FIELD_CLS}
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        className={FIELD_CLS}
                        placeholder="House no., street, locality"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        City
                      </label>
                      <input type="text" className={FIELD_CLS} placeholder="City" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        PIN Code
                      </label>
                      <input
                        type="text"
                        name="pinCode"
                        inputMode="numeric"
                        pattern="\d{6}"
                        title="6-digit PIN code"
                        className={FIELD_CLS}
                        placeholder="PIN code"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        className={FIELD_CLS}
                        placeholder="Country"
                        defaultValue="India"
                      />
                    </div>
                  </div>

                  {/* Parent Information */}
                  <h3 className="font-heading text-charcoal text-xl font-bold mt-10 mb-1">
                    Parent Information
                  </h3>
                  <div className="h-px w-12 bg-gold mb-6" />
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Father&apos;s Name *
                      </label>
                      <input
                        type="text"
                        name="fatherName"
                        required
                        className={FIELD_CLS}
                        placeholder="Father's full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Father&apos;s Mobile Number *
                      </label>
                      <input
                        type="tel"
                        className={FIELD_CLS}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Father&apos;s Email ID
                      </label>
                      <input
                        type="email"
                        className={FIELD_CLS}
                        placeholder="father@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Mother&apos;s Name *
                      </label>
                      <input
                        type="text"
                        className={FIELD_CLS}
                        placeholder="Mother's full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Mother&apos;s Mobile Number *
                      </label>
                      <input
                        type="tel"
                        className={FIELD_CLS}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Mother&apos;s Email ID
                      </label>
                      <input
                        type="email"
                        className={FIELD_CLS}
                        placeholder="mother@email.com"
                      />
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    {formStatus === "success" && (
                      <p className="mb-4 bg-green-50 text-green-800 border border-green-200 rounded-xl px-6 py-3 inline-block">
                        Thank you! Your enquiry has been submitted. Our
                        admissions team will contact you within 24 hours.
                      </p>
                    )}
                    {formStatus === "error" && (
                      <p className="mb-4 bg-red-50 text-red-800 border border-red-200 rounded-xl px-6 py-3 inline-block">
                        {formError}
                      </p>
                    )}
                    <div>
                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="inline-flex items-center gap-2 bg-maroon text-white rounded-full px-10 py-4 font-semibold text-lg hover:bg-maroon-dark transition-colors shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {formStatus === "submitting"
                          ? "Submitting..."
                          : "Submit Enquiry"}
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </motion.form>

                {/* Contact shortcuts */}
                <div className="grid md:grid-cols-2 gap-6 mt-12">
                  <div className="flex items-center gap-4 bg-cream rounded-2xl p-6 shadow-sm">
                    <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-maroon" />
                    </div>
                    <div>
                      <p className="text-sm text-warm-gray">Call Admissions</p>
                      <p className="font-semibold text-charcoal">+91-9289121401</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-cream rounded-2xl p-6 shadow-sm">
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
