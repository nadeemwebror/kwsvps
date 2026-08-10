"use client";

import { useState, useMemo, Suspense } from "react";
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

  // ── About ──
  {
    title: "Who We Are",
    description:
      "The Khaitan family's legacy — schools across India including KPS Ghaziabad, BDM International, The Khaitan School Noida, and Sunny Prep.",
    keywords:
      "about who we are khaitan world school kps bdm family legacy schools india",
    href: "/about/who-we-are",
    category: "About Us",
  },
  {
    title: "Chairman's Message",
    description:
      "A message from Chairman Anirudh Khaitan on building holistic education and emotionally resilient children.",
    keywords: "chairman message anirudh khaitan leadership commitment education founder",
    href: "/about/chairman-message",
    category: "About Us",
  },
  {
    title: "Directors' Message",
    description:
      "Insights from Asheesh Kumar Sharma and Mamta Kapoor on character building and 21st-century education.",
    keywords:
      "director message asheesh mamta pedagogy character building curriculum future",
    href: "/about/directors-message",
    category: "About Us",
  },
  {
    title: "Our Advisors",
    description:
      "Embellished advisory board including Kapil Dev, Ira Trivedi, and Manit Jain guiding our pursuit of excellence.",
    keywords: "advisors advisory board kapil dev ira trivedi manit jain",
    href: "/about/advisors",
    category: "About Us",
  },
  {
    title: "Our Guiding Principles",
    description:
      "Our purpose, school values and six pillars of commitment — the vision, mission and principles that drive everything we do.",
    keywords:
      "guiding principles vision mission purpose values commitment pillars academic excellence emotional resilience wellness creative citizen leaders",
    href: "/about/guiding-principles",
    category: "About Us",
  },
  {
    title: "Our Leadership",
    description:
      "The chairman, directors, principals and heads of department who lead Khaitan World School.",
    keywords:
      "leadership team chairman director principal heads of department mentors leaders management",
    href: "/about/leadership",
    category: "About Us",
  },
  {
    title: "Our Community",
    description:
      "Mentor empowerment, parents as partners, and the didis and bhaiyas who keep our school running.",
    keywords:
      "community mentor empowerment teachers parents as partners didis bhaiyas unsung heroes staff",
    href: "/about/our-community",
    category: "About Us",
  },
  {
    title: "Mentor Empowerment",
    description:
      "Induction, an integrated teaching framework, collective teacher efficacy, and continuous professional development workshops.",
    keywords:
      "mentor empowerment teacher training induction professional development workshops efficacy educators",
    href: "/about/our-community/mentor-empowerment",
    category: "About Us",
  },
  {
    title: "Parents as Partners",
    description:
      "Parent teacher meetings, workshops and seminars, the Parent School Association, parent walk-ins and Parent Seva.",
    keywords:
      "parents as partners parent engagement psa parent school association walk-ins seva meetings workshops",
    href: "/about/our-community/parents-as-partners",
    category: "About Us",
  },
  {
    title: "Didi's and Bhaiyas",
    description:
      "Our unsung heroes — the support staff whose care and dedication keep every day at school running, celebrated through Umang Utsav.",
    keywords:
      "didis bhaiyas unsung heroes support staff umang utsav inclusive community",
    href: "/about/our-community/didis-and-bhaiyas",
    category: "About Us",
  },
  {
    title: "Our Spaces",
    description:
      "World-class facilities — learning studios, creative arts studio, music studio, dance studio, multi-purpose hall, and more.",
    keywords:
      "spaces facilities infrastructure building classroom studio library hall",
    href: "/about/our-spaces",
    category: "About Us",
  },
  {
    title: "Statutory Compliances",
    description:
      "Mandatory public disclosure as per CBSE requirements — affiliation, NOC, campus details, and documents.",
    keywords:
      "statutory compliances cbse affiliation noc disclosure documents mandatory",
    href: "/about/statutory-compliances",
    category: "About Us",
  },
  {
    title: "FAQs — About",
    description:
      "Frequently asked questions about our school, curriculum, timings, transport, and more.",
    keywords:
      "faq frequently asked questions about school curriculum timings transport",
    href: "/about/faqs",
    category: "About Us",
  },

  // ── Academics ──
  {
    title: "Learning Programmes",
    description:
      "Our academic journey across three stages — Foundation School, Junior School, and Senior School — each designed for age-appropriate growth.",
    keywords:
      "learning programmes wings foundation junior school senior school academic stages curriculum",
    href: "/academics",
    category: "Academics",
  },
  {
    title: "Performing Arts",
    description:
      "Music, dance, drama, and theatre programs nurturing creative expression and stage confidence.",
    keywords:
      "performing arts music dance drama theatre creative expression stage",
    href: "/academics/performing-arts",
    category: "Academics",
  },
  {
    title: "Visual Arts",
    description:
      "Painting, sculpture, pottery, photography, and digital art fostering artistic talent and visual literacy.",
    keywords:
      "visual arts painting sculpture pottery photography digital art artistic talent",
    href: "/academics/visual-arts",
    category: "Academics",
  },
  {
    title: "Technology & Innovation",
    description:
      "Coding, robotics, AI fundamentals, and digital design from an early age in our Innovation Hub and maker spaces.",
    keywords:
      "innovation hub coding robotics ai artificial intelligence maker space technology digital literacy",
    href: "/academics/digital-literacy",
    category: "Academics",
  },
  {
    title: "Sports & Physical Education",
    description:
      "Cricket, football, basketball, swimming, athletics, and yoga with professional coaches and modern facilities.",
    keywords:
      "sports physical education cricket football basketball swimming athletics yoga coaches",
    href: "/academics/sports",
    category: "Academics",
  },
  {
    title: "Well-being",
    description:
      "Inclusive education with individualized support for students with diverse learning needs.",
    keywords:
      "well-being wellbeing special education inclusive learning needs individualized support resource room",
    href: "/academics#special-education",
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
    href: "/admissions/guidelines",
    category: "Admissions",
  },
  {
    title: "Fee Structure",
    description:
      "Transparent fee structure for all grades from pre-primary to senior secondary.",
    keywords:
      "fee structure tuition fees payment schedule financial pre-primary primary senior",
    href: "/admissions/fee-structure",
    category: "Admissions",
  },
  {
    title: "Application Process",
    description:
      "How to apply for admission at Khaitan World School — online application, campus visit, and enrollment.",
    keywords:
      "application process apply online campus visit enrollment form",
    href: "/admissions/procedure",
    category: "Admissions",
  },
  {
    title: "Enquiry Form",
    description:
      "Submit an enquiry for admission at KWS. Our team will get back to you promptly.",
    keywords: "enquiry form apply now admission inquiry contact",
    href: "/admissions/enquiry",
    category: "Admissions",
  },
  {
    title: "Online Registration",
    description:
      "Register online for the academic session — documents required, registration fee, and the registration portal.",
    keywords:
      "online registration register portal registration fee documents session",
    href: "/admissions/online-registration",
    category: "Admissions",
  },
  {
    title: "FAQs",
    description:
      "Frequently asked questions about admissions, academics, facilities, and school life at KWS.",
    keywords:
      "faq frequently asked questions admissions academics facilities school life",
    href: "/about/faqs",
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
    title: "Community Outreach",
    description:
      "NGO collaborations, student-led donation drives, village school engagements and eco initiatives — outreach that builds responsible citizens.",
    keywords:
      "community outreach social impact ngo collaboration donation drive village school eco initiative plantation clean-up volunteering",
    href: "/community-outreach",
    category: "Student Life",
  },
  {
    title: "Well-being & Counselling",
    description:
      "In-school counsellors, emotional wellness initiatives, mindfulness in the daily routine and a parent-teacher support bridge.",
    keywords:
      "wellbeing well-being counselling counsellor mental health mindfulness emotional wellness journaling circle time safe space",
    href: "/wellbeing",
    category: "Student Life",
  },
  {
    title: "Socio-Emotional Ethical Learning",
    description:
      "Social and ethical values, emotional intelligence and empathy taught deliberately, to cultivate responsible and accountable citizens.",
    keywords:
      "socio emotional ethical learning sel values empathy emotional intelligence responsible citizenship sustainability inclusivity",
    href: "/socio-emotional-ethical-learning",
    category: "Student Life",
  },
  {
    title: "Student Leadership",
    description:
      "Kechnovation, the Khaitan MUN Conference, Leadership Camp and #WalkTheTalk — the platforms where students learn to lead.",
    keywords:
      "student leadership kechnovation mun model united nations leadership camp walkthetalk debate student council",
    href: "/student-leadership",
    category: "Student Life",
  },
  {
    title: "Outbound Adventures",
    description:
      "Outdoor expeditions, team-building challenges and field trips that build character, collaboration and resilience.",
    keywords:
      "outbound adventures outdoor expedition trip camp team building rafting zipline field trip excursion",
    href: "/outbound-adventures",
    category: "Student Life",
  },
  {
    title: "House System",
    description:
      "Four houses named for the sun — Bhanu, Bhaskar, Surya and Tejas — and the inter-house sport, culture and leadership that run through the year.",
    keywords:
      "house system houses bhanu bhaskar surya tejas inter-house sports day house captain investiture",
    href: "/house-system",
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
function SearchContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") || "";
  const [query, setQuery] = useState(queryParam);
  const [inputValue, setInputValue] = useState(queryParam);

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
      {/* Hero — the search bar, on the same gray the results sit on. The type
          was white for the old maroon panel, so it all turns dark here. */}
      <section className="bg-light-gray pt-40 pb-10">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" as const }}
            className="text-charcoal font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight mb-8"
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
              className="w-full bg-transparent text-charcoal text-2xl md:text-3xl font-light placeholder-charcoal/35 pb-4 pr-14 outline-none"
              style={{ borderBottom: "2px solid rgba(45,45,45,0.25)" }}
            />
            <button
              type="submit"
              className="absolute right-0 bottom-1 grid place-items-center w-11 h-11 text-charcoal/50 hover:text-maroon transition-colors"
            >
              <Search size={28} />
            </button>
          </form>

          {query && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-charcoal/60 text-sm mt-4"
            >
              {results.length} result{results.length !== 1 ? "s" : ""} for
              &ldquo;{query}&rdquo;
            </motion.p>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="bg-light-gray py-10 min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-6">
          {!query.trim() && (
            <div className="text-center py-12">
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
            <div className="text-center py-12">
              <p className="text-charcoal text-xl font-heading font-bold mb-3">
                No results found
              </p>
              <p className="text-warm-gray text-lg mb-8">
                Try different keywords or browse our pages below.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {["About Us", "Academics", "Admissions", "Campus Tour", "Contact"].map(
                  (page) => (
                    <Link
                      key={page}
                      href={`/${page.toLowerCase().replace(" ", "-")}`}
                      className="border-2 border-maroon text-maroon text-sm font-bold tracking-wider uppercase px-6 py-3 hover:bg-maroon-dark hover:text-white transition-colors"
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
                          className="group block py-5 border-b border-gray-100 hover:bg-[#f2ece2] -mx-4 px-4 rounded-lg transition-colors"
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

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
