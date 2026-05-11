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
  { label: "Send a Message", href: "#send-message" },
  { label: "Find Us", href: "#find-us" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Image — full-width, no overlay text */}
      <div
        className="w-full h-[85vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://khaitanworld.com/wp-content/uploads/2022/11/infa.jpg')",
        }}
      />

      {/* Title Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-serif italic text-maroon text-4xl md:text-5xl mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-warm-gray text-lg max-w-2xl"
          >
            We&apos;d love to hear from you. Reach out to us for admissions,
            queries, or to schedule a campus visit.
          </motion.p>
        </div>
      </section>

      {/* Section Nav Bar */}
      <nav
        className="sticky top-0 z-30"
        style={{
          background: "linear-gradient(90deg, #8B1A1A 0%, #1B2A4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-8 py-3 overflow-x-auto">
          {sectionLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white text-sm font-medium whitespace-nowrap hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Contact Info Cards */}
      <section id="contact-info" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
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
      </section>

      {/* Send a Message */}
      <section id="send-message" className="bg-cream py-20">
        <div className="max-w-3xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-serif italic text-maroon text-3xl md:text-4xl text-center mb-12"
          >
            Send a Message
          </motion.h2>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Phone
              </label>
              <input
                type="tel"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Subject *
              </label>
              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all">
                <option>General Enquiry</option>
                <option>Admission Enquiry</option>
                <option>Campus Visit</option>
                <option>Career Opportunities</option>
                <option>Feedback</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Message *
              </label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all resize-none"
                placeholder="How can we help you?"
              />
            </div>

            <div className="text-center pt-2">
              <button
                type="submit"
                className="bg-maroon text-white font-semibold px-8 py-3 rounded-full hover:bg-maroon-dark transition-colors inline-flex items-center gap-2"
              >
                Send Message <ArrowRight size={18} />
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* Find Us / Map */}
      <section id="find-us" className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-serif italic text-maroon text-3xl md:text-4xl text-center mb-12"
          >
            Find Us
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="rounded-xl overflow-hidden bg-cream min-h-[350px] flex items-center justify-center"
          >
            <div className="text-center p-8">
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
                className="inline-flex items-center gap-2 text-maroon font-semibold hover:gap-3 transition-all"
              >
                Open in Google Maps <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
