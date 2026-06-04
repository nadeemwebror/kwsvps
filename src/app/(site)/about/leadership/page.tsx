"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/*  Photos live in /public/assets/community — see README there for     */
/*  the expected filenames. Missing files fall back to an initials     */
/*  placeholder, so the page never shows a broken image.               */
/* ------------------------------------------------------------------ */

type Person = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

const leadership: Person[] = [
  {
    name: "Anirudh Khaitan",
    role: "Chairman",
    image: "/assets/community/anirudh-khaitan.jpg",
    bio: "An educationist and entrepreneur with a deep commitment to building institutions that prepare young people for a rapidly changing world. He leads Khaitan Public School and Khaitan World School with an education rooted in curiosity and character, and serves as President of the Khushi Foundation.",
  },
  {
    name: "Mamta Kapoor",
    role: "Executive Director, Academic",
    image: "/assets/community/mamta-kapoor.jpg",
    bio: "An educator with over twenty years of experience across national and international settings. A Garhwal University alumna with a Master's in leadership from the University of Leicester, UK, she spent 13+ years in multicultural London schools before joining the Step-by-Step School leadership team.",
  },
  {
    name: "Asheesh Kumar Sharma",
    role: "Founding CEO, Franchise Division",
    image: "/assets/community/asheesh-kumar-sharma.jpg",
    bio: "A specialist in branding, launching and establishing schools in India and abroad, with more than 18 years in senior leadership. An MBA (Operations), ISO 9001 Lead Auditor and Six Sigma Green Belt, he has led institutions including DPS Indirapuram, G.D. Goenka and Dubai Ambassador Schools.",
  },
];

type Team = {
  eyebrow: string;
  title: string;
  intro: string;
  people: Person[];
};

