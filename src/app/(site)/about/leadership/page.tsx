"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/*  Each entry is a name + title + photo. Senior leaders carry a full  */
/*  bio (shown in a popup on click). Missing photos fall back to an    */
/*  initials placeholder, so the page never shows a broken image.      */
/* ------------------------------------------------------------------ */

type Person = {
  name: string;
  role?: string;
  image: string;
  bio?: string[];
};

const people: Person[] = [
  {
    name: "Anirudh Khaitan",
    role: "Chairman",
    image: "/images/leadership/anirudh.jpg",
    bio: [
      "Mr. Anirudh Khaitan is an educationist and entrepreneur with a deep commitment to building institutions that prepare young people for a rapidly changing world. As the Chairman of Khaitan Public School and Khaitan World School, he has been actively involved in shaping the vision, culture, and long-term development of the schools.",
      "With a strong belief that education must go beyond academic achievement, Mr. Khaitan focuses on creating learning environments that nurture curiosity, character, and global awareness. Under his leadership, the schools emphasize strong academic foundations, innovative teaching practices, and the holistic development of students through sports, arts, leadership, and experiential learning.",
      "Mr. Khaitan also serves as the President of the Khushi Foundation, a non-profit initiative committed to improving educational opportunities for children in government schools. Through the foundation, he has supported initiatives aimed at enhancing learning environments, strengthening foundational education, and expanding access to quality educational resources for underserved communities.",
      "With over a decade of experience in institutional development and strategic leadership, Mr. Khaitan works closely with educators, administrators, and parents to ensure that the schools continuously evolve with the changing needs of students and the future of education. He is particularly interested in leveraging technology and data-driven approaches to improve personalized learning and educational outcomes.",
      "Through his work in both education and social impact, Mr. Khaitan remains committed to the belief that schools play a transformative role in society by developing confident, responsible, and compassionate young citizens.",
    ],
  },
  {
    name: "Mamta Kapoor",
    role: "Executive Director, Academic",
    image: "/images/leadership/mamta.jpg",
    bio: [
      "Ms. Kapoor is an educator with over twenty years of experience in national and international settings. An alumna of Garhwal University, Ms. Kapoor topped the University in her Post Graduate Degree in Zoology with a specialization in Environmental Sciences. In addition, she holds a Master's in leadership and management from the University of Leicester UK and has spent over 13 years working across all key stages in diverse multicultural schools in London. She has served as a K-12 administrator, strategy manager, department head and professional development workshop facilitator.",
      "She relocated to India in 2010 and joined the founder leadership team of Step-by-Step School, Noida, where she led teaching, learning and professional development for over a decade.",
      "An instructional coach, she is passionate about curriculum design and assessments. Skilled in educational leadership and strategy management, she is excited to build teacher capacity through evidence-based practice and offers school-based consultancy and school improvement programmes.",
      "She brings with her a wealth of experience in innovative teacher-learning methodologies and school management systems. A nature and wellness enthusiast and committed yoga practitioner, meditation and painting are her favourite de-stressing activities.",
    ],
  },
  {
    name: "Asheesh Kumar Sharma",
    role: "Founding CEO, Franchise Division",
    image: "/images/leadership/asheesh.jpg",
    bio: [
      "Mr. Asheesh Kumar Sharma is an MBA (Operations), ISO 9001-2001 (Lead Auditor) and a Green Belt Six Sigma. A specialist in branding, launching and establishing schools in India and abroad, he has worked in Senior Leadership positions for more than 18 years.",
      "He started his journey with Delhi Public School, Indirapuram (Ghaziabad), as a Management Representative – Head of Administration. He then moved on to establish G.D.Goenka Public School, Raj Nagar Extension (Ghaziabad), where he worked as Founder Director of Operations and Finance. He also worked for Dubai Ambassador Schools (UAE) as a Senior Leadership Team (SLT) and helped the school to obtain accreditation from Quality Control of India (QCI, India) as NABET Coordinator. Gaursons India Pvt. Ltd. (GAURS) was his latest venture as the Founder and Chief Executive Officer (CEO) Gaurs Group of Schools, and was instrumental in developing their Education Vertical (chain of schools).",
      "His strength lies in Acquisitions, Architecture Assistance, Branding, Strategic Planning, Marketing, Recruitment, Training, Process Development, Financial Planning, Cost Accounting, Affiliations, Implementation of Policies and Systems, and the entire Organizational and Operational structures.",
    ],
  },
  {
    name: "Anshu Sharma",
    role: "Principal",
    image: "/images/leadership/anshu-sharma.jpg",
  },
  {
    name: "Monika Sharma",
    role: "Associate Director – Technology & Innovation",
    image: "/images/leadership/monika_sharma.jpeg",
    bio: [
      "With a profound experience spanning over 25 years in the education and operations management sectors, Monika Sharma is the Head of Technology at Khaitan Education Centre. Her expertise lies in weaving technology into the educational fabric, markedly enhancing learning experiences at KEC.",
      "Monika is an alumnus of IMT Ghaziabad, holding a Master's in Business Administration, complemented by her advanced studies in Computer Applications and System Designing. With a profound background in Psychology from Delhi University, she has also amassed rich corporate experience with giants like Vodafone, Standard Chartered, and GE.",
      "Her unique mix of technical, business, and psychological expertise empowers her to lead innovative educational technology initiatives at KEC, blending her corporate acumen with a passion for transformative learning.",
    ],
  },
  {
    name: "Kavita Guglani",
    role: "Head of School",
    image: "/images/leadership/kavita-guglani.jpg",
  },
  {
    name: "Pooja Babbar",
    role: "Head of School",
    image: "/images/leadership/pooja-babbar.jpg",
  },
  {
    name: "Suruchi Sharma",
    role: "Coordinator — Foundation",
    image: "/images/leadership/suruchi-sharma.jpg",
  },
  {
    name: "Rashmi Tyagi",
    role: "Coordinator — Prep",
    image: "/images/leadership/rashmi-tyagi.jpg",
  },
  {
    name: "Nidhi Yadav",
    role: "Coordinator — Middle & Senior",
    image: "/images/leadership/nidhi-yadav.jpg",
  },
  {
    name: "Akancha Priyadarshini",
    role: "Coordinator — Performing & Visual Arts",
    image: "/images/leadership/akancha-priyadarshini.jpg",
  },
  {
    name: "Deependra Parihar",
    role: "Sports Coordinator",
    image: "/images/leadership/deependra-parihar.jpg",
  },
  {
    name: "Nidhi Srivastava",
    role: "Admission Manager",
    image: "/images/leadership/nidhi-srivastava.jpg",
  },
  {
    name: "Raman Kochhar",
    role: "Admin Manager",
    image: "/images/leadership/raman-kochhar.jpg",
  },
  {
    name: "Deepika Malhotra",
    role: "Admissions",
    image: "/images/leadership/deepika-malhotra.jpg",
  },
  {
    name: "Srishti Nagar",
    role: "Admissions",
    image: "/images/leadership/srishti-nagar.jpg",
  },
  {
    name: "Himani Sishodia",
    image: "/images/leadership/himani-sishodia.jpg",
  },
  {
    name: "Shalu K",
    image: "/images/leadership/shalu-k.jpg",
  },
  {
    name: "Shriya Chawla",
    image: "/images/leadership/shriya-chawla.jpg",
  },
];

