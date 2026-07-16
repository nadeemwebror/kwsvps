"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const leadership = [
  {
    name: "Anirudh Khaitan",
    role: "Chairman",
    image:
      "/assets/ourteam4.jpg",
    bio: "An educationist and entrepreneur committed to building institutions that prepare young people for a rapidly changing world.",
  },
  {
    name: "Mamta Kapoor",
    role: "Executive Director Academic",
    image:
      "/assets/mamta_gallery.jpg",
    bio: "Over twenty years of experience in national and international settings, passionate about curriculum design.",
  },
  {
    name: "Asheesh Kumar Sharma",
    role: "Founding CEO",
    image:
      "/assets/asheesh.jpg",
    bio: "Specialist in branding, launching and establishing schools with 18+ years in senior leadership.",
  },
];

const faculty = [
  {
    name: "Anshu Sharma",
    role: "Vice Principal",
    image:
      "/assets/anshusharma.jpg",
  },
  {
    name: "Priyali Goel",
    role: "Head of School Junior",
    image:
      "/assets/priyali2.jpg",
  },
  {
    name: "Akshat Tewari",
    role: "Director of Curriculum",
    image:
      "/assets/kwsaksh.jpg",
  },
  {
    name: "Peggy Sood",
    role: "Literacy Coach",
    image:
      "/assets/ourteam2.jpg",
  },
  {
    name: "Rashmi Tyagi",
    role: "Academic Coordinator",
    image:
      "/assets/rashmityagi.jpg",
  },
  {
    name: "Aashima Srivastava",
    role: "Academic Coordinator",
    image:
      "/assets/aashima_new.jpg",
  },
];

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
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OurCommunityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/directorup.jpg)",
          }}
          role="img"
          aria-label="Our Community — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Our Community
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Meet the passionate educators and leaders shaping the future at KWS.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-light-gray py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Leadership Section */}
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                School <span className="text-maroon">Leadership</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-12 max-w-3xl"
              >
                Our leadership team brings decades of experience in education,
                management, and institution-building to guide Khaitan World
                School towards its vision of excellence.
              </motion.p>

              {/* Leadership Cards */}
              <div className="grid md:grid-cols-3 gap-8 mb-20">
                {leadership.map((person, i) => (
                  <motion.div
                    key={person.name}
                    {...stagger(i * 0.1)}
                    className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow bg-white"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-charcoal">
                        {person.name}
                      </h3>
                      <p className="text-maroon text-sm font-semibold mt-1 mb-3">
                        {person.role}
                      </p>
                      <p className="text-warm-gray text-sm leading-relaxed">
                        {person.bio}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Faculty Section */}
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                Our <span className="text-maroon">Faculty</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-12 max-w-3xl"
              >
                Dedicated educators who bring expertise, passion, and care to
                every classroom at KWS.
              </motion.p>

              {/* Faculty Grid */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {faculty.map((person, i) => (
                  <motion.div
                    key={person.name}
                    {...stagger(i * 0.08)}
                    className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="relative aspect-square overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 text-center">
                      <h3 className="font-serif text-lg font-bold text-charcoal">
                        {person.name}
                      </h3>
                      <p className="text-maroon text-sm font-medium mt-1">
                        {person.role}
                      </p>
                    </div>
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
