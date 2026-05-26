"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Phone, ChevronRight } from "lucide-react";

/* ── Facility data ── */
const facilities = [
  {
    title: "Smart Classrooms",
    desc: "Digitally enabled classrooms with interactive boards, high-speed connectivity, and modern learning tools that bring every lesson to life.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/11/infa.jpg",
  },
  {
    title: "Science & Innovation Labs",
    desc: "State-of-the-art Physics, Chemistry, Biology, and Robotics labs encouraging hands-on experimentation and discovery.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/11/infa2.jpg",
  },
  {
    title: "Sports Complex",
    desc: "Olympic-standard facilities including swimming pool, indoor courts, cricket nets, football ground, and a fully equipped gymnasium.",
    image: "https://khaitanworld.com/wp-content/uploads/2023/09/sports_new.jpg",
  },
  {
    title: "Performing Arts Centre",
    desc: "A 500-seat auditorium with professional acoustics, lighting, and backstage facilities for drama, music, and dance performances.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/10/inaugurationceremony6.jpg",
  },
  {
    title: "Library & Media Centre",
    desc: "An expansive library housing thousands of books, digital resources, quiet reading zones, and collaborative learning spaces.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/05/student-_led-_conference1-1.jpg",
  },
  {
    title: "Early Years Wing",
    desc: "Purpose-built spaces for pre-primary and primary learners with age-appropriate furnishings, play areas, and sensory rooms.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/10/openday7.jpg",
  },
];

