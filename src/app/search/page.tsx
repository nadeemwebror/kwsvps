"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";

/* ══════════════════════════════════════════════════════════
   SEARCHABLE CONTENT INDEX
   Each entry = a section of the site that can be found
   ══════════════════════════════════════════════════════════ */
const searchIndex: {
  title: string;
  description: string;
  keywords: string;
  href: string;
  category: string;
}[] = [
  // ── Home ──
  {
    title: "Home",
    description:
      "Khaitan World School — Nurturing Minds, Shaping Futures. Be More. Be Better.",
    keywords:
      "home kws khaitan world school nurturing minds shaping futures be more be better",
    href: "/",
    category: "Home",
  },
  {
    title: "Strengths at a Glance",
    description:
      "25+ years of excellence, 15:1 student-teacher ratio, 3000+ happy students, 14+ sports & activities, 20+ clubs & societies.",
    keywords:
      "stats strengths glance years excellence student teacher ratio happy students sports clubs societies",
    href: "/#content",
    category: "Home",
  },

  // ── About ──
  {
    title: "Who We Are",
    description:
      "Khaitan World School is a leading CBSE school in Ghaziabad offering holistic education from pre-primary to senior secondary.",
    keywords:
      "about who we are khaitan world school cbse ghaziabad holistic education history",
    href: "/about#who-we-are",
    category: "About",
  },
  {
    title: "Vision & Mission",
    description:
      "Our vision is to nurture global citizens who are compassionate, innovative, and committed to excellence.",
    keywords:
      "vision mission values global citizens compassionate innovative excellence",
    href: "/about#vision-mission",
    category: "About",
  },
  {
    title: "Chairman's Message",
    description:
      "A message from our Chairman on the school's commitment to providing world-class education.",
    keywords: "chairman message leadership commitment education",
    href: "/about#chairman",
    category: "About",
  },
  {
    title: "Director's Message",
    description:
      "Insights from the Director on our pedagogical approach and the future of learning at KWS.",
    keywords:
      "director message principal pedagogy approach future learning",
    href: "/about#director",
    category: "About",
  },
  {
    title: "Core Values",
    description:
      "Excellence, compassion, integrity, innovation, respect, and service — the pillars of our school community.",
    keywords:
      "core values excellence compassion integrity innovation respect service sewa",
    href: "/about#core-values",
    category: "About",
  },

  // ── Academics ──
  {
    title: "Wings of Learning",
    description:
      "Our academic journey across four stages — Early Years, Primary, Middle School, and Senior School — each designed for age-appropriate growth.",
    keywords:
      "wings learning early years primary middle school senior school academic stages curriculum",
    href: "/academics#wings-of-learning",
    category: "Academics",
  },
  {
    title: "Performing Arts",
    description:
      "Music, dance, drama, and theatre programs nurturing creative expression and stage confidence.",
    keywords:
      "performing arts music dance drama theatre creative expression stage",
    href: "/academics#performing-arts",
    category: "Academics",
  },
  {
    title: "Visual Arts",
    description:
      "Painting, sculpture, pottery, photography, and digital art fostering artistic talent and visual literacy.",
    keywords:
      "visual arts painting sculpture pottery photography digital art artistic talent",
    href: "/academics#visual-arts",
    category: "Academics",
  },
  {
    title: "Digital Literacy & Innovation",
    description:
      "Coding, robotics, AI fundamentals, and digital design from an early age in our innovation labs and maker spaces.",
    keywords:
      "digital literacy innovation coding robotics ai artificial intelligence maker space technology",
    href: "/academics#digital-literacy",
    category: "Academics",
  },
  {
    title: "Sports & Physical Education",
    description:
      "Cricket, football, basketball, swimming, athletics, and yoga with professional coaches and modern facilities.",
    keywords:
      "sports physical education cricket football basketball swimming athletics yoga coaches",
    href: "/academics#sports",
    category: "Academics",
  },
  {
    title: "Special Education Program",
    description:
      "Inclusive education with individualized support for students with diverse learning needs.",
    keywords:
      "special education inclusive learning needs individualized support resource room",
    href: "/academics#special-education",
    category: "Academics",
  },
  {
    title: "Smart Classrooms",
    description:
      "Interactive boards, digital projectors, and high-speed connectivity transforming traditional teaching into immersive learning.",
    keywords:
      "smart classrooms interactive boards digital projectors technology immersive learning",
    href: "/academics#smart-classrooms",
    category: "Academics",
  },

  // ── Admissions ──
  {
    title: "Admissions Overview",
    description:
      "Join the KWS family. Learn about our admission process, eligibility, and how to apply.",
    keywords:
      "admissions overview join apply enrollment registration",
    href: "/admissions",
    category: "Admissions",
  },
  {
    title: "Admission Guidelines",
    description:
      "Step-by-step guide to the KWS admission process including documents required and eligibility criteria.",
    keywords:
      "admission guidelines process documents eligibility criteria requirements steps",
    href: "/admissions#guidelines",
    category: "Admissions",
  },
  {
    title: "Fee Structure",
    description:
      "Transparent fee structure for all grades from pre-primary to senior secondary.",
    keywords:
      "fee structure tuition fees payment schedule financial pre-primary primary senior",
    href: "/admissions#fees",
    category: "Admissions",
  },
  {
    title: "Application Process",
    description:
      "How to apply for admission at Khaitan World School — online application, campus visit, and enrollment.",
    keywords:
      "application process apply online campus visit enrollment form",
    href: "/admissions#process",
    category: "Admissions",
  },
  {
    title: "Enquiry Form",
    description:
      "Submit an enquiry for admission at KWS. Our team will get back to you promptly.",
    keywords: "enquiry form register now admission inquiry contact",
    href: "/admissions#enquiry",
    category: "Admissions",
  },
  {
    title: "FAQs",
    description:
      "Frequently asked questions about admissions, academics, facilities, and school life at KWS.",
    keywords:
      "faq frequently asked questions admissions academics facilities school life",
    href: "/admissions#faqs",
    category: "Admissions",
  },

  // ── Campus Tour ──
  {
    title: "Campus Tour",
    description:
      "Schedule a visit to experience our world-class campus. Virtual tour available for remote visitors.",
    keywords:
      "campus tour visit schedule virtual walkthrough facilities infrastructure",
    href: "/campus-tour",
    category: "Campus",
  },
  {
    title: "Our Facilities",
    description:
      "Smart classrooms, science labs, sports complex, performing arts centre, library, and early years wing.",
    keywords:
      "facilities smart classrooms science labs sports complex performing arts library early years",
    href: "/campus-tour#facilities",
    category: "Campus",
  },

  // ── Gallery ──
  {
    title: "Gallery",
    description:
      "Photos and moments from campus life, events, celebrations, sports, and academic activities.",
    keywords:
      "gallery photos images campus life events celebrations sports academic activities moments",
    href: "/gallery",
    category: "Gallery",
  },

  // ── Contact ──
  {
    title: "Contact Us",
    description:
      "Get in touch with Khaitan World School. Visit us, call, or send a message.",
    keywords:
      "contact us address phone email visit call message ghaziabad meerut road",
    href: "/contact",
    category: "Contact",
  },
  {
    title: "Location & Directions",
    description:
      "NH 58, Meerut Road, Ghaziabad — find us on the map with directions.",
    keywords:
      "location directions map nh 58 meerut road ghaziabad address",
    href: "/contact#find-us",
    category: "Contact",
  },

  // ── Student Life ──
  {
    title: "Clubs & Societies",
    description:
      "20+ clubs including debate, MUN, robotics, entrepreneurship, coding, photography, and more.",
    keywords:
      "clubs societies debate mun model united nations robotics entrepreneurship coding photography",
    href: "/#content",
    category: "Student Life",
  },
  {
    title: "Student Support & Counselling",
    description:
      "Dedicated student support services including academic counselling, career guidance, and emotional wellbeing programs.",
    keywords:
      "student support counselling career guidance emotional wellbeing mental health",
    href: "/academics#special-education",
    category: "Student Life",
  },
  {
    title: "SEWA — Service Program",
    description:
      "Our community service program instilling values of empathy, responsibility, and social awareness.",
    keywords:
      "sewa service community program empathy responsibility social awareness volunteering",
    href: "/about#core-values",
    category: "Student Life",
  },

  // ── Safety ──
  {
    title: "Safety & Security",
    description:
      "CCTV surveillance, secure campus, trained security personnel, emergency protocols, and safe transport.",
    keywords:
      "safety security cctv surveillance campus transport emergency protocols child protection",
    href: "/#content",
    category: "Safety",
  },
];