/* Initials shown behind every portrait — visible only if the photo is
   absent (graceful placeholder) or while it loads. */
const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/*  Person card — photo, name, title                                   */
/* ------------------------------------------------------------------ */

function PersonCard({
  person,
  i,
  onSelect,
}: {
  person: Person;
  i: number;
  onSelect?: (person: Person) => void;
}) {
  const clickable = Boolean(person.bio && onSelect);
  return (
    <motion.div
      {...stagger((i % 4) * 0.08)}
      onClick={clickable ? () => onSelect!(person) : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect!(person);
              }
            }
          : undefined
      }
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-label={clickable ? `Read more about ${person.name}` : undefined}
      className={`group rounded-xl overflow-hidden bg-white border border-cream-dark transition-all duration-300 flex flex-col ${
        clickable
          ? "cursor-pointer hover:shadow-xl hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
          : "hover:shadow-xl"
      }`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-maroon to-maroon-dark aspect-[4/5]">
        <span className="absolute inset-0 flex items-center justify-center font-serif text-5xl md:text-6xl text-white/30 select-none">
          {initials(person.name)}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={person.image}
          alt={person.name}
          onError={(e) => {
            e.currentTarget.style.opacity = "0";
          }}
          className="relative w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 text-center">
        <h3 className="font-serif text-lg md:text-xl font-bold text-charcoal">
          {person.name}
        </h3>
        {person.role && (
          <p className="text-maroon text-xs font-semibold uppercase tracking-[0.15em] mt-2">
            {person.role}
          </p>
        )}
        {clickable && (
          <p className="text-warm-gray text-xs mt-3 inline-flex items-center gap-1 group-hover:text-maroon transition-colors">
            Read more
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </p>
        )}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Bio modal                                                          */
/* ------------------------------------------------------------------ */

function PersonModal({
  person,
  onClose,
}: {
  person: Person | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!person) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [person, onClose]);

  return (
    <AnimatePresence>
      {person && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={person.name}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 grid place-items-center w-9 h-9 rounded-full bg-white/90 text-charcoal hover:bg-maroon hover:text-white shadow transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="grid sm:grid-cols-[minmax(0,260px)_1fr]">
              {/* Portrait */}
              <div className="flex items-center sm:items-start justify-center bg-gradient-to-br from-maroon to-maroon-dark sm:rounded-l-2xl p-6 sm:p-8">
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-xl overflow-hidden shrink-0 shadow-lg ring-1 ring-white/20">
                  <span className="absolute inset-0 flex items-center justify-center font-serif text-5xl text-white/40 select-none">
                    {initials(person.name)}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={person.image}
                    alt={person.name}
                    onError={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                    className="relative w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="p-7 md:p-9">
                {person.role && (
                  <p className="text-maroon text-xs font-semibold uppercase tracking-[0.18em]">
                    {person.role}
                  </p>
                )}
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mt-2">
                  {person.name}
                </h2>
                <div className="h-px w-12 bg-gold my-5" />
                <div className="space-y-4">
                  {person.bio?.map((para, idx) => (
                    <p key={idx} className="text-warm-gray text-sm md:text-[15px] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function LeadershipPage() {
  const [selected, setSelected] = useState<Person | null>(null);

  return (
    <>
      {/* Hero — restrained, editorial */}
      <section className="relative w-full h-[68vh] min-h-[460px] flex items-end overflow-hidden bg-maroon">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/leadership/group-picture.jpg)" }}
          role="img"
          aria-label="Our Community — Khaitan World School"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white/80 text-xs md:text-sm font-bold tracking-[0.3em] uppercase"
          >
            Khaitan World School
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white font-serif font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight mt-3"
          >
            Our Community
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" as const }}
            className="h-[3px] w-20 bg-gold origin-left mt-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
            className="text-white/85 text-base md:text-lg max-w-2xl mt-6 leading-relaxed"
          >
            The educators, leaders and mentors who shape everyday life at Khaitan
            World School.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-10"
              >
                Leadership Team
              </motion.h2>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {people.map((person, i) => (
                  <PersonCard
                    key={person.name}
                    person={person}
                    i={i}
                    onSelect={setSelected}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PersonModal person={selected} onClose={() => setSelected(null)} />
    </>
  );
}
