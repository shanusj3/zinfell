"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { contactContent } from "@/data/siteContent";
import { countryCodes } from "@/data/countryCodes";
import SectionEyebrow from "@/app/components/SectionEyebrow";
import { Mail, Globe2, Clock, CheckCircle2, ChevronRight } from "lucide-react";

export default function ContactClient() {
  const [state, handleSubmit] = useForm("mgakbnyq");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "India (+91)",
    phone: "",
    company: "",
    goals: "",
  });

  return (
    <main className="relative min-h-screen bg-[#FDFCFC] text-black pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-start">
          
          {/* Left Column: Hero Narrative + Direct Contact Details (Order 2 on mobile, Order 1 on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-8 lg:sticky lg:top-32">
            <div>
              <SectionEyebrow align="start">
                {contactContent.hero.badge}
              </SectionEyebrow>
              <h1
                id="contact-heading"
                className="text-3xl font-normal leading-[1.18] tracking-tight text-[#1f1f1f] sm:text-4xl lg:text-[2.65rem] xl:text-[2.75rem]"
              >
                {contactContent.hero.headline}
              </h1>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#3d3d3d] font-normal">
                {contactContent.hero.subheadline}
              </p>
            </div>

            {/* Direct Contact Details Card */}
            <div className="rounded-3xl bg-[#F5F3F1] p-6 sm:p-8 space-y-5 border border-black/5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500 font-semibold block">
                DIRECT CONTACT DETAILS
              </span>

              <div className="space-y-4 text-xs sm:text-[14px] text-black/80 font-normal">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-black font-medium">Email</strong>
                    <a
                      href={`mailto:${contactContent.details.email}`}
                      className="text-black underline underline-offset-2"
                    >
                      {contactContent.details.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe2 className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-black font-medium">Availability</strong>
                    <span>{contactContent.details.availability}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-black font-medium">Response Time</strong>
                    <span>{contactContent.details.responseTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Architecture Call Highlight */}
            <div className="rounded-3xl bg-white p-6 sm:p-8 border border-black/5 space-y-2">
              <h3 className="text-base font-medium text-black">
                15-Minute Technical Exploration
              </h3>
              <p className="text-xs sm:text-[13.5px] text-black/70 leading-relaxed font-normal">
                Speak directly with an AI engineer to review your existing stack, data privacy requirements, and deployment goals with zero sales friction.
              </p>
            </div>
          </div>

          {/* Right Column: Inquiry Form (Order 1 on mobile to prioritize the form, Order 2 on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 sm:p-9 lg:p-11 text-black border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              {state.succeeded ? (
                <div className="text-center py-12 sm:py-16 space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">
                    <CheckCircle2 className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-normal text-black">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. An AI engineer will review your workflows and reply within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  {/* Form Header */}
                  <div className="pb-1 sm:pb-2">
                    <h2 className="text-2xl sm:text-[1.75rem] font-medium tracking-tight text-[#222222]">
                      Let&apos;s start with you
                    </h2>
                  </div>

                  {/* Row 1: First Name & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-xs sm:text-[13px] font-medium text-[#2D2D2D] mb-1.5"
                      >
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        placeholder="Alex"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full rounded-xl sm:rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm sm:text-[15px] text-black placeholder:text-black/35 focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                      <ValidationError prefix="First Name" field="firstName" errors={state.errors} className="mt-1 text-xs text-red-500" />
                    </div>

                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-xs sm:text-[13px] font-medium text-[#2D2D2D] mb-1.5"
                      >
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        placeholder="Reynolds"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full rounded-xl sm:rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm sm:text-[15px] text-black placeholder:text-black/35 focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                      <ValidationError prefix="Last Name" field="lastName" errors={state.errors} className="mt-1 text-xs text-red-500" />
                    </div>
                  </div>

                  {/* Row 2: Work Email & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs sm:text-[13px] font-medium text-[#2D2D2D] mb-1.5"
                      >
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl sm:rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm sm:text-[15px] text-black placeholder:text-black/35 focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                      <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-xs text-red-500" />
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs sm:text-[13px] font-medium text-[#2D2D2D] mb-1.5"
                      >
                        Company <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        required
                        placeholder="Acme Corp"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-xl sm:rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm sm:text-[15px] text-black placeholder:text-black/35 focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                      <ValidationError prefix="Company" field="company" errors={state.errors} className="mt-1 text-xs text-red-500" />
                    </div>
                  </div>

                  {/* Row 3: Country Code & Phone Number (Generous width so country is fully visible) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="countryCode"
                        className="block text-xs sm:text-[13px] font-medium text-[#2D2D2D] mb-1.5"
                      >
                        Country code
                      </label>
                      <div className="relative">
                        <select
                          id="countryCode"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                          className="w-full appearance-none rounded-xl sm:rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm sm:text-[15px] text-black focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors pr-9 cursor-pointer truncate"
                        >
                          {countryCodes.map((c) => (
                            <option key={`${c.name}-${c.dialCode}`} value={c.label}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-black/50">
                          <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs sm:text-[13px] font-medium text-[#2D2D2D] mb-1.5"
                      >
                        Phone number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl sm:rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm sm:text-[15px] text-black placeholder:text-black/35 focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                      <ValidationError prefix="Phone" field="phone" errors={state.errors} className="mt-1 text-xs text-red-500" />
                    </div>
                  </div>

                  {/* Row 4: Tell us about your goals or workflows (Instead of Role / Title) */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs sm:text-[13px] font-medium text-[#2D2D2D] mb-1.5"
                    >
                      Tell us about your goals or workflows <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="CEO, VP Product, CTO, Engineering Lead — tell us about what you want to build, current operational friction, or timeline..."
                      value={formData.goals}
                      onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                      className="w-full rounded-xl sm:rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm sm:text-[15px] text-black placeholder:text-black/35 focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors resize-none"
                    />
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-xs text-red-500" />
                  </div>

                  {/* Submit Button (Bottom Right "Submit") */}
                  <div className="flex justify-end pt-2 sm:pt-3">
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#18191f] hover:bg-black px-8 py-3.5 text-sm sm:text-[15px] font-medium text-white shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
                      style={{ color: "#ffffff" }}
                    >
                      <span style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}>
                        {state.submitting ? "Submitting..." : "Submit"}
                      </span>
                      <ChevronRight className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
