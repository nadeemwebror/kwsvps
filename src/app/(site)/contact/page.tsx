"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: [
      "At 05Km Stone, NH 58, Meerut Rd,",
      "Ghaziabad, UP 201017",
    ],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91-9289121401", "+91-9289121402"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["admission@khaitanworld.com", "info@khaitanworld.com"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: [
      "Mon - Fri: 8:00 AM - 4:00 PM",
      "Sat: 8:00 AM - 1:00 PM",
    ],
  },
];

const sectionLinks = [
  { label: "Contact Info", href: "#contact-info" },
  { label: "Schedule a Meeting", href: "#schedule-meeting" },
  { label: "Find Us", href: "#find-us" },
];

const CALENDLY_URL = "https://calendly.com/admission-khaitanworld/30min";


export default function ContactPage() {
  return (
    <>
      {/* Hero with Title Overlay */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/contact-hero.jpg')",
          }}
          role="img"
          aria-label="A desk telephone and notepad by a window at Khaitan World School"
        />
        {/* The house scrim — a light gradient weighted to the bottom, so the
            white title reads over the pale desk without dulling the photo. */}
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
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            We&apos;d love to hear from you. Reach out to us for admissions,
            queries, or to schedule a campus visit.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content Layout */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* Contact Info Cards */}
              <div id="contact-info" className="pb-20">
                <div className="grid sm:grid-cols-2 gap-6">
                  {contactInfo.map((info, i) => (
                    <motion.div
                      key={info.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.1,
                        duration: 0.5,
                        ease: "easeOut" as const,
                      }}
                      className="bg-[#faf7f2] rounded-xl px-8 py-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                    >
                      <div className="w-14 h-14 bg-maroon/10 rounded-full flex items-center justify-center mx-auto mb-5">
                        <info.icon size={24} className="text-maroon" />
                      </div>
                      <h3 className="font-serif italic text-maroon text-lg font-bold mb-3">
                        {info.title}
                      </h3>
                      {info.lines.map((line, j) => (
                        <p key={j} className="text-warm-gray text-sm leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Schedule a Meeting */}
              <div id="schedule-meeting" className="pb-8 bg-[#faf7f2] rounded-2xl px-8 py-6">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut" as const }}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
                >
                  Schedule a <span className="text-maroon">Meeting</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" as const }}
                  className="text-warm-gray text-center max-w-2xl mx-auto mb-10"
                >
                  Pick a time that works for you and our admissions team will meet
                  with you to answer your questions and guide you through the process.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                  className="rounded-xl overflow-hidden bg-[#faf7f2]"
                >
                  {/* Calendly needs vertical room, but a flat 700px is over
                      90% of a phone screen. Height tracks the viewport on small
                      screens and settles at the original 700px from md up. */}
                  <iframe
                    src={CALENDLY_URL}
                    title="Schedule a meeting with Khaitan World School"
                    loading="lazy"
                    className="w-full border-0 h-[78dvh] min-h-[460px] md:h-[700px] md:min-h-0"
                  />
                </motion.div>

                <div className="text-center mt-6">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-11 gap-2 text-maroon font-semibold hover:gap-3 transition-all"
                  >
                    Open scheduling page in a new tab <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              {/* Find Us / Map */}
              <div id="find-us" className="py-12">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut" as const }}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
                >
                  Find <span className="text-maroon">Us</span>
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                  className="rounded-xl overflow-hidden bg-[#faf7f2] min-h-[350px] flex items-center justify-center"
                >
                  <div className="text-center px-8 py-6">
                    <MapPin size={48} className="text-maroon/30 mx-auto mb-4" />
                    <p className="font-serif italic text-xl text-charcoal mb-2">
                      Khaitan World School
                    </p>
                    <p className="text-warm-gray text-sm mb-6">
                      NH 58, Meerut Road, Ghaziabad, UP 201017
                    </p>
                    <a
                      href="https://maps.google.com/?q=Khaitan+World+School+Ghaziabad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-11 gap-2 text-maroon font-semibold hover:gap-3 transition-all"
                    >
                      Open in Google Maps <ArrowRight size={16} />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
