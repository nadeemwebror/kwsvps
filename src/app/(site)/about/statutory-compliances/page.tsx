"use client";

import { Fragment, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Compliance Data — numbered as per CBSE mandatory disclosure        */
/* ------------------------------------------------------------------ */

const complianceItems: {
  no: number;
  label: string;
  value: string;
  sub?: { label: string; value: string }[];
}[] = [
  {
    no: 1,
    label:
      "Whether NOC from State/UT or recommendation of Embassy of India obtained?",
    value: "Yes",
    sub: [
      { label: "NOC No.", value: "Letter No. 16783" },
      { label: "NOC Issuing Date", value: "11/03/2024" },
    ],
  },
  {
    no: 2,
    label: "Is the school recognised? If yes, by which authority?",
    value: "Yes — Central Board of Secondary Education, Delhi",
  },
  {
    no: 3,
    label: "Status of Affiliation",
    value: "Provisional",
    sub: [
      { label: "Affiliation No.", value: "2134157" },
      {
        label: "Affiliation with the Board since",
        value: "Secondary School Examination — Class 1 to 10",
      },
    ],
  },
  {
    no: 4,
    label:
      "Name of Trust / Society / Company registered under Section 25 of the Company Act, 1956",
    value: "Bengal Education Society",
  },
  {
    no: 5,
    label: "Name and official address of the Manager / President / Chairman",
    value:
      "Mr. Raman Kochhar — 05 KM Stone, Delhi Meerut Road, Opp ITC Delhi, Raj Nagar Extension, Ghaziabad",
    sub: [
      { label: "Email", value: "admin.head@khaitanworld.com" },
      { label: "Phone", value: "9289121403" },
    ],
  },
  {
    no: 6,
    label: "Area of School Campus",
    value: "",
    sub: [
      { label: "In Acres", value: "3.16 Acres" },
      { label: "Built-up Area (sq. m)", value: "7,683" },
      { label: "Playground Area (sq. m)", value: "5,588" },
    ],
  },
  {
    no: 7,
    label: "Transport Facility — Own Buses",
    value: "13",
  },
  {
    no: 8,
    label: "Mode of Payment of Salary",
    value: "Federal Bank — through single cheque transfer advice",
  },
  {
    no: 9,
    label: "Library Facilities",
    value: "",
    sub: [
      { label: "Library Size", value: "2,917 sq. ft" },
      { label: "Periodicals", value: "10" },
      { label: "Dailies", value: "6" },
      { label: "Total Reference Books", value: "724" },
      { label: "Magazines", value: "10" },
      { label: "Others", value: "361" },
    ],
  },
  {
    no: 10,
    label: "Name of Grievance / Redressal Officer with Email",
    value: "Ms. Anshu Sharma — vice.principal@khaitanworld.com",
  },
  {
    no: 11,
    label: "Academic Session Period",
    value: "April to March",
  },
  {
    no: 12,
    label: "Vacation Period",
    value: "Mid May to End June",
  },
  {
    no: 13,
    label: "Admission Period",
    value: "September to March",
  },
  {
    no: 14,
    label: "Books Prescribed",
    value: "Prescribed by NCERT",
  },
  {
    no: 15,
    label: "Student Strength",
    value: "500+",
  },
  {
    no: 16,
    label: "Student Area Ratio (per student)",
    value: "192 sq. m",
  },
  {
    no: 17,
    label: "Student–Teacher Ratio",
    value: "1 : 15",
  },
];

const facilityItems = [
  { label: "Indoor Games", available: true },
  { label: "Dance Rooms", available: true },
  { label: "Music Rooms", available: true },
  { label: "Health & Medical Check-up", available: true },
  { label: "Swimming Pool", available: false },
  { label: "Gymnasium", available: false },
  { label: "Hostels", available: false },
];

/* ------------------------------------------------------------------ */
/*  Document links — real KWS document URLs                           */
/* ------------------------------------------------------------------ */

const documentLinks: {
  title: string;
  url: string;
  category: "legal" | "academic" | "committee";
}[] = [
  // Legal & Infrastructure
  {
    title: "Affiliation / Upgradation Letter",
    url: "https://khaitanworld.com/docs/affiliation-letter/",
    category: "legal",
  },
  {
    title: "State NOC",
    url: "https://khaitanworld.com/docs/state-noc/",
    category: "legal",
  },
  {
    title: "BSA / RTE Recognition",
    url: "https://khaitanworld.com/docs/bsa-noc/",
    category: "legal",
  },
  {
    title: "Building Safety Certificate",
    url: "https://khaitanworld.com/docs/building-safety/",
    category: "legal",
  },
  {
    title: "Fire Safety Certificate",
    url: "https://khaitanworld.com/docs/fire-khaitan-noc/",
    category: "legal",
  },
  {
    title: "Land Certificate",
    url: "https://khaitanworld.com/docs/land-certificate/",
    category: "legal",
  },
  {
    title: "Water & Sanitation Certificate",
    url: "https://khaitanworld.com/docs/safe-drinking-water-health-hygiene-certificate/",
    category: "legal",
  },
  {
    title: "Water Test Report",
    url: "https://khaitanworld.com/docs/water-test-report/",
    category: "legal",
  },
  {
    title: "Mandatory Public Disclosure",
    url: "https://khaitanworld.com/docs/mandatory-public-disclosure/",
    category: "legal",
  },
  {
    title: "ICC Members (POSH)",
    url: "https://khaitanworld.com/docs/protection-of-women-from-sexual-harassment/",
    category: "legal",
  },
  // Academic
  {
    title: "Fee Structure",
    url: "https://khaitanworld.com/fee-structure/",
    category: "academic",
  },
  {
    title: "Annual Academic Calendar",
    url: "https://khaitanworld.com/docs/academic-calendar-cbse/",
    category: "academic",
  },
  // Committees
  {
    title: "School Management Committee (SMC)",
    url: "https://khaitanworld.com/docs/school-management-committee/",
    category: "committee",
  },
  {
    title: "Parents Teachers Association (PTA)",
    url: "https://khaitanworld.com/docs/parents-teachers-association/",
    category: "committee",
  },
  {
    title: "School Transport Committee",
    url: "https://khaitanworld.com/docs/school-transport-committee/",
    category: "committee",
  },
  {
    title: "POCSO Committee",
    url: "https://khaitanworld.com/docs/pocso-committee/",
    category: "committee",
  },
  {
    title: "POSH Committee",
    url: "https://khaitanworld.com/docs/protection-of-women-from-sexual-harassment-committee/",
    category: "committee",
  },
  {
    title: "Grievance Redressal Committee",
    url: "https://khaitanworld.com/docs/grievance-redressal-committee/",
    category: "committee",
  },
  {
    title: "Canteen & Food Safety Committee",
    url: "https://khaitanworld.com/docs/canteen-management-and-food-safety-committee/",
    category: "committee",
  },
  {
    title: "School Academics Committee",
    url: "https://khaitanworld.com/docs/school-academics-committee/",
    category: "committee",
  },
  {
    title: "Examination Committee",
    url: "https://khaitanworld.com/docs/examination-committee/",
    category: "committee",
  },
];

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */

const FileIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
    />
  </svg>
);

const ExternalIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

const CheckIcon = () => (
  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const CrossIcon = () => (
  <svg className="h-4 w-4 text-warm-gray/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function StatutoryCompliancesPage() {
  const [docFilter, setDocFilter] = useState<
    "all" | "legal" | "academic" | "committee"
  >("all");

  const filteredDocs =
    docFilter === "all"
      ? documentLinks
      : documentLinks.filter((d) => d.category === docFilter);

  const categoryLabels = {
    all: "All Documents",
    legal: "Legal & Infrastructure",
    academic: "Academic",
    committee: "Committees",
  } as const;

  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/kws-school-building.jpg)",
          }}
          role="img"
          aria-label="Khaitan World School campus"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Statutory Compliances
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: "easeOut" as const,
            }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Mandatory public disclosure as required by the Central Board of
            Secondary Education (CBSE).
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* ── Section 1 — School Information ── */}
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-3"
              >
                School <span className="text-maroon">Information</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-10 max-w-3xl"
              >
                The details below are disclosed in compliance with CBSE
                affiliation bye-laws and mandatory public disclosure norms,
                ensuring complete transparency for parents and the community.
              </motion.p>

              {/* Compliance Table */}
              {/* The rounded card used to be `overflow-hidden`, which clipped
                  the table instead of letting it scroll: at 320px the three
                  columns need ~457px, so the whole Details column was cut off
                  and unreachable. `overflow-x-auto` makes that width reachable
                  by swiping, and the `min-w` stops the columns collapsing into
                  unreadable slivers on the way down. */}
              {/* Sideways scrolling has no affordance of its own on a phone,
                  so say so rather than leaving the Details column looking
                  simply cut off. */}
              <p className="md:hidden text-warm-gray text-xs italic mb-2">
                Swipe the table sideways to see the Details column.
              </p>
              <motion.div
                {...fadeUp}
                className="rounded-2xl overflow-x-auto border border-gray-100 shadow-sm mb-6"
                tabIndex={0}
                role="region"
                aria-label="CBSE mandatory disclosure details"
              >
                <table className="w-full min-w-[560px] text-left">
                  <caption className="sr-only">
                    CBSE mandatory public disclosure. Scroll the table sideways
                    to read the Details column.
                  </caption>
                  <thead>
                    <tr className="bg-maroon text-white">
                      <th className="px-4 py-4 font-semibold text-xs uppercase tracking-wider w-10 text-center">
                        #
                      </th>
                      <th className="px-4 py-4 font-semibold text-xs uppercase tracking-wider">
                        Particulars
                      </th>
                      <th className="px-4 py-4 font-semibold text-xs uppercase tracking-wider">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {complianceItems.map((item, i) => (
                      // The fragment is the list child, so the key belongs here
                      // — a shorthand <> cannot carry one.
                      <Fragment key={item.no}>
                        <tr
                          className={i % 2 === 0 ? "bg-[#faf7f2]" : "bg-[#f2ece2]"}
                        >
                          <td className="px-4 py-3.5 text-maroon font-bold text-sm text-center align-top">
                            {item.no}
                          </td>
                          <td className="px-4 py-3.5 text-charcoal font-medium text-sm align-top">
                            {item.label}
                          </td>
                          <td className="px-4 py-3.5 text-warm-gray text-sm align-top">
                            {item.value || "—"}
                          </td>
                        </tr>
                        {item.sub?.map((s) => (
                          <tr
                            key={`sub-${item.no}-${s.label}`}
                            className={
                              i % 2 === 0 ? "bg-[#faf7f2]" : "bg-[#f2ece2]"
                            }
                          >
                            <td className="px-4 py-2" />
                            <td className="px-4 py-2 pl-10 text-warm-gray text-sm italic">
                              {s.label}
                            </td>
                            <td className="px-4 py-2 text-charcoal text-sm font-medium">
                              {s.value}
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </motion.div>

              {/* ── Section 2 — Campus Facilities ── */}
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mt-16 mb-3"
              >
                Campus <span className="text-maroon">Facilities</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-8 max-w-3xl"
              >
                Overview of infrastructure and amenities available on campus.
              </motion.p>

              <motion.div
                {...fadeUp}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10"
              >
                {facilityItems.map((f) => (
                  <div
                    key={f.label}
                    className={`flex items-center gap-3 rounded-xl border px-5 py-4 ${
                      f.available
                        ? "border-green-100 bg-green-50/40"
                        : "border-gray-100 bg-gray-50/40"
                    }`}
                  >
                    {f.available ? <CheckIcon /> : <CrossIcon />}
                    <span
                      className={`text-sm font-medium ${
                        f.available ? "text-charcoal" : "text-warm-gray/60"
                      }`}
                    >
                      {f.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* ── Section 3 — View Documents ── */}
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-3"
              >
                View <span className="text-maroon">Documents</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-8 max-w-3xl"
              >
                All certificates, committee lists, and statutory documents are
                available for public inspection. Click any document to view it
                in a new tab.
              </motion.p>

              {/* Filter tabs */}
              <motion.div {...fadeUp} className="flex flex-wrap gap-2 mb-8">
                {(
                  Object.keys(categoryLabels) as Array<
                    keyof typeof categoryLabels
                  >
                ).map((key) => (
                  <button
                    key={key}
                    onClick={() => setDocFilter(key)}
                    className={`text-sm font-semibold tracking-wide px-5 py-2.5 rounded-full border-2 transition-all duration-300 ${
                      docFilter === key
                        ? "bg-maroon border-maroon text-white"
                        : "bg-transparent border-gray-200 text-charcoal hover:border-maroon hover:text-maroon"
                    }`}
                  >
                    {categoryLabels[key]}
                  </button>
                ))}
              </motion.div>

              {/* Documents Grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={docFilter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" as const }}
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {filteredDocs.map((doc) => (
                    <a
                      key={doc.title}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 rounded-xl border border-gray-100 bg-[#faf7f2] px-5 py-4 shadow-sm hover:shadow-md hover:border-maroon/30 transition-all group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-gray text-maroon mt-0.5">
                        <FileIcon />
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium text-charcoal group-hover:text-maroon transition-colors block">
                          {doc.title}
                        </span>
                        <span className="text-xs text-warm-gray/60 mt-1 flex items-center gap-1">
                          View document <ExternalIcon />
                        </span>
                      </div>
                    </a>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