/* ══════════════════════════════════════════════════════════
   SEARCH PAGE COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);

  useEffect(() => {
    const q = searchParams.get("q") || "";
    setQuery(q);
    setInputValue(q);
  }, [searchParams]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const terms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length > 1);
    if (terms.length === 0) return [];

    return searchIndex
      .map((item) => {
        const haystack =
          `${item.title} ${item.description} ${item.keywords} ${item.category}`.toLowerCase();
        let score = 0;
        for (const term of terms) {
          if (item.title.toLowerCase().includes(term)) score += 10;
          if (item.category.toLowerCase().includes(term)) score += 5;
          if (item.keywords.includes(term)) score += 3;
          if (item.description.toLowerCase().includes(term)) score += 2;
          if (!haystack.includes(term)) score -= 20;
        }
        return { ...item, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(inputValue.trim());
    window.history.replaceState(
      null,
      "",
      `/search?q=${encodeURIComponent(inputValue.trim())}`
    );
  };

  /* Group results by category */
  const grouped = useMemo(() => {
    const map: Record<string, typeof results> = {};
    for (const r of results) {
      if (!map[r.category]) map[r.category] = [];
      map[r.category].push(r);
    }
    return map;
  }, [results]);

  return (
    <>
      {/* Hero — dark navy search bar */}
      <section className="bg-navy pt-40 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" as const }}
            className="text-white font-heading text-4xl md:text-5xl font-bold tracking-tight mb-8"
          >
            Search
          </motion.h1>

          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What are you looking for?"
              autoFocus
              className="w-full bg-transparent text-white text-2xl md:text-3xl font-light placeholder-white/30 pb-4 pr-14 outline-none"
              style={{ borderBottom: "2px solid rgba(255,255,255,0.4)" }}
            />
            <button
              type="submit"
              className="absolute right-0 bottom-4 text-white/60 hover:text-white transition-colors"
            >
              <Search size={28} />
            </button>
          </form>

          {query && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white/50 text-sm mt-4"
            >
              {results.length} result{results.length !== 1 ? "s" : ""} for
              &ldquo;{query}&rdquo;
            </motion.p>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="bg-white py-16 min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-6">
          {!query.trim() && (
            <div className="text-center py-20">
              <Search
                size={48}
                className="text-warm-gray/30 mx-auto mb-4"
              />
              <p className="text-warm-gray text-lg">
                Enter a keyword to search across the entire site.
              </p>
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <div className="text-center py-20">
              <p className="text-charcoal text-xl font-heading font-bold mb-3">
                No results found
              </p>
              <p className="text-warm-gray text-lg mb-8">
                Try different keywords or browse our pages below.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {["About", "Academics", "Admissions", "Campus Tour", "Contact"].map(
                  (page) => (
                    <Link
                      key={page}
                      href={`/${page.toLowerCase().replace(" ", "-")}`}
                      className="border-2 border-navy text-navy text-sm font-bold tracking-wider uppercase px-6 py-3 hover:bg-navy hover:text-white transition-colors"
                    >
                      {page}
                    </Link>
                  )
                )}
              </div>
            </div>
          )}

          {query.trim() && results.length > 0 && (
            <div className="space-y-12">
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <h2 className="font-heading text-sm font-bold tracking-[0.15em] uppercase text-maroon mb-6">
                    {category}
                  </h2>
                  <div className="space-y-1">
                    {items.map((item) => (
                      <motion.div
                        key={item.href + item.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeOut" as const,
                        }}
                      >
                        <Link
                          href={item.href}
                          className="group block py-5 border-b border-gray-100 hover:bg-cream/50 -mx-4 px-4 rounded-lg transition-colors"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="font-heading text-xl font-bold text-charcoal group-hover:text-maroon transition-colors mb-1">
                                {item.title}
                              </h3>
                              <p className="text-warm-gray text-[15px] leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                            <ArrowRight
                              size={18}
                              className="text-warm-gray/30 group-hover:text-maroon shrink-0 mt-1 transition-all group-hover:translate-x-1"
                            />
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
