"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Star,
  Award,
  Palette,
  Recycle,
  Target,
  ArrowRight,
} from "lucide-react";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import PhotoLightbox from "@/components/ui/PhotoLightbox";
import { medalMomentCount } from "@/lib/medal-moments";

/* ── How the school is recognised ──
   `image` is the photo/creative for the card; entries without one fall back
   to a branded panel with the icon. */
const schoolRecognition = [
  {
    value: "#1",
    label: "Times School Survey, Ghaziabad Innovators Category, 2024 and 2025",
    image: "/awards/recognition/times-survey.jpg",
    alt: "Khaitan World School ranked #1 in the Times School Survey, Innovators Category",
    icon: Trophy,
  },
  {
    value: "2024-25",
    label: "Ranked in the Education world India Rankings",
    image: "/awards/recognition/recycling-champion-v4.jpg",
    alt: "KWS student making recycled handmade paper from pulp in the school's Unit for Nature workshop",
    icon: Recycle,
  },
  {
    value: "2025-26",
    label: "Ranked in the Education World India Rankings",
    image: "/awards/recognition/education-world-2025.jpg",
    alt: "KWS leadership with the Education World India School Rankings 2025-26 award",
    icon: Award,
  },
  {
    value: "2025-26",
    label: "Selected as a Microsoft Showcase School",
    image: "/awards/recognition/microsoft-showcase-school.jpg",
    alt: "Microsoft Elevate certificate recognising Khaitan World School as a Microsoft Showcase School for 2025-26",
    icon: Star,
  },
 
];

/* ── Honours our students have earned ──
   The last four came across from the old Achievements page. */
const studentHonours = [
  {
    title: "Chess podium",
    body: "Punyashrvan Sharma finished 2nd Runner-Up in the Under-14 category at the 9th Maharathi Inter-School Chess Tournament.",
    icon: Trophy,
  },
  {
    title: "Taekwondo silver",
    body: "Punyashrvan Sharma and Vihan Bedwal both won silver medals at the 41st Ghaziabad District Taekwondo Championship.",
    icon: Medal,
  },
  {
    title: "Karate glory",
    body: "Ojas Koul brought honour to the school with standout performances in recent karate championships.",
    icon: Trophy,
  },
  {
    title: "Kiran Nadar Art Battle",
    body: "Sanaaya Shahi of Grade 8A won the Excellence Award and a place in the national finals at the Kiran Nadar Museum Art Battle, Season 5.",
    icon: Star,
  },
  {
    title: "Trash to Treasure",
    body: "Aadavya Trivedi and Aayansh Pachori of Grade 4 secured first position in the Trash to Treasure Inter-School Competition at Paramhans Public School.",
    icon: Trophy,
  },
  {
    title: "CREO International 2025",
    body: "KWS artists and innovators won across painting, poetry and broadcasting at the 13th CREO International inter-school competition at Nehru World School, Ghaziabad.",
    icon: Star,
  },
  {
    title: "Manthan Debate",
    body: "Six young debaters represented Khaitan World School and triumphed at the Manthan Inter-School Debate hosted by DPS Raj Nagar.",
    icon: Medal,
  },
  {
    title: "Brainobrain Abacus gold",
    body: "Ayushmaan won gold at the Brainobrain Abacus Competition in Haryana, a proud moment for the school.",
    icon: Medal,
  },
  {
    title: "Top honours in brand design",
    body: "Punyashrawan Sharma, Reyansh Raheja and Vedhansh Rastogi of Grade VI earned top honours in brand design.",
    icon: Star,
  },
  {
    title: "National shooting selection",
    body: "Devraaj Singh Teotia earned his place to compete at the Dr. Karni Singh Shooting Range, Tughlakabad, New Delhi, a proud reward for his dedication and hard work.",
    icon: Trophy,
  },
  {
    title: "MyGov and Ministry of Education",
    body: "Khaitan World School received a Certificate of Participation from MyGov and the Ministry of Education.",
    icon: Medal,
  },
  {
    title: "Olympiad gold",
    body: "Our young achievers have won gold medals across the Science Olympiad (9 students), the Math Olympiad (14 students), and the Hindi, English and GK Olympiads.",
    icon: Award,
  },
  {
    title: "Art and design",
    body: "Sanaaya Shahi won the Excellence Award at the Kiran Nadar Museum Art Battle, and our students swept painting, poetry and broadcasting at CREO International 2025.",
    icon: Palette,
  },
  {
    title: "Sustainability",
    body: "Aadavya Trivedi and Aayansh Pachori won the Trash to Treasure Inter-School Competition, reflecting our Unit for Nature ethos.",
    icon: Recycle,
  },
  {
    title: "Shooting",
    body: "Aradhya Teotia was selected for the prestigious National Shooting Championship, a standout achievement for our sharpshooting star.",
    icon: Target,
  },
];

