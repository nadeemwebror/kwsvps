"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Heart, Users, Award, Eye, Target } from "lucide-react";
import { CAMPUS_IMAGE, PRINCIPAL_IMAGE } from "@/lib/constants";
import { useEffect, useState } from "react";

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
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    const ids = sectionLinks.map((l) => l.href.replace("#", ""));
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ============================================================ */}
      {/*  1. HERO IMAGE — full-width, no overlay, no text             */}
      {/* ============================================================ */}
      <div
        className="w-full h-[85vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${CAMPUS_IMAGE})` }}
        role="img"
        aria-label="Khaitan World School Campus"
      />

      {/* ============================================================ */}
      {/*  2. TITLE SECTION                                            */}
      {/* ============================================================ */}
      <section className="bg-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h1
            {...fadeUp}
            className="font-serif italic text-[#8B1A1A] text-4xl md:text-5xl font-bold"
          >
            About Us
          </motion.h1>
          <motion.p
            {...fadeUp}
            className="mt-4 max-w-3xl text-[#6B6B6B] text-lg leading-relaxed"
          >
            Discover the story, values, and vision that make Khaitan World
            School a beacon of educational excellence in Ghaziabad and beyond.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  3. SECTION NAV BAR                                          */}
      {/* ============================================================ */}
      <nav
        className="sticky top-0 z-40"
        style={{
          background: "linear-gradient(90deg, #8B1A1A 0%, #1B2A4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap px-4 py-3.5 text-sm font-medium transition-colors ${
                activeSection === link.href
                  ? "text-[#C9A84C] border-b-2 border-[#C9A84C]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ============================================================ */}
      {/*  4. WHO WE ARE — image left, text right                      */}
      {/* ============================================================ */}
      <section id="who-we-are" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fadeUp} className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={CAMPUS_IMAGE}
                alt="Khaitan World School Campus"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div {...fadeUp}>
              <h2 className="font-serif italic text-[#8B1A1A] text-3xl md:text-4xl font-bold mb-6">
                Who We Are
              </h2>
              <div className="space-y-4 text-[#6B6B6B] leading-relaxed">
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
      </section>

      {/* ============================================================ */}
      {/*  5. VISION & MISSION — centered heading, two cards           */}
      {/* ============================================================ */}
      <section id="vision-mission" className="py-20 md:py-28 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-serif italic text-[#8B1A1A] text-3xl md:text-4xl font-bold text-center mb-14"
          >
            Vision &amp; Mission
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Vision Card */}
            <motion.div
              {...stagger(0)}
              className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-[#8B1A1A]/10 rounded-xl flex items-center justify-center mb-6">
                <Eye size={26} className="text-[#8B1A1A]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                Our Vision
              </h3>
              <p className="text-[#6B6B6B] leading-relaxed">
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
              <div className="w-14 h-14 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center mb-6">
                <Target size={26} className="text-[#C9A84C]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                Our Mission
              </h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                To provide a nurturing and dynamic learning environment that
                empowers every child to achieve academic excellence, develop
                strong values, and realize their full potential through holistic
                education.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  6. CHAIRMAN'S MESSAGE — image left, quote+text right        */}
      {/* ============================================================ */}
      <section id="chairman" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-14 items-center">
            <motion.div {...fadeUp} className="lg:col-span-2">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg relative">
                <Image
                  src="https://khaitanworld.com/wp-content/uploads/2022/10/inaugurationceremony6.jpg"
                  alt="Chairman — Khaitan World School"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-3">
              <h2 className="font-serif italic text-[#8B1A1A] text-3xl md:text-4xl font-bold mb-6">
                Chairman&apos;s Message
              </h2>
              <blockquote className="text-lg text-[#2D2D2D] leading-relaxed italic border-l-4 border-[#8B1A1A] pl-6 mb-6">
                &ldquo;Education is not just about imparting knowledge; it is
                about shaping character, igniting curiosity, and building a
                foundation for lifelong learning. At Khaitan World School, we are
                committed to nurturing young minds who will lead with integrity
                and compassion.&rdquo;
              </blockquote>
              <p className="text-[#6B6B6B] leading-relaxed">
                Under visionary leadership, KWS has grown into a premier
                institution that balances tradition with innovation. Our
                chairman&apos;s dedication to educational excellence has been the
                driving force behind every initiative and achievement at the
                school.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  7. DIRECTOR'S MESSAGE — text left, image right (flipped)    */}
      {/* ============================================================ */}
      <section id="director" className="py-20 md:py-28 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-14 items-center">
            <motion.div {...fadeUp} className="lg:col-span-3 order-2 lg:order-1">
              <h2 className="font-serif italic text-[#8B1A1A] text-3xl md:text-4xl font-bold mb-6">
                Director&apos;s Message
              </h2>
              <blockquote className="text-lg text-[#2D2D2D] leading-relaxed italic border-l-4 border-[#C9A84C] pl-6 mb-6">
                &ldquo;Every child who walks through our gates carries within
                them a universe of potential. Our role as educators is to provide
                the environment, the tools, and the inspiration for them to
                discover and express their unique brilliance.&rdquo;
              </blockquote>
              <p className="text-[#6B6B6B] leading-relaxed">
                With a deep commitment to student-centered learning, our
                director leads the academic vision of KWS, ensuring that every
                child receives personalized attention and opportunities to excel
                in their chosen path.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-2 order-1 lg:order-2">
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
      </section>

      {/* ============================================================ */}
      {/*  8. CORE VALUES — centered heading, 4-column grid            */}
      {/* ============================================================ */}
      <section id="core-values" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-serif italic text-[#8B1A1A] text-3xl md:text-4xl font-bold text-center mb-4"
          >
            Our Core Values
          </motion.h2>
          <motion.p
            {...fadeUp}
            className="text-[#6B6B6B] text-center max-w-2xl mx-auto mb-14"
          >
            These principles guide everything we do at Khaitan World School.
          </motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...stagger(i * 0.1)}
                className="text-center p-8 rounded-2xl bg-[#FDF8F0] hover:bg-[#8B1A1A] group transition-all duration-500"
              >
                <v.icon
                  size={32}
                  className="mx-auto text-[#8B1A1A] group-hover:text-white transition-colors"
                />
                <h4 className="font-serif text-xl font-bold mt-4 mb-2 text-[#2D2D2D] group-hover:text-white transition-colors">
                  {v.title}
                </h4>
                <p className="text-[#6B6B6B] text-sm group-hover:text-white/80 transition-colors">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
