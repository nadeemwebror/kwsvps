"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  ClipboardCheck,
  Route,
  IndianRupee,
  BookOpen,
  ArrowRight,
  Phone,
  Mail,
  HelpCircle,
} from "lucide-react";
import { SCHOOL_EMAIL, SCHOOL_PHONE } from "@/lib/constants";
import AdmissionsSidebar from "@/components/ui/AdmissionsSidebar";

const subPages = [
  {
    icon: FileText,
    title: "Admission Enquiry",
    description:
      "Share your details and our admissions counsellor will reach out to guide you through the process.",
    href: "/admissions/enquiry",
  },
  {
    icon: ClipboardCheck,
    title: "Online Registration",
    description:
      "Register online for the academic session 2026-27 and submit the required documents.",
    href: "/admissions/online-registration",
  },
  {
    icon: Route,
    title: "Registration & Admission Procedure",
    description:
      "A step-by-step view of the admission journey — from enquiry to admission decision.",
    href: "/admissions/procedure",
  },
  {
    icon: IndianRupee,
    title: "Fee Structure",
    description:
      "Transparent, fully compliant fee details for the session, including transport fees and concessions.",
    href: "/admissions/fee-structure",
  },
  {
    icon: BookOpen,
    title: "Admission Guidelines",
    description:
      "Age criteria, documents required, fee payment procedure, and school policies at a glance.",
    href: "/admissions/guidelines",
  },
  {
    icon: HelpCircle,
    title: "Frequently Asked Questions",
    description:
      "Answers to common questions about admissions, curriculum, safety, transport, and more.",
    href: "/about/faqs",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AdmissionsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/ParentWalk-in.jpg')",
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
            Admissions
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
              <AdmissionsSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                Start Your <span className="text-maroon">Journey</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-12 max-w-3xl"
              >
                Everything you need for the admission process — enquire,
                register, understand the procedure, review the fee structure,
                and read our admission guidelines.
              </motion.p>

              {/* Sub-page cards */}
              <div className="grid sm:grid-cols-2 gap-6 pb-16">
                {subPages.map((page, i) => (
                  <motion.div
                    key={page.href}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.08,
                      ease: "easeOut" as const,
                    }}
                  >
                    <Link
                      href={page.href}
                      className="group flex flex-col h-full bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
                    >
                      <div className="w-12 h-12 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center mb-5">
                        <page.icon size={24} />
                      </div>
                      <h3 className="font-heading text-charcoal text-xl font-bold mb-2">
                        {page.title}
                      </h3>
                      <p className="text-warm-gray text-sm leading-relaxed mb-5 flex-1">
                        {page.description}
                      </p>
                      <span className="inline-flex items-center gap-2 text-maroon text-sm font-semibold group-hover:gap-3 transition-all">
                        Learn More <ArrowRight size={16} />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Schedule a Visit CTA */}
              <motion.div
                {...fadeUp}
                className="bg-gradient-to-r from-maroon to-maroon-dark text-white rounded-2xl px-8 py-12 text-center"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">
                  Visit Us Before You Decide
                </h2>
                <p className="text-white/80 mb-8 max-w-2xl mx-auto">
                  Experience the campus, meet our educators, and see learning
                  in action. We&apos;d love to show you around.
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <Link
                    href="/campus-tour"
                    className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-3.5 rounded-full hover:bg-light-gray transition-all shadow-lg"
                  >
                    Book a Campus Tour
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white hover:text-maroon transition-all shadow-lg"
                  >
                    Contact Us
                  </Link>
                </div>
                <div className="flex justify-center gap-8 flex-wrap mt-8 text-sm text-white/90">
                  <a
                    href={`tel:${SCHOOL_PHONE[0]}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone size={16} /> {SCHOOL_PHONE[0]}
                  </a>
                  <a
                    href={`mailto:${SCHOOL_EMAIL}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail size={16} /> {SCHOOL_EMAIL}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