/* ── Photo gallery ── */
const galleryImages = [
  // {
  //   src: "/awards/recognition/education-world-2024.jpg",
  //   alt: "Khaitan World School honoured at the Education World India School Rankings",
  // },
  // {
  //   src: "/awards/recognition/education-world-grand-jury.jpg",
  //   alt: "KWS team with the Education World India School Grand Jury Rankings 2025-26 award",
  // },
  // {
  //   src: "/awards/recognition/education-world-rankings.jpg",
  //   alt: "KWS leadership with the Education World India School Rankings 2025-26 certificate",
  // },
  // {
  //   src: "/awards/recognition/education-world-ceremony.jpg",
  //   alt: "KWS team on stage at the Education World Co-ed Day Schools awards",
  // },
  { src: "/awards/2024_05_kwsaward.jpg", alt: "KWS students receiving an award" },
  { src: "/awards/2025_09_kwsnewspot1.jpg", alt: "Award ceremony at KWS" },
  { src: "/awards/2022_10_skating.jpg", alt: "Skating champions with medals" },
  { src: "/awards/2025_07_sharma.jpg", alt: "Student achiever felicitated" },
  { src: "/awards/2025_06_spotlight5.jpg", alt: "Students on stage" },
  { src: "/awards/2022_10_pykka.jpg", alt: "Celebrating sporting success" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AwardsPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-hero flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/awards/hero.jpg)" }}
          role="img"
          aria-label="KWS receiving the Education World India School Grand Jury Rankings 2025-26 award on stage"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.22) 70%, rgba(0,0,0,0.38) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Awards
          </motion.h1>
        </div>
      </section>

      {/* ══════ INTRO ══════ */}
      <section className="pt-12 bg-[#faf7f2]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
          >
            Awards that reflect real{" "}
            <span className="text-maroon">ambition.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-warm-gray text-base md:text-lg leading-relaxed"
          >
            Recognition at Khaitan World School comes in two forms: the
            accolades our young institution has earned, and the medals, ranks
            and honours our students bring home. Both tell the same story of a
            boutique school punching well above its age.
          </motion.p>
        </div>
      </section>

      {/* ══════ HOW THE SCHOOL IS RECOGNISED ══════ */}
      <section className="py-12 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              How the school is <span className="text-maroon">recognised</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {schoolRecognition.map(({ value, label, image, alt, icon: Icon }) => (
              <motion.div
                key={label}
                {...fadeUp}
                className="bg-light-gray rounded-2xl shadow-lg overflow-hidden text-center flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] bg-maroon/5">
                  {image ? (
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-maroon/10 to-gold/15">
                      <Icon size={40} className="text-maroon" strokeWidth={1.5} />
                    </div>
                  )}
                </div>
                <div className="px-8 py-6 flex flex-col flex-1">
                  <div className="font-heading text-2xl md:text-3xl font-bold text-maroon mb-3">
                    {value}
                  </div>
                  <div className="w-12 h-[3px] bg-gradient-to-r from-maroon to-gold mx-auto mb-4" />
                  <p className="text-warm-gray text-[15px] leading-relaxed">
                    {label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ STUDENT HONOURS ══════ */}
      {/* <section className="py-12 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Honours our students have{" "}
              <span className="text-maroon">earned</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              A boutique school with a big appetite for competition. These are
              some of the medals, titles and certificates our children have won
              across sport, the arts, academics and innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {studentHonours.map(({ title, body, icon: Icon }) => (
              <motion.div
                key={title}
                {...fadeUp}
                className="bg-[#faf7f2] rounded-2xl shadow-lg px-8 py-6"
              >
                <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-maroon" />
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal mb-3">
                  {title}
                </h3>
                <p className="text-warm-gray text-[16px] leading-relaxed">
                  {body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}


      {/* ══════ PHOTO GALLERY ══════ */}
      <section className="py-12 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
            Honours our students have{" "}
              <span className="text-maroon">earned</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
            A boutique school with a big appetite for competition. These are some of the medals, titles and certificates our children have won across sport, the arts, 
            academics and innovation.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                {...fadeUp}
                role="button"
                tabIndex={0}
                aria-label={`View ${img.alt}`}
                onClick={() => setLightboxIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(i);
                  }
                }}
                className="relative aspect-square rounded-xl overflow-hidden img-hover-pop shadow-lg cursor-pointer group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="mt-10 text-center">
            <Link
              href="/awards/moments"
              className="group inline-flex items-center gap-2 rounded-full bg-maroon hover:bg-maroon-dark text-white text-xs font-bold tracking-[0.18em] uppercase px-8 py-4 transition-colors"
            >
              View all {medalMomentCount} photographs
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      <PhotoLightbox
        photos={galleryImages}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />

      <AdmissionCTA />
    </>
  );
}
