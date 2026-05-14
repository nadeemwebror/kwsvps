"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/constants";
import SidebarNav from "@/components/ui/SidebarNav";

const IMG = "https://khaitanworld.com/wp-content/uploads";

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
  { label: "Foundation School", image: GALLERY_ITEMS[0].image },
  { label: "Preparatory School", image: GALLERY_ITEMS[4].image },
  { label: "Middle School", image: GALLERY_ITEMS[2].image },
  { label: "Senior School", image: GALLERY_ITEMS[5].image },
];

const programSections = [
  {
    id: "visual-arts",
    title: "Visual Arts",
    tagline: "Where Imagination Takes Shape",
    description:
      "Our Visual Arts program nurtures creativity through painting, sculpture, ceramics, and digital art. Students explore diverse mediums and techniques, developing their artistic voice while building critical thinking and problem-solving skills that transcend the canvas.",
    image: `${IMG}/2022/08/creativeup1.jpg`,
    reversed: false,
  },
  {
    id: "performing-arts",
    title: "Performing Arts",
    tagline: "The Stage is Set for Brilliance",
    description:
      "From classical dance to contemporary theatre, our Performing Arts program gives students the confidence to express themselves. With dedicated studios, expert instructors, and regular performances, every child discovers the joy of creative expression.",
    image: `${IMG}/2022/10/inaugurationceremony6.jpg`,
    reversed: true,
  },
  {
    id: "sports",
    title: "Sports & Physical Education",
    tagline: "Building Champions On and Off the Field",
    description:
      "Our comprehensive sports program includes cricket, football, basketball, swimming, athletics, and yoga. Professional coaches, modern facilities, and inter-school competitions ensure every student develops physical fitness, teamwork, and sportsmanship.",
    image: `${IMG}/2023/09/sports_new.jpg`,
    reversed: false,
  },
  {
    id: "digital-literacy",
    title: "Digital Literacy & Innovation",
    tagline: "Preparing Minds for a Digital Future",
    description:
      "Students engage with coding, robotics, AI fundamentals, and digital design from an early age. Our innovation labs and maker spaces encourage experimentation, computational thinking, and the development of future-ready technology skills.",
    image: `${IMG}/2022/08/technolgyup1.jpg`,
    reversed: true,
  },
  {
    id: "special-education",
    title: "Special Education Program",
    tagline: "Every Learner, Every Ability, Every Day",
    description:
      "Our inclusive education program provides individualized support for students with diverse learning needs. Trained special educators, resource rooms, and adaptive curricula ensure that every child has the opportunity to learn, grow, and thrive alongside their peers.",
    image: `${IMG}/2022/08/emotionalup1.jpg`,
    reversed: false,
  },
  {
    id: "smart-classrooms",
    title: "Smart Classrooms",
    tagline: "Where Technology Meets Pedagogy",
    description:
      "Equipped with interactive boards, digital projectors, and high-speed connectivity, our smart classrooms transform traditional teaching into immersive learning experiences. Teachers leverage multimedia content, virtual labs, and collaborative tools to make every lesson engaging.",
    image: `${IMG}/2022/08/acadamicup1.jpg`,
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
      {/* Hero Image — full-width, no text overlay */}
      <div
        className="w-full h-[85vh] bg-cover bg-center"
        style={{
          backgroundImage: `url('${IMG}/2022/05/student-_led-_conference1-1.jpg')`,
        }}
      />

      {/* Title Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h1
            {...fadeUp}
            className="font-serif italic text-4xl md:text-5xl text-maroon mb-6"
          >
            Academics
          </motion.h1>
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-warm-gray text-lg md:text-xl leading-relaxed max-w-3xl"
          >
            At Khaitan World School, our academic philosophy goes beyond
            textbooks. We offer a rigorous CBSE curriculum enriched with
            creative arts, sports, technology, and life skills — nurturing
            well-rounded individuals ready to lead in an ever-changing world.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content Layout */}
      <section className="bg-white py-16">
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
                    className="font-serif italic text-3xl md:text-4xl text-maroon mb-4"
                  >
                    Wings of Learning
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

                <div className="grid sm:grid-cols-2 gap-6">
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
                      className="relative rounded-2xl overflow-hidden group cursor-pointer h-72"
                    >
                      <Image
                        src={card.image}
                        alt={card.label}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="font-serif italic text-white text-lg">
                          {card.label}
                        </h3>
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
                    <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden h-80">
                      <Image
                        src={section.image}
                        alt={section.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Text */}
                    <div className="w-full md:w-1/2">
                      <h2 className="font-serif italic text-3xl md:text-4xl text-maroon mb-3">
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
                        className="inline-block border-2 border-maroon text-maroon rounded-full px-6 py-2 font-medium hover:bg-maroon hover:text-white transition-all duration-300"
                      >
                        View &rarr;
                      </a>
                    </div>
                  </motion.div>
                </div>
              ))}

              {/* CTA */}
              <div className="py-20 bg-gradient-to-r from-maroon to-navy text-white text-center rounded-2xl px-8">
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
                    href="/admissions"
                    className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-4 rounded-full hover:bg-cream transition-all shadow-lg"
                  >
                    Apply Now
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-maroon transition-all"
                  >
                    Schedule Visit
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
