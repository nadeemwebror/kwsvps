/**
 * The statutory documents the school publishes, and the scans that make up
 * each one.
 *
 * These lived on the WordPress site as /docs/<slug>/ pages, each displaying a
 * scanned certificate or committee list. That install now sits at
 * school1.khaitanworld.com and khaitanworld.com serves this site, so every one
 * of those links had become a 404 on a compliance page. The scans are held here
 * instead, under public/docs/<slug>/, and rendered by
 * /about/statutory-compliances/[doc].
 *
 * `files` is in the order the school displayed them — several documents run to
 * more than one page, and the Mandatory Public Disclosure to eighteen.
 */

export type StatutoryCategory = "legal" | "academic" | "committee";

export type StatutoryDocument = {
  /** URL segment, carried over from WordPress so old links still resolve. */
  slug: string;
  title: string;
  category: StatutoryCategory;
  /** Public paths of the scans, in display order. */
  files: string[];
};

export const STATUTORY_DOCUMENTS: StatutoryDocument[] = [
  {
    slug: "affiliation-letter",
    title: "Affiliation / Upgradation Letter",
    category: "legal",
    files: [
      "/docs/affiliation-letter/affiliation1.jpg",
      "/docs/affiliation-letter/affiliation2.jpg",
    ],
  },
  {
    slug: "bsa-noc",
    title: "BSA / RTE Recognition",
    category: "legal",
    files: [
      "/docs/bsa-noc/bsa1.jpg",
      "/docs/bsa-noc/bsa2.jpg",
    ],
  },
  {
    slug: "building-safety",
    title: "Building Safety Certificate",
    category: "legal",
    files: [
      "/docs/building-safety/buildingsafety.jpg",
    ],
  },
  {
    slug: "fire-khaitan-noc",
    title: "Fire Safety Certificate",
    category: "legal",
    files: [
      "/docs/fire-khaitan-noc/kwsfireup.jpg",
    ],
  },
  {
    slug: "protection-of-women-from-sexual-harassment",
    title: "ICC Members (POSH)",
    category: "legal",
    files: [
      "/docs/protection-of-women-from-sexual-harassment/poshcom2.jpg",
    ],
  },
  {
    slug: "land-certificate",
    title: "Land Certificate",
    category: "legal",
    files: [
      "/docs/land-certificate/landcertificate-1.jpg",
    ],
  },
  {
    slug: "mandatory-public-disclosure",
    title: "Mandatory Public Disclosure",
    category: "legal",
    files: [
      "/docs/mandatory-public-disclosure/mkwsnew.jpg",
      "/docs/mandatory-public-disclosure/mandatorydisclosure2.pdf",
      "/docs/mandatory-public-disclosure/p2ml2.jpg",
      "/docs/mandatory-public-disclosure/p2ml3.jpg",
      "/docs/mandatory-public-disclosure/p2ml4.jpg",
      "/docs/mandatory-public-disclosure/p2ml5.jpg",
      "/docs/mandatory-public-disclosure/ml1.jpg",
      "/docs/mandatory-public-disclosure/ml2.jpg",
      "/docs/mandatory-public-disclosure/ml3.jpg",
      "/docs/mandatory-public-disclosure/ml4new.jpg",
      "/docs/mandatory-public-disclosure/ml5.jpg",
      "/docs/mandatory-public-disclosure/ml6.jpg",
      "/docs/mandatory-public-disclosure/ml7.jpg",
      "/docs/mandatory-public-disclosure/ptalink.jpg",
      "/docs/mandatory-public-disclosure/ml9.jpg",
      "/docs/mandatory-public-disclosure/newmup.jpg",
      "/docs/mandatory-public-disclosure/m3.jpg",
      "/docs/mandatory-public-disclosure/m4-1.jpg",
    ],
  },
  {
    slug: "certificate-of-registration-of-societies",
    title: "Certificate of Registration of Societies",
    category: "legal",
    files: [
      "/docs/certificate-of-registration-of-societies/certificate-of-registration-of-societies.jpg",      
    ],
  },
  {
    slug: "deo-certificate",
    title: "DEO Certificate",
    category: "legal",
    files: [
      "/docs/deo-certificate/deo-certificate1.jpg",      
      "/docs/deo-certificate/deo-certificate2.jpg",      
      "/docs/deo-certificate/deo-certificate3.jpg",      
    ],
  },
  {
    slug: "state-noc",
    title: "State NOC",
    category: "legal",
    files: [
      "/docs/state-noc/NOC.jpg",
      "/docs/state-noc/noc2.jpg",
    ],
  },
  {
    slug: "safe-drinking-water-health-hygiene-certificate",
    title: "Water & Sanitation Certificate",
    category: "legal",
    files: [
      "/docs/safe-drinking-water-health-hygiene-certificate/safedrink1.jpg",
      "/docs/safe-drinking-water-health-hygiene-certificate/safedrink2.jpg",
    ],
  },
  {
    slug: "water-test-report",
    title: "Water Test Report",
    category: "legal",
    files: [
      "/docs/water-test-report/watertest1.jpg",
      "/docs/water-test-report/watertest2.jpg",
    ],
  },
  {
    slug: "academic-calendar-cbse",
    title: "Annual Academic Calendar",
    category: "academic",
    files: [
      "/docs/academic-calendar-cbse/calender2026.pdf",
    ],
  },
  {
    slug: "anti-bullying-committee",
    title: "Anti-Bullying Committee",
    category: "committee",
    files: [
      "/docs/anti-bullying-committee/antibullying.jpg",
    ],
  },
  {
    slug: "buzz-committee",
    title: "Buzz Committee",
    category: "committee",
    files: [
      "/docs/buzz-committee/buzzcomm.jpg",
    ],
  },
  {
    slug: "canteen-management-and-food-safety-committee",
    title: "Canteen & Food Safety Committee",
    category: "committee",
    files: [
      "/docs/canteen-management-and-food-safety-committee/foodcomm.jpg",
    ],
  },
  {
    slug: "disaster-management-and-fire-safety-committee",
    title: "Disaster Management & Fire Safety Committee",
    category: "committee",
    files: [
      "/docs/disaster-management-and-fire-safety-committee/disastercomm.jpg",
    ],
  },
  {
    slug: "disciplinary-committee",
    title: "Disciplinary Committee",
    category: "committee",
    files: [
      "/docs/disciplinary-committee/disciplinary.jpg",
    ],
  },
  {
    slug: "examination-committee",
    title: "Examination Committee",
    category: "committee",
    files: [
      "/docs/examination-committee/examinationcomm.jpg",
    ],
  },
  {
    slug: "grievance-redressal-committee",
    title: "Grievance Redressal Committee",
    category: "committee",
    files: [
      "/docs/grievance-redressal-committee/grivencecomm.jpg",
    ],
  },
  {
    slug: "parents-teachers-association",
    title: "Parents Teachers Association (PTA)",
    category: "committee",
    files: [
      "/docs/parents-teachers-association/ptanew.jpg",
    ],
  },
  {
    slug: "pocso-committee",
    title: "POCSO Committee",
    category: "committee",
    files: [
      "/docs/pocso-committee/poscocomm.jpg",
    ],
  },
  {
    slug: "protection-of-women-from-sexual-harassment-committee",
    title: "POSH Committee",
    category: "committee",
    files: [
      "/docs/protection-of-women-from-sexual-harassment-committee/poshcom2.jpg",
    ],
  },
  {
    slug: "school-academics-committee",
    title: "School Academics Committee",
    category: "committee",
    files: [
      "/docs/school-academics-committee/schoolacademics.jpg",
    ],
  },
  {
    slug: "school-management-committee",
    title: "School Management Committee (SMC)",
    category: "committee",
    files: [
      "/docs/school-management-committee/schoolmancomm.jpg",
    ],
  },
  {
    slug: "sqaaf-committee",
    title: "SQAAF Committee",
    category: "committee",
    files: [
      "/docs/sqaaf-committee/sqaafcmm.jpg",
    ],
  },
  {
    slug: "board-result",
    title: "Board Result",
    category: "academic",
    files: [
      "/docs/board-result/board-result.jpg",   
    ],
  },
];

export function getStatutoryDocument(slug: string) {
  return STATUTORY_DOCUMENTS.find((doc) => doc.slug === slug);
}
