"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  Star,
  ShieldAlert,
  Info,
  CalendarDays,
  Users,
  FileCheck,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const ageCriteria = [
  { grade: "Nursery", age: "3 years & above" },
  { grade: "LKG", age: "4 years & above" },
  { grade: "UKG", age: "5 years & above" },
  { grade: "Other Grades", age: "1 year per class to be added" },
];

const cbseClauseX = [
  "Application for admission to be granted.",
  "Progress report of the qualifying Class IX (as applicable) of the child and their CBSE Registration Number.",
  "Copy of transfer orders of parents, or an original affidavit as proof of actual shifting of family/house from one place to another with valid reasons.",
  "Declaration by the Head of the Institution in the prescribed format already sent by the CBSE office.",
];

const admissionDocuments = [
  "Photocopy of Birth Certificate issued by the Municipal Corporation or Registrar of Birth.",
  "Photocopy of either the Passport, Aadhaar Card, or Voter I-Card as proof of residence. Originals are required for verification.",
];

const generalNotices = [
  {
    icon: Info,
    title: "Keep Your Records Updated",
    body: "Please ensure the school office is informed of any changes in your communication address, phone number, email ID, or other relevant information, so records stay current and you don't miss important communication.",
  },
  {
    icon: ShieldAlert,
    title: "Rights of Admission",
    body: "The Management of the school reserves all rights of admission or rejection and is not bound to give reasons for the admission or rejection of any candidate.",
  },
  {
    icon: CalendarDays,
    title: "Academic Session",
    body: "The school's academic session commences in April every year.",
  },
  {
    icon: Users,
    title: "Parent Orientation",
    body: "An Orientation Program for parents is conducted in the last week of March. Communication regarding the same is sent in advance through the appropriate medium.",
  },
];

const feePaymentRules = [
  "Please pay the admission fee before the due date to secure your ward's admission after result declaration. Admission cannot be guaranteed if the admission fee is not paid by the due date. This is a one-time payment.",
  "Quarterly fee is charged in the months of April, July, October, and January respectively.",
  "For bus goers, the transport fee is charged along with the quarterly fee.",
  "Fee is payable by A/C payee cheque, credit card, online payment, or demand draft / pay order in favour of Khaitan World School.",
  "The name of your ward, class, and admission number should be written on the back of the cheque / demand draft / pay order.",
  "Any fee paid to the school is non-refundable.",
];

