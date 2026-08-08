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

/* Shared styling for every enquiry-form input / select.
   `text-base` is deliberate rather than inherited: iOS Safari zooms the page in
   when a focused field's text is under 16px and never zooms back out, which
   leaves the rest of the form off-screen mid-fill. */
const FIELD_CLS =
  "w-full min-h-[44px] px-4 py-3 text-base rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white";

const COUNTRIES = [
  "India",
  "Afghanistan",
  "Australia",
  "Bahrain",
  "Bangladesh",
  "Bhutan",
  "Canada",
  "China",
  "Egypt",
  "France",
  "Germany",
  "Hong Kong",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Jordan",
  "Kenya",
  "Kuwait",
  "Malaysia",
  "Maldives",
  "Mauritius",
  "Myanmar",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Oman",
  "Pakistan",
  "Philippines",
  "Qatar",
  "Russia",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Tanzania",
  "Thailand",
  "Turkey",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam",
  "Other",
];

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
          address: fd.get("address"),
          city: fd.get("city"),
          pinCode: fd.get("pinCode") || "",
          country: fd.get("country"),
          fatherName: fd.get("fatherName"),
          fatherMobile: fd.get("fatherMobile"),
          fatherEmail: fd.get("fatherEmail"),
          motherName: fd.get("motherName"),
          motherMobile: fd.get("motherMobile"),
          motherEmail: fd.get("motherEmail"),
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
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/enquiry-hero.jpg')",
          }}
          role="img"
          aria-label="Families meeting the admissions team in the Khaitan World School reception lounge"
        />
        {/* The photo is a bright, white-walled room and the title sits over a
            pale wooden floor, so white type needs a wash under it to read.
            Weighted to the bottom, where the copy is — the top stays clear so
            the artwork and the room still carry the frame. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.46) 60%, rgba(0,0,0,0.74) 100%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 pb-16 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Admission Enquiry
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

    <section className="bg-light-gray py-10 md:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Link
          href="/admissions"
          className="inline-flex items-center min-h-11 gap-2 text-maroon hover:text-maroon-dark transition-colors text-sm font-medium mb-6"
        >
          <ArrowLeft size={16} />
          Back to Admissions
        </Link>

        <motion.form
          {...fadeUp}
          /* 32px of side padding inside a 320px screen left the fields barely
             240px wide; it opens up again from sm. */
          className="bg-[#faf7f2] rounded-3xl px-5 py-6 sm:px-8 md:px-12 md:py-8 shadow-sm"
          onSubmit={handleEnquirySubmit}
        >
          {/* Student Information */}
          <h3 className="font-heading text-charcoal text-xl font-bold mb-1">
            Student Information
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
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-charcoal mb-2">
                Address *
              </label>
              <input
                type="text"
                name="address"
                required
                className={FIELD_CLS}
                placeholder="House / street / locality"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                City *
              </label>
              <input
                type="text"
                name="city"
                required
                className={FIELD_CLS}
                placeholder="City"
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
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Country *
              </label>
              <select
                name="country"
                required
                defaultValue="India"
                className={FIELD_CLS}
              >
                {COUNTRIES.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Parent Information */}
          <h3 className="font-heading text-charcoal text-xl font-bold mb-1 mt-10">
            Parent Information
          </h3>
          <div className="h-px w-12 bg-gold mb-6" />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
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
                Father&apos;s Mobile Number *
              </label>
              <input
                type="tel"
                name="fatherMobile"
                required
                className={FIELD_CLS}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Father&apos;s Email ID *
              </label>
              <input
                type="email"
                name="fatherEmail"
                required
                className={FIELD_CLS}
                placeholder="father@email.com"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-charcoal mb-2">
                Mother&apos;s Name *
              </label>
              <input
                type="text"
                name="motherName"
                required
                className={FIELD_CLS}
                placeholder="Mother's full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Mother&apos;s Mobile Number *
              </label>
              <input
                type="tel"
                name="motherMobile"
                required
                className={FIELD_CLS}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Mother&apos;s Email ID *
              </label>
              <input
                type="email"
                name="motherEmail"
                required
                className={FIELD_CLS}
                placeholder="mother@email.com"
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
        {/* `min-w-0` on the text column is what stops the overflow: a flex item
            defaults to min-width:auto, so the unbreakable 26-character email
            address forced the card 47px wider than a 320px screen instead of
            wrapping. Both rows are tappable links now — a phone number printed
            as plain text on a phone is a missed call. */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mt-12">
          <a
            href="tel:+919289121401"
            className="flex min-w-0 items-center gap-4 bg-[#faf7f2] rounded-2xl px-4 sm:px-6 py-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
              <Phone size={20} className="text-maroon" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-warm-gray">Call Admissions</p>
              <p className="font-semibold text-charcoal">+91-9289121401</p>
            </div>
          </a>
          <a
            href="mailto:admission@khaitanworld.com"
            className="flex min-w-0 items-center gap-4 bg-[#faf7f2] rounded-2xl px-4 sm:px-6 py-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
              <Mail size={20} className="text-maroon" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-warm-gray">Email Us</p>
              <p className="font-semibold text-charcoal">
                admission@khaitanworld.com
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