const teams: Team[] = [
  {
    eyebrow: "Administration",
    title: "Administrative Leadership",
    intro:
      "The team that shapes curriculum, standards and the day-to-day academic life of the school.",
    people: [
      {
        name: "Anshu Sharma",
        role: "Vice Principal",
        image: "/assets/community/anshu-sharma.jpg",
        bio: "An experienced educator passionate about pedagogical innovation, with 22+ years at Mother's International School and Step-by-Step School. M.Sc. (MS University, Vadodara), GATE qualified, and a recipient of the KC Mahindra Honour Award.",
      },
      {
        name: "Priyali Goel",
        role: "Head of School, Junior",
        image: "/assets/community/priyali-goel.jpg",
        bio: "A passionate educator and teacher trainer specialising in academic and life-skills intervention, with 18+ years at The British School, Step-by-Step and Prometheus School. M.Ed. (Special Education) and M.Sc. (Psychology), focused on student wellbeing.",
      },
      {
        name: "Akshat Tewari",
        role: "Director of Curriculum & Assessments",
        image: "/assets/community/akshat-tewari.jpg",
        bio: "A seasoned, data-driven educator with over ten years of leadership across education and IT. A B.Tech. engineer turned educator, he has worked with the Sitare Foundation, Teach For India and Step by Step School.",
      },
    ],
  },
  {
    eyebrow: "Academics",
    title: "Academic Coordinators",
    intro:
      "Coordinators who anchor a child-centred curriculum and a lifelong love of learning.",
    people: [
      {
        name: "Rashmi Tyagi",
        role: "Academic Coordinator",
        image: "/assets/community/rashmi-tyagi.jpg",
        bio: "An educator by passion who believes in a lifelong love for learning. CTET qualified, MBA (Finance) and CEFR C1 Advanced certified, with around six years at Dewan Public School and DPS Ghaziabad.",
      },
      {
        name: "Aashima Srivastava",
        role: "Academic Coordinator",
        image: "/assets/community/aashima-srivastava.jpg",
        bio: "A facilitator with a vision to create inspiring, resilient and creative learning spaces. B.A. (Human Development) and B.Ed., a Cambridge and PYP IB facilitator and a FICCI ARISE panelist.",
      },
    ],
  },
  {
    eyebrow: "Support",
    title: "Academic Support & Coaching",
    intro:
      "Specialists who strengthen literacy, thinking and individual learning journeys.",
    people: [
      {
        name: "Peggy Sood",
        role: "Literacy Coach",
        image: "/assets/community/peggy-sood.jpg",
        bio: "A literacy specialist focused on the interplay of speaking, listening, reading and writing, underpinned by critical, independent thinking. Formerly Vice Principal at the American Embassy School, with degrees from SUNY, American University and the University of Maryland.",
      },
      {
        name: "Amisha Nautiyal",
        role: "Academic Faculty",
        image: "/assets/community/amisha-nautiyal.jpg",
        bio: "Believes education is a two-way street in which we both give and receive knowledge. A Biotechnology graduate from Christ University with a Master's from Amity University, she also volunteers with the Wishes and Blessings NGO.",
      },
    ],
  },
  {
    eyebrow: "Faculty",
    title: "Subject Faculty",
    intro:
      "Educators and artists who bring depth, craft and joy to every discipline.",
    people: [
      {
        name: "Jyoti Jha Mathur",
        role: "Academic Faculty",
        image: "/assets/community/jyoti-jha-mathur.jpg",
        bio: "An efficient facilitator who believes honesty, empathy and learning by doing bring out the best in a learner. M.A. (Delhi University), B.Ed., CTET and UPTET qualified, with around eleven years of teaching experience.",
      },
      {
        name: "Roger Williams",
        role: "Music Faculty",
        image: "/assets/community/roger-williams.jpg",
        bio: "A session musician and certified music producer who has performed with leading artists and international bands. He teaches drums, guitars, keyboard and ukulele, bringing the stage into the classroom.",
      },
      {
        name: "Sakshi Singhal",
        role: "Academic Faculty",
        image: "/assets/community/sakshi-singhal.jpg",
        bio: "An efficient facilitator who believes honesty and empathy are essential to bring out the best in a learner. M.Com (IGNOU) and B.Ed., with around five years at Khaitan Public School and DPS Ghaziabad.",
      },
      {
        name: "Shubhangi Tyagi",
        role: "Visual Arts Faculty",
        image: "/assets/community/shubhangi-tyagi.jpg",
        bio: "An artist and educator with eight years' experience who believes art is essential to every child's development. M.A. (Fine Arts, Delhi University) and a National Scholarship recipient from the Ministry of Culture.",
      },
      {
        name: "Akancha Priyadarshini",
        role: "Dance Faculty",
        image: "/assets/community/akancha-priyadarshini.jpg",
        bio: "Trained in Mayurbhanj Chhau and Contemporary dance for 15 years, she has performed at Rashtrapati Bhavan and received the WASME award. She believes children create magic with their positivity and imagination.",
      },
    ],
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
/*  Person card — shared by leadership & faculty sections              */
/* ------------------------------------------------------------------ */

function PersonCard({
  person,
  i,
  portrait = false,
}: {
  person: Person;
  i: number;
  portrait?: boolean;
}) {
  return (
    <motion.div
      {...stagger(i * 0.08)}
      className="group rounded-xl overflow-hidden bg-white border border-cream-dark hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-maroon to-maroon-dark ${
          portrait ? "aspect-[4/5]" : "aspect-square"
        }`}
      >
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
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-maroon text-xs font-semibold uppercase tracking-[0.15em]">
          {person.role}
        </p>
        <h3 className="font-serif text-lg md:text-xl font-bold text-charcoal mt-2">
          {person.name}
        </h3>
        <div className="h-px w-10 bg-gold my-4" />
        <p className="text-warm-gray text-sm leading-relaxed">{person.bio}</p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function LeadershipPage() {
  return (
    <>
      {/* Hero — restrained, editorial */}
      <section className="relative w-full h-[68vh] min-h-[460px] flex items-end overflow-hidden bg-maroon">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/community/community-hero.jpg)" }}
          role="img"
          aria-label="Our Community — Khaitan World School"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark via-maroon-dark/75 to-maroon/30" />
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
              {/* Leadership Team */}
              <motion.p
                {...fadeUp}
                className="text-maroon text-xs font-bold tracking-[0.25em] uppercase mb-3"
              >
                Senior Leadership
              </motion.p>
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight"
              >
                Leadership Team
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mt-4 mb-10 max-w-3xl"
              >
                Our leadership brings decades of experience in education,
                management and institution-building to guide Khaitan World School
                towards its vision of excellence.
              </motion.p>

              <div className="grid md:grid-cols-3 gap-8">
                {leadership.map((person, i) => (
                  <PersonCard key={person.name} person={person} i={i} portrait />
                ))}
              </div>

              {/* Grouped faculty sections */}
              {teams.map((team) => (
                <div key={team.title} className="mt-20">
                  <motion.p
                    {...fadeUp}
                    className="text-maroon text-xs font-bold tracking-[0.25em] uppercase mb-3"
                  >
                    {team.eyebrow}
                  </motion.p>
                  <motion.h2
                    {...fadeUp}
                    className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight"
                  >
                    {team.title}
                  </motion.h2>
                  <motion.p
                    {...fadeUp}
                    className="text-warm-gray leading-relaxed mt-4 mb-10 max-w-3xl"
                  >
                    {team.intro}
                  </motion.p>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {team.people.map((person, i) => (
                      <PersonCard key={person.name} person={person} i={i} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
