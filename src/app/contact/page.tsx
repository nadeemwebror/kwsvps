"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["At 05Km Stone, NH 58, Meerut Rd,", "opp. ITC Delhi, Ghaziabad,", "Uttar Pradesh 201017"],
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
    lines: ["Monday - Friday: 8:00 AM - 4:00 PM", "Saturday: 8:00 AM - 1:00 PM"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        highlight="Us"
        subtitle="We'd love to hear from you. Reach out to us for admissions, queries, or to schedule a campus visit."
        breadcrumb="Contact"
      />

      {/* Contact Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-cream rounded-2xl p-8 text-center hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 bg-maroon/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-maroon transition-colors">
                  <info.icon size={24} className="text-maroon group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif text-lg font-bold text-charcoal mb-3">{info.title}</h3>
                {info.lines.map((line, j) => (
                  <p key={j} className="text-warm-gray text-sm">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div {...fadeUp}>
              <SectionHeading
                subtitle="Send a Message"
                title="Get In"
                highlight="Touch"
                align="left"
              />
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Full Name *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Email *</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Subject *</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all">
                    <option>General Enquiry</option>
                    <option>Admission Enquiry</option>
                    <option>Campus Visit</option>
                    <option>Career Opportunities</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Message *</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <Button size="lg">
                  Send Message <ArrowRight size={18} className="ml-1" />
                </Button>
              </form>
            </motion.div>

            {/* Map */}
            <motion.div {...fadeUp}>
              <div className="rounded-3xl overflow-hidden shadow-lg h-full min-h-[400px] bg-cream flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin size={48} className="text-maroon/30 mx-auto mb-4" />
                  <p className="font-serif text-xl text-charcoal mb-2">Find Us on Map</p>
                  <p className="text-warm-gray text-sm mb-4">NH 58, Meerut Road, Ghaziabad</p>
                  <a
                    href="https://maps.google.com/?q=Khaitan+World+School+Ghaziabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-maroon font-semibold hover:gap-3 transition-all"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
