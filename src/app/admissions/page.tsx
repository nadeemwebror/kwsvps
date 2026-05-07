"use client";

import { motion } from "framer-motion";
import { FileText, Users, ClipboardCheck, GraduationCap, Phone, Mail, ArrowRight, CheckCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const steps = [
  { icon: FileText, title: "Fill Enquiry Form", desc: "Submit an online enquiry form or visit our admissions office to get started." },
  { icon: Users, title: "Campus Visit", desc: "Schedule a campus tour to experience our world-class facilities firsthand." },
  { icon: ClipboardCheck, title: "Registration", desc: "Complete the registration form and submit required documents." },
  { icon: GraduationCap, title: "Admission Confirmed", desc: "Receive your admission confirmation and join the KWS family!" },
];

const feeHighlights = [
  "Transparent fee structure with no hidden charges",
  "Convenient installment payment options available",
  "Sibling discount programs for families",
  "Scholarship opportunities for meritorious students",
  "All-inclusive fees covering books, uniforms, and activities",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions"
        highlight="2025-26"
        subtitle="Begin your child's journey at one of Ghaziabad's finest CBSE schools. Limited seats available."
        breadcrumb="Admissions"
      />

      {/* Admissions Open Banner */}
      <section className="bg-gold/10 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <p className="font-semibold text-charcoal">
              Admissions are now open for classes Nursery to XII for the academic year 2025-26
            </p>
          </div>
          <Button href="#enquiry" size="sm">
            Apply Now <ArrowRight size={14} className="ml-1" />
          </Button>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Simple & Transparent"
            title="Admission"
            highlight="Process"
            description="Our streamlined admission process ensures a smooth experience for parents and students alike."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative text-center group"
              >
                {/* Step number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-maroon text-white rounded-full flex items-center justify-center text-sm font-bold z-10">
                  {i + 1}
                </div>

                <div className="pt-8 pb-8 px-6 bg-cream rounded-2xl hover:bg-maroon/5 transition-colors h-full">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm group-hover:shadow-md transition-shadow">
                    <step.icon size={28} className="text-maroon" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-charcoal mb-2">{step.title}</h3>
                  <p className="text-warm-gray text-sm leading-relaxed">{step.desc}</p>
                </div>

                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-maroon/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section id="fees" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <SectionHeading
                subtitle="Investment in Future"
                title="Fee"
                highlight="Structure"
                description="We believe quality education should be accessible. Our fee structure is designed to be transparent and fair."
                align="left"
              />
              <div className="space-y-3 mt-8">
                {feeHighlights.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle size={18} className="text-maroon mt-0.5 shrink-0" />
                    <p className="text-charcoal text-sm">{item}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8">
                <Button href="/contact" variant="outline">
                  Download Fee Brochure
                </Button>
              </div>
            </motion.div>

            {/* Fee Table */}
            <motion.div {...fadeUp} className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
              <div className="bg-maroon text-white p-6">
                <h3 className="font-serif text-xl font-bold">Fee Overview 2025-26</h3>
                <p className="text-white/70 text-sm mt-1">Annual fee structure (approx.)</p>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { grade: "Nursery - KG", fee: "Contact for details" },
                  { grade: "Class I - V", fee: "Contact for details" },
                  { grade: "Class VI - VIII", fee: "Contact for details" },
                  { grade: "Class IX - X", fee: "Contact for details" },
                  { grade: "Class XI - XII", fee: "Contact for details" },
                ].map((row) => (
                  <div key={row.grade} className="flex justify-between items-center px-6 py-4 hover:bg-cream/50 transition-colors">
                    <span className="font-medium text-charcoal">{row.grade}</span>
                    <span className="text-maroon font-semibold text-sm">{row.fee}</span>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-cream/30">
                <p className="text-warm-gray text-xs text-center">
                  * Fees are subject to revision. Contact admissions office for exact figures.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            subtitle="Get in Touch"
            title="Admission"
            highlight="Enquiry"
            description="Fill out the form below and our admissions team will get back to you within 24 hours."
          />

          <motion.form
            {...fadeUp}
            className="bg-cream rounded-3xl p-8 md:p-12 shadow-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Parent&apos;s Name *</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Email Address *</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Phone Number *</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Child&apos;s Name *</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white"
                  placeholder="Child's full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Class Applying For *</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white">
                  <option>Select Class</option>
                  <option>Nursery</option>
                  <option>LKG</option>
                  <option>UKG</option>
                  <option>Class I - V</option>
                  <option>Class VI - VIII</option>
                  <option>Class IX - X</option>
                  <option>Class XI - XII</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Date of Birth</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white"
                />
              </div>
            </div>
            <div className="mt-6">
              <label className="block text-sm font-medium text-charcoal mb-2">Message (Optional)</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white resize-none"
                placeholder="Any specific queries or information..."
              />
            </div>
            <div className="mt-8 text-center">
              <Button size="lg">
                Submit Enquiry <ArrowRight size={18} className="ml-1" />
              </Button>
            </div>
          </motion.form>

          {/* Contact shortcuts */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="flex items-center gap-4 bg-cream rounded-2xl p-6">
              <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone size={20} className="text-maroon" />
              </div>
              <div>
                <p className="text-sm text-warm-gray">Call Admissions</p>
                <p className="font-semibold text-charcoal">+91-9289121401</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-cream rounded-2xl p-6">
              <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
                <Mail size={20} className="text-maroon" />
              </div>
              <div>
                <p className="text-sm text-warm-gray">Email Us</p>
                <p className="font-semibold text-charcoal">admission@khaitanworld.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
