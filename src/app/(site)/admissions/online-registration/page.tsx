"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  ExternalLink,
  IndianRupee,
  KeyRound,
  AlertTriangle,
} from "lucide-react";
import { REGISTRATION_URL } from "@/lib/constants";

const requiredDocuments = [
  "Recent photograph of the child and both parents (JPEG/JPG format)",
  "Valid email ID for communication",
  "Aadhaar Card details of the child",
  "Birth Certificate of the child",
  "Previous academic records (where applicable)",
];

const importantNotes = [
  {
    icon: IndianRupee,
    title: "Registration Fee",
    body: "The registration form along with the registration fee of ₹1,100/- must be deposited online within the stipulated time. This is a one-time, non-refundable charge. Registration does not guarantee admission unless the candidate has successfully completed the entire process.",
  },
  {
    icon: KeyRound,
    title: "Login Credentials",
    body: "The system will automatically generate your username and password when you complete and upload your registration form adequately. In case you don't receive any acknowledgment, contact the school reception immediately.",
  },
  {
    icon: AlertTriangle,
    title: "Incomplete Forms",
    body: "Incomplete registration forms or those with incorrect information will automatically stand rejected.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function OnlineRegistrationPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/online-registration-hero.jpg')",
          }}
          role="img"
          aria-label="A laptop on a desk showing the Khaitan World School online registration form"
        />
        {/* The banner is a pale cream graphic, so the flat 8% wash the photo
            heroes use left the white title barely legible. Weighted to the
            bottom, where the title and subtitle sit, so the artwork stays
            bright at the top. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.62) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Online Registration
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Register your child for the upcoming academic session.
          </motion.p>
        </div>
      </section>

      {/* ── Sidebar + Content ── */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* Registration CTA */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-12 md:py-8 text-center mb-10"
              >
                <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  Registration for Academic Session{" "}
                  <span className="text-maroon">2026-27</span>
                </h2>
                <p className="text-warm-gray leading-relaxed max-w-2xl mx-auto mb-8">
                  Complete your child&apos;s registration through our secure
                  online registration portal. Keep the documents listed below
                  ready before you begin.
                </p>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-10 py-4 rounded-full hover:bg-maroon-dark transition-all shadow-lg"
                >
                  Register Online <ExternalLink size={18} />
                </a>
              </motion.div>

              {/* Documents checklist */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-10 md:py-7 mb-10"
              >
                <h3 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-3">
                  Important Information Regarding Online Registration
                </h3>
                <p className="text-warm-gray mb-6">
                  Kindly ensure you have the following documents before
                  starting the registration process:
                </p>
                <ul className="space-y-4">
                  {requiredDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="text-maroon mt-0.5 shrink-0"
                      />
                      <p className="text-charcoal">{doc}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Important notes */}
              <div className="grid md:grid-cols-3 gap-6">
                {importantNotes.map((note, i) => (
                  <motion.div
                    key={note.title}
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
                      <note.icon size={22} />
                    </div>
                    <h4 className="font-heading text-charcoal text-lg font-bold mb-2">
                      {note.title}
                    </h4>
                    <p className="text-warm-gray text-sm leading-relaxed">
                      {note.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
