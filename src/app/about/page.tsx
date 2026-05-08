"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Eye, Heart, BookOpen, Users, Award } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { CAMPUS_IMAGE, PRINCIPAL_IMAGE } from "@/lib/constants";

const values = [
  
  { icon: BookOpen, title: "Excellence", desc: "Pursuing the highest standards in academics and character development." },
  { icon: Heart, title: "Compassion", desc: "Fostering empathy, kindness and care for every member of our community." },
  { icon: Users, title: "Integrity", desc: "Building a foundation of honesty, respect and ethical responsibility." },
  { icon: Award, title: "Innovation", desc: "Embracing new ideas and creative approaches to learning and growth." },
];


const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        highlight="Us"
        subtitle="Discover the story, values, and vision that make Khaitan World School a beacon of educational excellence."
        breadcrumb="About Us"
      />

      {/* Who We Are */}
      <section id="who-we-are" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <SectionHeading
                subtitle="Our Story"
                title="Who We"
                highlight="Are"
                description="Founded over 25 years ago, Khaitan World School has grown from a vision of holistic education into one of Ghaziabad's most respected CBSE institutions."
                align="left"
              />
              <div className="space-y-4 text-warm-gray leading-relaxed">
                <p>
                  Khaitan World School stands as a testament to the belief that education should nurture
                  the whole child — mind, body, and spirit. Located on NH-58 in Ghaziabad, our campus
                  provides a vibrant, safe, and stimulating environment where children discover their
                  unique potential.
                </p>
                <p>
                  With state-of-the-art facilities, a dedicated faculty of over 200 educators, and a
                  curriculum that blends academic rigor with creative exploration, we prepare our
                  students not just for exams, but for life.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-xl relative">
                <Image
                  src={CAMPUS_IMAGE}
                  alt="Khaitan World School Campus"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl border-2 border-gold/20 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="purpose" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Guiding Principles"
            title="Our Vision &"
            highlight="Mission"
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              {...fadeUp}
              className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-maroon/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={28} className="text-maroon" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">Our Vision</h3>
              <p className="text-warm-gray leading-relaxed">
                To be a globally recognized institution that develops compassionate, innovative, and
                socially responsible leaders who contribute meaningfully to the world.
              </p>
            </motion.div>

            <motion.div
              {...fadeUp}
              className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mb-6">
                <Target size={28} className="text-gold" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">Our Mission</h3>
              <p className="text-warm-gray leading-relaxed">
                To provide a nurturing and dynamic learning environment that empowers every child
                to achieve academic excellence, develop strong values, and realize their full
                potential through holistic education.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chairman's Message */}
      <section id="chairman" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <motion.div {...fadeUp} className="lg:col-span-2">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg relative">
                <Image
                  src="https://khaitanworld.com/wp-content/uploads/2022/10/inaugurationceremony6.jpg"
                  alt="Chairman - Khaitan World School"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="lg:col-span-3">
              <SectionHeading
                subtitle="Leadership"
                title="Chairman's"
                highlight="Message"
                align="left"
              />
              <blockquote className="text-lg text-charcoal leading-relaxed italic border-l-4 border-maroon pl-6 mb-6">
                &ldquo;Education is not just about imparting knowledge; it is about shaping character,
                igniting curiosity, and building a foundation for lifelong learning. At Khaitan World
                School, we are committed to nurturing young minds who will lead with integrity and
                compassion.&rdquo;
              </blockquote>
              <p className="text-warm-gray leading-relaxed">
                Under visionary leadership, KWS has grown into a premier institution that balances
                tradition with innovation. Our chairman&apos;s dedication to educational excellence has
                been the driving force behind every initiative and achievement.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Director's Message */}
      <section id="director" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <motion.div {...fadeUp} className="lg:col-span-3 order-2 lg:order-1">
              <SectionHeading
                subtitle="Academic Leadership"
                title="Director's"
                highlight="Message"
                align="left"
              />
              <blockquote className="text-lg text-charcoal leading-relaxed italic border-l-4 border-gold pl-6 mb-6">
                &ldquo;Every child who walks through our gates carries within them a universe of
                potential. Our role as educators is to provide the environment, the tools, and the
                inspiration for them to discover and express their unique brilliance.&rdquo;
              </blockquote>
              <p className="text-warm-gray leading-relaxed">
                With a deep commitment to student-centered learning, our director leads the
                academic vision of KWS, ensuring that every child receives personalized attention
                and opportunities to excel in their chosen path.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="lg:col-span-2 order-1 lg:order-2">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg relative">
                <Image
                  src={PRINCIPAL_IMAGE}
                  alt="Director - Khaitan World School"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="What Drives Us"
            title="Our Core"
            highlight="Values"
            description="These principles guide everything we do at Khaitan World School."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center p-8 rounded-2xl bg-cream hover:bg-maroon group transition-all duration-500 cursor-pointer"
              >
                <v.icon size={32} className="mx-auto text-maroon group-hover:text-white transition-colors" />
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
      </section>
    </>
  );
}
