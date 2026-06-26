"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GALLERY_ITEMS, REGISTRATION_URL } from "@/lib/constants";
import SidebarNav from "@/components/ui/SidebarNav";

const sectionNavItems = [
  { label: "Wings of Learning", href: "#wings-of-learning" },
  { label: "Visual Arts", href: "#visual-arts" },
  { label: "Performing Arts", href: "#performing-arts" },
  { label: "Sports", href: "#sports" },
  { label: "Digital Literacy", href: "#digital-literacy" },
  { label: "Special Education", href: "#special-education" },
  { label: "Smart Classrooms", href: "#smart-classrooms" },
];

const wingsCards = [
  {
    label: "Foundation School",
    image: GALLERY_ITEMS[0].image,
    description: "Ages 3–5 | Nursery to UKG — A warm, playful environment where young learners build foundational skills through exploration, creativity, and guided discovery.",
  },
  {
    label: "Preparatory School",
    image: GALLERY_ITEMS[4].image,
    description: "Classes I–V — Building strong academic roots through an engaging, hands-on curriculum that nurtures curiosity and a love for learning.",
  },
  {
    label: "Middle School",
    image: GALLERY_ITEMS[2].image,
    description: "Classes VI–VIII — Encouraging independent thinking, collaborative learning, and the development of critical skills for the future.",
  },
  {
    label: "Senior School",
    image: GALLERY_ITEMS[5].image,
    description: "Classes IX–XII — Rigorous academics, career guidance, and holistic development preparing students for board exams and beyond.",
  },
];

