"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import SidebarNav from "@/components/ui/SidebarNav";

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
      {/* Hero with Title Overlay */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://khaitanworld.com/wp-content/uploads/2022/11/infa.jpg')",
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
            CONTACT US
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
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <SidebarNav
                title="Contact Us"
                links={sectionLinks}
                ctaLabel="Send a Message"
                ctaHref="#send-message"
              />
            </div>

            {/* Content */}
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

              {/* Send a Message */}
              <div id="send-message" className="pb-20 bg-cream rounded-2xl p-8">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut" as const }}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-12"
                >
                  Send a <span className="text-maroon">Message</span>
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
                      className="bg-maroon text-white font-semibold px-8 py-3 rounded-full hover:bg-navy transition-colors inline-flex items-center gap-2"
                    >
                      Send Message <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.form>
              </div>

              {/* Find Us / Map */}
              <div id="find-us" className="py-20">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut" as const }}
                  className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-12"
                >
                  Find <span className="text-maroon">Us</span>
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
