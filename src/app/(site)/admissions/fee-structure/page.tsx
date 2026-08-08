"use client";

import { motion } from "framer-motion";
import { BadgePercent, ArrowRight } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Data — Fee Structure 2026-27                                       */
/* ------------------------------------------------------------------ */

const feeTable = [
  {
    particulars: "Registration Fee (one-time, non-refundable)",
    fee: "₹1,100",
  },
  { particulars: "Admission Fee (one-time, non-refundable)", fee: "₹9,000" },
  {
    particulars: "Composite Fee — monthly (payable quarterly)",
    fee: "₹13,800",
  },
  {
    particulars: "Innovation Hub (Class III onwards) — monthly",
    fee: "₹618",
  },
];

const siblingConcessions = [
  "50% Sibling Concession on Admission Fees",
  "20% Sibling Concession for the Eldest Child on the School Fee",
];

const notes = [
  "Composite school fees are subject to yearly revision as per the provisions of the Uttar Pradesh Self-Financed Independent Schools (Fee Regulation) Act, 2018.",
  "Other charges, including bus fees, are subject to yearly revision at the discretion of the management.",
  "The school does not charge any donation / capitation fees.",
  "School fees, extended-day charges, after-school programs, and transport fees are to be paid quarterly, before or on the due dates: 15th April, 15th July, 15th October, and 15th January.",
  "Payment is accepted via demand draft, cheque, or online through the school app.",
  "The fee is charged for the number of working days of a particular session and is to be paid quarterly in equal instalments.",
  "The fee is refundable in full if a new student has not availed the facility even for a single day; otherwise the withdrawal policy applies.",
  "After the due date, payment is accepted only via demand draft or online transfer. If the fee remains unpaid by the 30th of the month following the quarter, the child's name is struck off the rolls.",
  "Late fees are calculated from the day after the due date up to the date the payment is received, at ₹50 per day.",
  "A dishonoured cheque attracts a ₹250 service charge, plus applicable late fees until payment is made by demand draft.",
  "Extra charges on debit / credit card payments, as applicable, are borne by the parent.",
  "If the child has attended school even for a single day in the quarter, the entire quarter's fee is applicable.",
];

const exclusions =
  "The composite fee does not include notebooks, textbooks, stationery, uniforms, optional excursions, competitive exam charges, special events, after-school activities, or transport. These are charged separately, as applicable.";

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

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function FeeStructurePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/fee-structure-hero.jpg')",
          }}
          role="img"
          aria-label="A parent going through a child's portfolio with a teacher in a Khaitan World School classroom"
        />
        {/* Bright classroom with pale wooden desks under the title, so the
            light house scrim left the white type barely legible. Weighted to
            the bottom, where the title sits. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.44) 60%, rgba(0,0,0,0.72) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Fee Structure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Transparent, fair, and fully compliant — session 2026-27.
          </motion.p>
        </div>
      </section>

      {/* ── Sidebar + Content ── */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* ── Fee table (new students) ── */}
              <motion.div {...fadeUp} className="mb-10">
                <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  Fee <span className="text-maroon">Structure</span>
                </h2>
                <p className="text-warm-gray mb-10">
                  For new students — session 2026-27
                </p>
                <div className="bg-[#faf7f2] rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="grid grid-cols-[1fr_auto] bg-maroon text-white px-6 py-4 font-semibold gap-4">
                    <span>Particulars</span>
                    <span>Fee</span>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {feeTable.map((row) => (
                      <div
                        key={row.particulars}
                        className="grid grid-cols-[1fr_auto] items-center gap-4 px-6 py-4 hover:bg-light-gray/60 transition-colors"
                      >
                        <span className="font-medium text-charcoal">
                          {row.particulars}
                        </span>
                        <span className="text-maroon font-semibold">
                          {row.fee}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* ── Sibling concession banners ── */}
              <motion.div {...fadeUp} className="grid sm:grid-cols-2 gap-6 mb-10">
                {siblingConcessions.map((item) => (
                  <div
                    key={item}
                    className="bg-maroon text-white rounded-2xl px-6 py-4 text-center shadow-md flex flex-col items-center gap-3"
                  >
                    <BadgePercent size={28} className="text-gold" />
                    <p className="font-bold">{item}</p>
                  </div>
                ))}
              </motion.div>

              {/* ── Note ── */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-10 md:py-7 mb-10"
              >
                <h2 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  Note
                </h2>
                <ol className="space-y-3 list-none">
                  {notes.map((note, i) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-warm-gray text-sm leading-relaxed"
                    >
                      <span className="w-6 h-6 bg-maroon/10 text-maroon rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {note}
                    </li>
                  ))}
                </ol>
              </motion.div>

              {/* ── Exclusions ── */}
              <motion.div
                {...fadeUp}
                className="bg-[#faf7f2] rounded-3xl shadow-sm border border-gray-100 px-8 py-6 md:px-10 md:py-7 mb-10"
              >
                <h2 className="font-heading text-charcoal text-2xl md:text-3xl font-bold tracking-tight mb-4">
                  Exclusions
                </h2>
                <p className="text-warm-gray leading-relaxed mb-6">
                  {exclusions}
                </p>
                <p className="text-warm-gray text-sm leading-relaxed">
                  For withdrawal and Transfer Certificate rules, see the{" "}
                  <Link
                    href="/admissions/guidelines"
                    className="text-maroon font-semibold hover:text-maroon-dark transition-colors"
                  >
                    Admission Guidelines
                  </Link>
                  .
                </p>
              </motion.div>

              {/* ── Transport Charges ── */}
              <motion.div {...fadeUp} className="mb-10">
                <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-10">
                  Transport Charges{" "}
                  <span className="text-maroon">(as per location)</span>
                </h2>
                <div className="bg-[#faf7f2] rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="grid grid-cols-[3rem_1fr_auto] bg-maroon text-white px-6 py-4 font-semibold gap-4">
                    <span>Sr No.</span>
                    <span>Area Covered</span>
                    <span>Bus Fee — Monthly (2026-27)</span>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {transportFees.map((row, i) => (
                      <div
                        key={row.area}
                        className="grid grid-cols-[3rem_1fr_auto] items-center gap-4 px-6 py-3 hover:bg-light-gray/60 transition-colors"
                      >
                        <span className="text-warm-gray text-sm">{i + 1}</span>
                        <span className="text-charcoal text-sm font-medium">
                          {row.area}
                        </span>
                        <span className="text-maroon font-semibold text-sm">
                          {row.fee}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* ── CTA ── */}
              <motion.div
                {...fadeUp}
                className="bg-gradient-to-r from-maroon to-maroon-dark text-white text-center rounded-2xl px-8 py-9"
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">
                  Questions about fees?
                </h2>
                <p className="text-white/80 mb-6">
                  Our admissions team is happy to help with anything
                  fee-related.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-3.5 rounded-full hover:bg-light-gray transition-all shadow-lg"
                >
                  Contact Us <ArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