const programSections = [
  {
    id: "visual-arts",
    title: "Visual Arts",
    tagline: "Where Imagination Takes Shape",
    description:
      "Our Visual Arts program nurtures creativity through painting, sculpture, ceramics, and digital art. Students explore diverse mediums and techniques, developing their artistic voice while building critical thinking and problem-solving skills that transcend the canvas.",
    image: `/assets/creativeup1.jpg`,
    reversed: false,
  },
  {
    id: "performing-arts",
    title: "Performing Arts",
    tagline: "The Stage is Set for Brilliance",
    description:
      "From classical dance to contemporary theatre, our Performing Arts program gives students the confidence to express themselves. With dedicated studios, expert instructors, and regular performances, every child discovers the joy of creative expression.",
    image: `/assets/inaugurationceremony6.jpg`,
    reversed: true,
  },
  {
    id: "sports",
    title: "Sports & Physical Education",
    tagline: "Building Champions On and Off the Field",
    description:
      "Our comprehensive sports program includes cricket, football, basketball, swimming, athletics, and yoga. Professional coaches, modern facilities, and inter-school competitions ensure every student develops physical fitness, teamwork, and sportsmanship.",
    image: `/assets/sports_new.jpg`,
    reversed: false,
  },
  {
    id: "digital-literacy",
    title: "Digital Literacy & Innovation",
    tagline: "Preparing Minds for a Digital Future",
    description:
      "Students engage with coding, robotics, AI fundamentals, and digital design from an early age. Our innovation labs and maker spaces encourage experimentation, computational thinking, and the development of future-ready technology skills.",
    image: `/assets/technolgyup1.jpg`,
    reversed: true,
  },
  {
    id: "special-education",
    title: "Special Education Program",
    tagline: "Every Learner, Every Ability, Every Day",
    description:
      "Our inclusive education program provides individualized support for students with diverse learning needs. Trained special educators, resource rooms, and adaptive curricula ensure that every child has the opportunity to learn, grow, and thrive alongside their peers.",
    image: `/assets/emotionalup1.jpg`,
    reversed: false,
  },
  {
    id: "smart-classrooms",
    title: "Smart Classrooms",
    tagline: "Where Technology Meets Pedagogy",
    description:
      "Equipped with interactive boards, digital projectors, and high-speed connectivity, our smart classrooms transform traditional teaching into immersive learning experiences. Teachers leverage multimedia content, virtual labs, and collaborative tools to make every lesson engaging.",
    image: `/assets/acadamicup1.jpg`,
    reversed: true,
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AcademicsPage() {
  return (
    <>
      {/* Hero with Title Overlay */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/assets/student-_led-_conference1-1.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            ACADEMICS
          </motion.h1>
        </div>
      </section>

      {/* Sidebar + Content Layout */}
      <section className="bg-light-gray py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <SidebarNav
                title="Learning"
                links={sectionNavItems}
                ctaLabel="Schedule a Visit"
                ctaHref="/contact"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Wings of Learning */}
              <div id="wings-of-learning" className="pb-20">
                <div className="text-center">
                  <motion.h2
                    {...fadeUp}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    Wings of <span className="text-maroon">Learning</span>
                  </motion.h2>
                  <motion.p
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-12"
                  >
                    Our academic journey is thoughtfully structured across four stages,
                    each designed to nurture age-appropriate skills, curiosity, and
                    confidence in every learner.
                  </motion.p>
                </div>

                <div className="space-y-10">
                  {wingsCards.map((card, i) => (
                    <motion.div
                      key={card.label}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.1,
                        duration: 0.5,
                        ease: "easeOut" as const,
                      }}
                      className={`flex flex-col ${
                        i % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"
                      } gap-8 items-center`}
                    >
                      {/* Image */}
                      <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden h-64 img-hover-pop group">
                        <Image
                          src={card.image}
                          alt={card.label}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                          <h3 className="font-heading text-white text-lg font-semibold drop-shadow-lg">
                            {card.label}
                          </h3>
                        </div>
                      </div>
                      {/* Text */}
                      <div className="w-full md:w-1/2">
                        <h3 className="font-heading text-2xl font-bold text-charcoal mb-3">
                          {card.label.split(" ").slice(0, -1).join(" ")}{" "}
                          <span className="text-maroon">{card.label.split(" ").at(-1)}</span>
                        </h3>
                        <p className="text-warm-gray leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Program Sections — alternating layout */}
              {programSections.map((section, i) => (
                <div
                  key={section.id}
                  id={section.id}
                  className={`pb-20 ${i % 2 !== 0 ? "bg-cream rounded-2xl p-8 mb-8" : ""}`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" as const }}
                    className={`flex flex-col ${
                      section.reversed ? "md:flex-row-reverse" : "md:flex-row"
                    } gap-10 items-center`}
                  >
                    {/* Image */}
                    <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden h-80 img-hover-pop group shadow-lg">
                      <Image
                        src={section.image}
                        alt={section.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Text */}
                    <div className="w-full md:w-1/2">
                      <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-3">
                        {section.title}
                      </h2>
                      <p className="font-bold text-charcoal text-lg mb-4">
                        {section.tagline}
                      </p>
                      <p className="text-warm-gray leading-relaxed mb-6">
                        {section.description}
                      </p>
                      <a
                        href={`#${section.id}`}
                        className="inline-block border-2 border-maroon text-maroon rounded-full px-6 py-2 font-medium hover:bg-maroon-dark hover:text-white transition-all duration-300"
                      >
                        View &rarr;
                      </a>
                    </div>
                  </motion.div>
                </div>
              ))}

              {/* CTA */}
              <div className="py-20 bg-gradient-to-r from-maroon to-maroon-dark text-white text-center rounded-2xl px-8">
                <motion.h2
                  {...fadeUp}
                  className="font-serif text-3xl md:text-4xl font-bold mb-4"
                >
                  Ready to Give Your Child the Best Education?
                </motion.h2>
                <motion.p
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                  className="text-white/80 mb-8 text-lg"
                >
                  Schedule a campus visit and see our facilities firsthand.
                </motion.p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-4 rounded-full hover:bg-cream transition-all shadow-lg"
                  >
                    Register Now
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-maroon transition-all shadow-lg"
                  >
                    Schedule a Visit
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
