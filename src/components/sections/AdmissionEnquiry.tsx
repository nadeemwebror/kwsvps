"use client";

import { motion } from "framer-motion";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "Admission enquiry — Come and see the school."
 * section (khaitan-world-ghaziabad.vercel.app), with one swap: the enquiry
 * form card on the right is replaced by the Calendly scheduling embed.
 */

const bullets = [
  "A warm welcome and a walk through the rooms",
  "Meet the team who will care for your child",
  "We reply within one working day",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AdmissionEnquiry() {
  return (
    <section
      className="py-14 bg-[#faf7f2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Copy */}
          <motion.div {...fadeUp}>
            <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
              Admission enquiry
            </p>
            <h2
              className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              Come and see the{" "}
              <span className="whitespace-nowrap">
                <MarkerWord>school</MarkerWord>.
              </span>
            </h2>
            <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] mb-8 max-w-[30rem]">
              Admissions are open for Nursery to Class IX for the 2025-26
              session. Tell us about your child and our team will be in touch.
            </p>

            <ul className="space-y-4 mb-9">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#bf1e24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span className="text-[#221d22]/80 text-[1.05rem]">{b}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://api.whatsapp.com/send?phone=919289121401"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#9a6f2e] px-6 py-3.5 text-[0.95rem] font-semibold leading-none text-[#fcfaf6] transition-colors hover:bg-[#855f26]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              Prefer to chat? WhatsApp us
            </a>
          </motion.div>

          {/* Calendly card — replaces the reference's enquiry form */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="bg-[#faf7f2] border border-[#211921]/12 rounded-[20px] overflow-hidden"
          >
            <iframe
              src="https://calendly.com/admission-khaitanworld/30min?hide_gdpr_banner=1"
              title="Schedule a school visit"
              className="w-full h-[720px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