/* ── Tour highlights ── */
const tourHighlights = [
  "Meet our leadership team and faculty",
  "Explore classrooms, labs & maker spaces",
  "Experience our sports & arts facilities",
  "Understand our pedagogy first-hand",
  "Interact with current students",
  "Learn about admissions & financial aid",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function CampusTourPage() {
  return (
    <>
      {/* ══════ HERO — Full-width video with overlay ══════ */}
      <section className="relative w-full h-[85vh] flex items-end overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/5IrjLq04KFM?autoplay=1&mute=1&loop=1&playlist=5IrjLq04KFM&controls=0&showinfo=0"
          title="Khaitan World School Campus Tour"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          className="absolute inset-0 w-full h-full"
          style={{ border: 0, pointerEvents: "none" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.7) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" as const }}
            className="text-white/80 text-sm font-bold tracking-[0.3em] uppercase mb-3"
          >
            Experience KWS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            CAMPUS TOUR
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Step inside our world-class campus. See where curiosity meets
            opportunity and every space is designed to inspire.
          </motion.p>
        </div>
      </section>

      {/* ══════ INTRO — Why visit KWS ══════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-14">
            {/* Text */}
            <motion.div {...fadeUp} className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-6">
                See It to <span className="text-maroon">Believe It</span>
              </h2>
              <p className="text-warm-gray text-lg leading-relaxed mb-6">
                A campus tour is the best way to experience what makes Khaitan
                World School truly special. Walk through our corridors, peek into
                classrooms buzzing with collaborative learning, and witness the
                energy of a school that puts students at the centre of everything.
              </p>
              <p className="text-warm-gray text-lg leading-relaxed mb-8">
                Whether you are exploring schools for your child or simply
                curious about our approach to education, we invite you to visit
                us and see our campus come alive.
              </p>
              <Link
                href="#schedule"
                className="inline-flex items-center gap-2 bg-maroon text-white text-sm font-bold tracking-widest uppercase px-10 py-4 hover:bg-navy transition-colors"
              >
                <Calendar size={18} />
                Schedule Your Visit
              </Link>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="flex-1 w-full"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-pop shadow-lg">
                <Image
                  src="https://khaitanworld.com/wp-content/uploads/2022/11/infa.jpg"
                  alt="KWS Campus"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════ VIRTUAL TOUR — Video walkthrough ══════ */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Virtual <span className="text-maroon">Walkthrough</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              Can&apos;t visit in person? Take a virtual tour of our campus from
              wherever you are.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.youtube.com/embed/5IrjLq04KFM"
              title="Khaitan World School Campus Tour"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full aspect-video"
              style={{ border: 0 }}
            />
          </motion.div>
        </div>
      </section>

      {/* ══════ FACILITIES GRID — Brentwood-style alternating layout ══════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Our <span className="text-maroon">Facilities</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              World-class infrastructure designed to nurture every dimension of
              a child&apos;s growth.
            </p>
          </motion.div>

          <div className="space-y-16">
            {facilities.map((facility, idx) => {
              const isReversed = idx % 2 !== 0;
              return (
                <motion.div
                  key={facility.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, ease: "easeOut" as const }}
                  className={`flex flex-col ${
                    isReversed ? "md:flex-row-reverse" : "md:flex-row"
                  } items-center gap-10 md:gap-14`}
                >
                  {/* Image */}
                  <div className="w-full md:w-1/2">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden img-hover-pop shadow-lg">
                      <Image
                        src={facility.image}
                        alt={facility.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Text */}
                  <div className="w-full md:w-1/2">
                    <h3 className="font-heading text-2xl md:text-3xl font-bold text-charcoal mb-4">
                      {facility.title}
                    </h3>
                    <div className="w-12 h-[3px] bg-gradient-to-r from-maroon to-gold mb-5" />
                    <p className="text-warm-gray text-[17px] leading-relaxed">
                      {facility.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════ WHAT TO EXPECT — Tour highlights ══════ */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-start gap-14">
            <motion.div {...fadeUp} className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight mb-4">
                What to Expect on <span className="text-gold">Your Tour</span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-10">
                Our personalised campus tours are designed to give you a
                comprehensive understanding of the KWS experience.
              </p>

              <div className="space-y-5">
                {tourHighlights.map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-maroon/80 flex items-center justify-center shrink-0">
                      <ChevronRight size={16} className="text-white" />
                    </div>
                    <span className="text-white/90 text-[17px]">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="flex-1 w-full"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://khaitanworld.com/wp-content/uploads/2022/04/ParentWalk-in.jpg"
                  alt="Parent Walk-in Day"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════ SCHEDULE A VISIT — CTA section ══════ */}
      <section id="schedule" className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Schedule a <span className="text-maroon">Visit</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              Tours are available daily by appointment during the school year.
              Choose a time that works best for you.
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Schedule info card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="flex-1 bg-white rounded-2xl shadow-lg p-10 md:p-12"
            >
              <h3 className="font-heading text-2xl font-bold text-charcoal mb-8">
                Tour Details
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-navy/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock size={20} className="text-navy" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Tour Hours
                    </h4>
                    <p className="text-warm-gray mt-1">
                      Monday – Friday: 9:00 AM – 3:00 PM
                    </p>
                    <p className="text-warm-gray">
                      Saturday: 9:00 AM – 12:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-navy/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Calendar size={20} className="text-navy" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Duration
                    </h4>
                    <p className="text-warm-gray mt-1">
                      Approximately 60–90 minutes including Q&A session
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-navy/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={20} className="text-navy" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Meeting Point
                    </h4>
                    <p className="text-warm-gray mt-1">
                      Main Reception, Khaitan World School
                    </p>
                    <p className="text-warm-gray">
                      NH 58, Meerut Road, Ghaziabad
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-navy/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone size={20} className="text-navy" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-charcoal">
                      Book by Phone
                    </h4>
                    <p className="text-warm-gray mt-1">
                      +91-9289121401 / +91-9289121402
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-maroon text-white text-sm font-bold tracking-widest uppercase px-10 py-4 hover:bg-navy transition-colors"
                >
                  <Calendar size={18} />
                  Book a Tour
                </Link>
                <a
                  href="tel:+919289121401"
                  className="inline-flex items-center gap-2 border-2 border-navy text-navy text-sm font-bold tracking-widest uppercase px-8 py-4 hover:bg-navy hover:text-white transition-colors"
                >
                  <Phone size={18} />
                  Call Us
                </a>
              </div>
            </motion.div>

            {/* Map embed */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
              className="flex-1 rounded-2xl overflow-hidden shadow-lg min-h-[400px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.9762!2d77.4158!3d28.6737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1b5e3e3e3e3%3A0x1234567890abcdef!2sKhaitan%20World%20School!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KWS Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════ BOTTOM CTA BANNER ══════ */}
      <section className="py-16 bg-maroon">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
              Take the first step towards an exceptional education. Register for
              admissions or get in touch with us today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/admissions#enquiry"
                className="bg-white text-maroon text-sm font-bold tracking-widest uppercase px-10 py-4 hover:bg-cream transition-colors"
              >
                Register Now
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white text-sm font-bold tracking-widest uppercase px-10 py-4 hover:bg-white hover:text-maroon transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
