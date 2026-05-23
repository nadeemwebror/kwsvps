"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Heart, Users, Award, Eye, Target } from "lucide-react";
import { CAMPUS_IMAGE, PRINCIPAL_IMAGE } from "@/lib/constants";
import SidebarNav from "@/components/ui/SidebarNav";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* -------------------------------------------------------
----------- */

const sectionLinks = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "Vision & Mission", href: "#vision-mission" },
  { label: "Chairman's Message", href: "#chairman" },
  { label: "Director's Message", href: "#director" },
  { label: "Core Values", href: "#core-values" },
];

const values = [
  {
    icon: BookOpen,
    title: "Excellence",
    desc: "Pursuing the highest standards in academics and character development.",
  },
  {
    icon: Heart,
    title: "Compassion",
    desc: "Fostering empathy, kindness and care for every member of our community.",
  },
  {
    icon: Users,
    title: "Integrity",
    desc: "Building a foundation of honesty, respect and ethical responsibility.",
  },
  {
    icon: Award,
    title: "Innovation",
    desc: "Embracing new ideas and creative approaches to learning and growth.",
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

export default function AboutPage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  1. HERO WITH TITLE OVERLAY                                  */}
      {/* ============================================================ */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${CAMPUS_IMAGE})` }}
          role="img"
          aria-label="Khaitan World School Campus"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            ABOUT US
          </motion.h1>
        </div>
      </section>

      {/* Sidebar + Content Layout */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <SidebarNav
                title="About Us"
                links={sectionLinks}
                ctaLabel="Contact Us"
                ctaHref="/contact"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* WHO WE ARE */}
              <div id="who-we-are" className="pb-20">
                <div className="grid md:grid-cols-2 gap-14 items-center">
                  <motion.div {...fadeUp} className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={CAMPUS_IMAGE}
                      alt="Khaitan World School Campus"
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  <motion.div {...fadeUp}>
                    <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6">
                      Who We <span className="text-maroon">Are</span>
                    </h2>
                    <div className="space-y-4 text-warm-gray leading-relaxed">
                      <p>
                        Founded over 25 years ago, Khaitan World School has grown from
                        a vision of holistic education into one of Ghaziabad&apos;s most
                        respected CBSE institutions. Located on NH-58, our campus
                        provides a vibrant, safe, and stimulating environment where
                        children discover their unique potential.
                      </p>
                      <p>
                        With state-of-the-art facilities, a dedicated faculty of over
                        200 educators, and a curriculum that blends academic rigor with
                        creative exploration, we prepare our students not just for
                        exams, but for life. Every initiative at KWS is rooted in the
                        belief that education should nurture the whole child — mind,
                        body, and spirit.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* VISION & MISSION */}
              <div id="vision-mission" className="pb-20 bg-cream rounded-2xl p-8">
                <motion.h2
                  {...fadeUp}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-14"
                >
                  Vision &amp; <span className="text-maroon">Mission</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Vision Card */}
                  <motion.div
                    {...stagger(0)}
                    className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 bg-maroon/10 rounded-xl flex items-center justify-center mb-6">
                      <Eye size={26} className="text-maroon" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">
                      Our Vision
                    </h3>
                    <p className="text-warm-gray leading-relaxed">
                      To be a globally recognized institution that develops
                      compassionate, innovative, and socially responsible leaders who
                      contribute meaningfully to the world.
                    </p>
                  </motion.div>

                  {/* Mission Card */}
                  <motion.div
                    {...stagger(0.15)}
                    className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-6">
                      <Target size={26} className="text-gold" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">
                      Our Mission
                    </h3>
                    <p className="text-warm-gray leading-relaxed">
                      To provide a nurturing and dynamic learning environment that
                      empowers every child to achieve academic excellence, develop
                      strong values, and realize their full potential through holistic
                      education.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* CHAIRMAN'S MESSAGE */}
              <div id="chairman" className="py-20">
                <div className="grid md:grid-cols-5 gap-14 items-center">
                  <motion.div {...fadeUp} className="md:col-span-2">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg relative">
                      <Image
                        src="https://khaitanworld.com/wp-content/uploads/2022/10/inaugurationceremony6.jpg"
                        alt="Chairman — Khaitan World School"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </motion.div>

                  <motion.div {...fadeUp} className="md:col-span-3">
                    <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6">
                      Chairman&apos;s <span className="text-maroon">Message</span>
                    </h2>
                    <blockquote className="text-lg text-charcoal leading-relaxed italic border-l-4 border-maroon pl-6 mb-6">
                      &ldquo;Education is not just about imparting knowledge; it is
                      about shaping character, igniting curiosity, and building a
                      foundation for lifelong learning. At Khaitan World School, we are
                      committed to nurturing young minds who will lead with integrity
                      and compassion.&rdquo;
                    </blockquote>
                    <p className="text-warm-gray leading-relaxed">
                      Under visionary leadership, KWS has grown into a premier
                      institution that balances tradition with innovation. Our
                      chairman&apos;s dedication to educational excellence has been the
                      driving force behind every initiative and achievement at the
                      school.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* DIRECTOR'S MESSAGE */}
              <div id="director" className="pb-20 bg-cream rounded-2xl p-8">
                <div className="grid md:grid-cols-5 gap-14 items-center">
                  <motion.div {...fadeUp} className="md:col-span-3 order-2 md:order-1">
                    <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6">
                      Director&apos;s <span className="text-maroon">Message</span>
                    </h2>
                    <blockquote className="text-lg text-charcoal leading-relaxed italic border-l-4 border-gold pl-6 mb-6">
                      &ldquo;Every child who walks through our gates carries within
                      them a universe of potential. Our role as educators is to provide
                      the environment, the tools, and the inspiration for them to
                      discover and express their unique brilliance.&rdquo;
                    </blockquote>
                    <p className="text-warm-gray leading-relaxed">
                      With a deep commitment to student-centered learning, our
                      director leads the academic vision of KWS, ensuring that every
                      child receives personalized attention and opportunities to excel
                      in their chosen path.
                    </p>
                  </motion.div>

                  <motion.div {...fadeUp} className="md:col-span-2 order-1 md:order-2">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg relative">
                      <Image
                        src={PRINCIPAL_IMAGE}
                        alt="Director — Khaitan World School"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* CORE VALUES */}
              <div id="core-values" className="py-20">
                <motion.h2
                  {...fadeUp}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
                >
                  Our Core <span className="text-maroon">Values</span>
                </motion.h2>
                <motion.p
                  {...fadeUp}
                  className="text-warm-gray text-center max-w-2xl mx-auto mb-14"
                >
                  These principles guide everything we do at Khaitan World School.
                </motion.p>

                <div className="grid sm:grid-cols-2 gap-6">
                  {values.map((v, i) => (
                    <motion.div
                      key={v.title}
                      {...stagger(i * 0.1)}
                      className="text-center p-8 rounded-2xl bg-cream hover:bg-maroon group transition-all duration-500"
                    >
                      <v.icon
                        size={32}
                        className="mx-auto text-maroon group-hover:text-white transition-colors"
                      />
                      <h4 className="font-serif text-xl font-bold mt-4 mb-2 text-charcoal group-hover:text-white transition-colors">
                        {v.title}
                      </h4>
                      <p className="text-warm-gray text-sm group-hover:text-white/80 transition-colors">
                        {v.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