const tcRules = [
  "The Transfer Certificate has to be applied for at the school through a physical form or by email. At least one month's notice should be given for the withdrawal of a student, or one month's fee should be deposited in lieu of the notice period.",
  "The application for the Transfer Certificate should be signed by the father/mother/legal guardian who signed the Admission Form at the time of admission of the concerned student. All dues must be cleared before a Transfer Certificate is issued. No Transfer Certificate will be issued where a student is withdrawn without prior notice.",
  "A written application addressed to the Principal should be submitted by the parents for the withdrawal of a student from the school. No cognisance will be given to verbal intimations, email notifications, or information shared with the class teacher or any coordinator in the course of a meeting.",
  "The processing of the school-leaving form takes a minimum of 15 working days from the date of application.",
  "Students who leave the school in April/May must pay the fee for the full quarter.",
  "Students can be asked to leave the school on the following grounds: (a) gross misconduct / indiscipline / non-payment of fee; (b) consistent failure to pay the fee before due dates despite reminders; (c) absence without leave, or unexplained absence, for more than 15 consecutive days.",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function AdmissionGuidelinesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/guidelines-hero.jpg')",
          }}
          role="img"
          aria-label="A Khaitan World School briefing for parents in the library, with a 'Be more. Be better.' slide on screen"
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
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Admission Guidelines
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Age criteria, documents, policies, and everything else you need to
            know.
          </motion.p>
        </div>
      </section>

      {/* ── Sidebar + Content ── */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* Intro note */}
              <motion.div
                {...fadeUp}
                className="bg-maroon/5 border border-maroon/20 rounded-2xl px-6 py-4 md:px-8 md:py-6 mb-8 flex items-start gap-4"
              >
                <FileCheck size={24} className="text-maroon shrink-0 mt-0.5" />
                <p className="text-charcoal leading-relaxed">
                  Please carry <strong>original documents</strong> along with
                  self-attested copies for verification at the time of
                  admission.
                </p>
              </motion.div>

              {/* Age criteria */}
              <motion.div {...fadeUp} className="mb-8">
                <h2 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-3">
                  Age <span className="text-maroon">Criteria</span>
                </h2>
                <p className="text-warm-gray mb-6">
                  The child should have met the criteria below on 31st July of
                  the calendar year in which admission is sought.
                </p>
                <div className="bg-[#faf7f2] rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="grid grid-cols-[1fr_1fr] bg-maroon text-white px-6 py-4 font-semibold gap-4">
                    <span>Class</span>
                    <span>Age as on 31st July</span>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {ageCriteria.map((row) => (
                      <div
                        key={row.grade}
                        className="grid grid-cols-[1fr_1fr] items-center gap-4 px-6 py-4 hover:bg-light-gray/60 transition-colors"
                      >
                        <span className="font-medium text-charcoal">
                          {row.grade}
                        </span>
                        <span className="text-maroon font-semibold">
                          {row.age}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Interaction / assessment */}
              <motion.div
                {...fadeUp}
                className="grid md:grid-cols-2 gap-6 mb-8"
              >
                <div className="bg-[#faf7f2] rounded-2xl px-8 py-6 shadow-sm border border-gray-100">
                  <h3 className="font-heading text-charcoal text-xl font-bold mb-3">
                    Nursery, LKG &amp; UKG
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    An informal interaction with the child is conducted to
                    understand the child&apos;s school readiness, developmental
                    milestones, and special needs, if any.
                  </p>
                </div>
                <div className="bg-[#faf7f2] rounded-2xl px-8 py-6 shadow-sm border border-gray-100">
                  <h3 className="font-heading text-charcoal text-xl font-bold mb-3">
                    Grade 1 Onwards
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    To assess where the child stands on the learning continuum
                    and to understand their competencies in various learning
                    domains, there will be a written assessment.
                  </p>
                </div>
              </motion.div>

              {/* CBSE Class X clause */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-10 md:py-7 mb-8"
              >
                <h2 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-3">
                  CBSE Clause — Class X Admission
                </h2>
                <p className="text-warm-gray mb-6">
                  For candidates seeking Class X admission from another
                  district, the following are required:
                </p>
                <ul className="space-y-4">
                  {cbseClauseX.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Star
                        size={18}
                        className="text-gold fill-gold mt-0.5 shrink-0"
                      />
                      <p className="text-charcoal text-sm leading-relaxed">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Documents required */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-10 md:py-7 mb-8"
              >
                <h2 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  Documents Required at the Time of Admission
                </h2>
                <ul className="space-y-4">
                  {admissionDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="text-maroon mt-0.5 shrink-0"
                      />
                      <p className="text-charcoal text-sm leading-relaxed">
                        {doc}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* No-donations warning */}
              <motion.div
                {...fadeUp}
                className="bg-maroon text-white rounded-2xl px-8 py-6 md:px-10 md:py-7 mb-8"
              >
                <div className="flex items-start gap-4">
                  <ShieldAlert size={28} className="shrink-0 mt-1 text-gold" />
                  <div>
                    <h3 className="font-heading text-xl font-bold mb-2">
                      The School Does Not Accept Donations for Admission
                    </h3>
                    <p className="text-white/85 text-sm leading-relaxed">
                      Please be aware of third parties making false claims of
                      procuring admission and collecting money on behalf of the
                      school. The school will not be responsible for any such
                      transaction. Please inform the school authorities if you
                      come across such parties so that appropriate action can
                      be taken.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* General notices */}
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {generalNotices.map((notice, i) => (
                  <motion.div
                    key={notice.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.08,
                      ease: "easeOut" as const,
                    }}
                    className="bg-[#faf7f2] rounded-2xl px-7 py-5 shadow-sm border border-gray-100"
                  >
                    <div className="w-11 h-11 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center mb-4">
                      <notice.icon size={22} />
                    </div>
                    <h4 className="font-heading text-charcoal text-lg font-bold mb-2">
                      {notice.title}
                    </h4>
                    <p className="text-warm-gray text-sm leading-relaxed">
                      {notice.body}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Fee payment procedure */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-10 md:py-7 mb-8"
              >
                <h2 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  Procedure for <span className="text-maroon">Fee Payment</span>
                </h2>
                <ul className="space-y-3">
                  {feePaymentRules.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-3 text-warm-gray text-sm leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 bg-maroon rounded-full shrink-0 mt-2" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Transfer Certificate rules */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-10 md:py-7"
              >
                <h2 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  Rules &amp; Regulations for{" "}
                  <span className="text-maroon">Transfer Certificate</span>
                </h2>
                <ol className="space-y-4 list-none">
                  {tcRules.map((rule, i) => (
                    <li
                      key={rule}
                      className="flex items-start gap-3 text-warm-gray text-sm leading-relaxed"
                    >
                      <span className="w-6 h-6 bg-maroon/10 text-maroon rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {rule}
                    </li>
                  ))}
                </ol>
                <p className="text-charcoal text-sm font-medium mt-6 bg-light-gray rounded-xl px-5 py-4">
                  Note: The Principal&apos;s decision will be final in all
                  cases of withdrawal or striking off the name of a student.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
