"use client";

import { motion } from "framer-motion";
import { Phone, Mail, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* Shared styling for every enquiry-form input / select */
const FIELD_CLS =
  "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white";

export default function AdmissionEnquiryPage() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [formError, setFormError] = useState("");

  async function handleEnquirySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const utm = new URLSearchParams(window.location.search);

    setFormStatus("submitting");
    setFormError("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          academicYear: fd.get("academicYear"),
          selectClass: fd.get("selectClass"),
          firstName: fd.get("firstName"),
          lastName: fd.get("lastName"),
          dateOfBirth: fd.get("dateOfBirth"),
          gender: fd.get("gender"),
          phone: fd.get("phone"),
          email: fd.get("email"),
          fatherName: fd.get("fatherName"),
          pinCode: fd.get("pinCode") || "",
          adCampaignName: utm.get("utm_ad_campaign") ?? "",
          campaignsName: utm.get("utm_campaign") ?? "",
          adsetName: utm.get("utm_adset") ?? "",
          campaignSourceName: utm.get("utm_source") ?? "",
          adName: utm.get("utm_ad") ?? "",
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "Submission failed");
      }
      setFormStatus("success");
      form.reset();
    } catch (err) {
      setFormStatus("error");
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <>
      {/* ── Hero with Title Overlay — gives the transparent navbar a dark backdrop ── */}
      <section className="relative w-full h-[70vh] min-h-[460px] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://khaitanworld.com/wp-content/uploads/2022/04/ParentWalk-in.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 pb-16 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight"
          >
            ADMISSION ENQUIRY
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Fill out the form below and our admissions team will get back to you
            within 24 hours.
          </motion.p>
        </div>
      </section>

    <section className="bg-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          href="/admissions"
          className="inline-flex items-center gap-2 text-maroon hover:text-maroon-dark transition-colors text-sm font-medium mb-8"
        >
          <ArrowLeft size={16} />
          Back to Admissions
        </Link>

        <motion.form
          {...fadeUp}
          className="bg-cream rounded-3xl p-8 md:p-12 shadow-sm"
          onSubmit={handleEnquirySubmit}
        >
          {/* Enquiry Details */}
          <h3 className="font-heading text-charcoal text-xl font-bold mb-1">
            Enquiry Details
          </h3>
          <div className="h-px w-12 bg-gold mb-6" />
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Academic Year *
              </label>
              <select
                name="academicYear"
                required
                className={FIELD_CLS}
                defaultValue=""
              >
                <option value="" disabled>
                  Select Academic Year
                </option>
                <option>2026-27</option>
                <option>2027-28</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Select Class *
              </label>
              <select
                name="selectClass"
                required
                className={FIELD_CLS}
                defaultValue=""
              >
                <option value="" disabled>
                  Select Class
                </option>
                <option>Nursery</option>
                <option>LKG</option>
                <option>UKG</option>
                <option>Class I</option>
                <option>Class II</option>
                <option>Class III</option>
                <option>Class IV</option>
                <option>Class V</option>
                <option>Class VI</option>
                <option>Class VII</option>
                <option>Class VIII</option>
                <option>Class IX</option>
                <option>Class X</option>
                <option>Class XI</option>
                <option>Class XII</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Student First Name *
              </label>
              <input
                type="text"
                name="firstName"
                required
                className={FIELD_CLS}
                placeholder="First name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Student Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                required
                className={FIELD_CLS}
                placeholder="Last name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Date of Birth *
              </label>
              <input
                type="date"
                name="dateOfBirth"
                required
                className={FIELD_CLS}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Gender *
              </label>
              <select name="gender" required className={FIELD_CLS} defaultValue="">
                <option value="" disabled>
                  Select Gender
                </option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Primary Mobile Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                className={FIELD_CLS}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Primary Email ID *
              </label>
              <input
                type="email"
                name="email"
                required
                className={FIELD_CLS}
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Father&apos;s Name *
              </label>
              <input
                type="text"
                name="fatherName"
                required
                className={FIELD_CLS}
                placeholder="Father's full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                PIN Code *
              </label>
              <input
                type="text"
                name="pinCode"
                required
                inputMode="numeric"
                pattern="\d{6}"
                title="6-digit PIN code"
                className={FIELD_CLS}
                placeholder="PIN code"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            {formStatus === "success" && (
              <p className="mb-4 bg-green-50 text-green-800 border border-green-200 rounded-xl px-6 py-3 inline-block">
                Thank you! Your enquiry has been submitted. Our admissions team
                will contact you within 24 hours.
              </p>
            )}
            {formStatus === "error" && (
              <p className="mb-4 bg-red-50 text-red-800 border border-red-200 rounded-xl px-6 py-3 inline-block">
                {formError}
              </p>
            )}
            <div>
              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="inline-flex items-center gap-2 bg-maroon text-white rounded-full px-10 py-4 font-semibold text-lg hover:bg-maroon-dark transition-colors shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {formStatus === "submitting" ? "Submitting..." : "Submit Enquiry"}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </motion.form>

        {/* Contact shortcuts */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="flex items-center gap-4 bg-cream rounded-2xl p-6 shadow-sm">
            <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
              <Phone size={20} className="text-maroon" />
            </div>
            <div>
              <p className="text-sm text-warm-gray">Call Admissions</p>
              <p className="font-semibold text-charcoal">+91-9289121401</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-cream rounded-2xl p-6 shadow-sm">
            <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
              <Mail size={20} className="text-maroon" />
            </div>
            <div>
              <p className="text-sm text-warm-gray">Email Us</p>
              <p className="font-semibold text-charcoal">
                admission@khaitanworld.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
