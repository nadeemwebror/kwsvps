"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  PhoneCall,
  ClipboardCheck,
  School,
  ArrowDown,
  CheckCircle,
  Baby,
  GraduationCap,
} from "lucide-react";

const commonSteps = [
  {
    icon: FileText,
    title: "Admission Enquiry",
    description: "Fill out the online admission enquiry form.",
    href: "/admissions/enquiry",
    linkLabel: "Go to Enquiry Form",
  },
  {
    icon: PhoneCall,
    title: "Admission Counselling",
    description: "You will receive a call from our admissions counsellor.",
  },
  {
    icon: ClipboardCheck,
    title: "Online Registration",
    description:
      "Complete the online registration process and submit the required documents.",
    href: "/admissions/online-registration",
    linkLabel: "Go to Online Registration",
  },
  {
    icon: School,
    title: "School Visit",
    description:
      "Parent and student will be invited to visit the school campus for the further process.",
  },
];

const branches = [
  {
    icon: Baby,
    title: "Nursery, LKG & UKG",
    steps: ["Student Interaction", "Parent Interaction", "Admission Decision"],
  },
  {
    icon: GraduationCap,
    title: "Grade 1 Onwards",
    steps: [
      "Student Admission Test / Interaction",
      "Parent Interaction",
      "Admission Decision",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function ProcedurePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/procedure-hero.jpg')",
          }}
          role="img"
          aria-label="Parents in an admissions meeting with a Khaitan World School counsellor"
        />
        {/* The house scrim — a light gradient weighted to the bottom, so the
            white title reads without dulling the photo. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.22) 70%, rgba(0,0,0,0.38) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Registration &amp; Admission Procedure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Your step-by-step guide from enquiry to admission.
          </motion.p>
        </div>
      </section>

      {/* ── Sidebar + Content ── */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-8"
              >
                How Admission <span className="text-maroon">Works</span>
              </motion.h2>

              {/* Common steps — vertical timeline */}
              <div className="relative">
                <div className="absolute left-6 top-6 bottom-6 border-l-2 border-maroon/20" />
                <div className="space-y-6">
                  {commonSteps.map((step, i) => (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.08,
                        ease: "easeOut" as const,
                      }}
                      className="relative flex gap-6"
                    >
                      <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-maroon text-white flex items-center justify-center font-bold">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="flex-1 bg-[#faf7f2] rounded-2xl px-6 py-4 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-2">
                          <step.icon size={20} className="text-maroon" />
                          <h3 className="font-heading text-charcoal text-lg font-bold">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-warm-gray text-sm leading-relaxed">
                          {step.description}
                        </p>
                        {step.href && (
                          <Link
                            href={step.href}
                            className="inline-flex items-center min-h-11 gap-1.5 text-maroon text-sm font-semibold mt-1 hover:text-maroon-dark transition-colors"
                          >
                            {step.linkLabel} →
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Branch connector */}
              <motion.div {...fadeUp} className="text-center my-10">
                <ArrowDown size={28} className="text-maroon mx-auto mb-3" />
                <p className="text-charcoal font-semibold">
                  The next steps depend on the class you are applying for
                </p>
              </motion.div>

              {/* Branches */}
              <div className="grid md:grid-cols-2 gap-6">
                {branches.map((branch, b) => (
                  <motion.div
                    key={branch.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: b * 0.1,
                      ease: "easeOut" as const,
                    }}
                    className="bg-[#faf7f2] rounded-2xl px-8 py-6 shadow-sm border-2 border-maroon/15"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-11 h-11 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center">
                        <branch.icon size={22} />
                      </div>
                      <h3 className="font-heading text-charcoal text-xl font-bold">
                        {branch.title}
                      </h3>
                    </div>
                    <div className="space-y-1">
                      {branch.steps.map((step, i) => (
                        <div key={step}>
                          <div className="flex items-center gap-3 bg-light-gray rounded-xl px-5 py-3.5">
                            <span className="w-6 h-6 shrink-0 rounded-full bg-maroon text-white text-xs font-bold flex items-center justify-center">
                              {i + 1}
                            </span>
                            <p className="text-charcoal text-sm font-medium">
                              {step}
                            </p>
                          </div>
                          {i < branch.steps.length - 1 && (
                            <ArrowDown
                              size={16}
                              className="text-maroon/50 mx-auto my-1"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Final note */}
              <motion.div
                {...fadeUp}
                className="mt-10 bg-gradient-to-r from-maroon to-maroon-dark text-white rounded-2xl px-8 py-7 text-center"
              >
                <CheckCircle size={32} className="mx-auto mb-4 text-white/90" />
                <p className="text-lg leading-relaxed max-w-2xl mx-auto">
                  Admission will be confirmed upon successful completion of the
                  admission process and payment of the applicable fee.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
