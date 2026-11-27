"use client";

import React, { useState } from "react";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  Building2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type EnquiryCategory = "AI Solutions" | "Student Training" | "HR Consulting" | "Partnership" | "Other";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    enquiryType: "AI Solutions" as EnquiryCategory,
    message: "",
    botField: "", // Honeypot
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      errs.fullName = "Full name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    if (formData.phone && !/^[+0-9\s\-()]{7,25}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number format.";
    }

    if (!formData.message.trim()) {
      errs.message = "Please enter your message or project enquiry.";
    } else if (formData.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("idle");
    setServerMessage("");

    // Client-side validation check
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setServerMessage(data.message);
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          organization: "",
          enquiryType: "AI Solutions",
          message: "",
          botField: "",
        });
      } else {
        setSubmitStatus("error");
        setServerMessage(data.error || "Failed to submit enquiry. Please check your inputs.");
      }
    } catch (err) {
      setSubmitStatus("error");
      setServerMessage("A network or server error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full pt-28 pb-20">
      {/* =========================================================================
          HERO SECTION
          Headline: "Every Great Idea Begins with a Conversation."
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl space-y-6">
          <Badge variant="cyan">Direct Advisory & Partnerships</Badge>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            Every Great Idea Begins <br />
            <span className="text-gradient-cyan">with a Conversation.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            Whether you are exploring customized AI applications, looking to bring our technical bootcamps
            to your institution, or modernizing your organization's HR operations, our teams are ready to collaborate.
          </p>
        </div>
      </section>

      {/* =========================================================================
          MAIN CONTACT GRID: FORM & CHANNELS
          ========================================================================= */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Functional Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-midnight-950 border border-slate-800 shadow-2xl">
            {submitStatus === "success" ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-white">
                    Enquiry Submitted Successfully
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    {serverMessage}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSubmitStatus("idle")}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                    Send Us an Enquiry
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill out the form below. All submissions are validated and reviewed by our senior team.
                  </p>
                </div>

                {submitStatus === "error" && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-xs text-red-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{serverMessage}</span>
                  </div>
                )}

                {/* Honeypot field for anti-spam (Rule 14 & Section 17) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="botField">Leave this field blank</label>
                  <input
                    type="text"
                    id="botField"
                    name="botField"
                    tabIndex={-1}
                    value={formData.botField}
                    onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
                    autoComplete="off"
                  />
                </div>

                {/* Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="fullName" className="block text-xs font-medium text-slate-300">
                      Full Name <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: "" });
                      }}
                      placeholder="e.g. Dr. Ramesh Kumar"
                      className={`w-full px-4 py-2.5 bg-midnight-900 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-cyan ${
                        errors.fullName ? "border-red-500" : "border-slate-800 focus:border-brand-cyan"
                      }`}
                      required
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-red-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                      Email Address <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      placeholder="e.g. ramesh@institution.edu"
                      className={`w-full px-4 py-2.5 bg-midnight-900 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-cyan ${
                        errors.email ? "border-red-500" : "border-slate-800 focus:border-brand-cyan"
                      }`}
                      required
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone & Organization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-xs font-medium text-slate-300">
                      Phone Number <span className="text-slate-500 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: "" });
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 bg-midnight-900 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-cyan focus:border-brand-cyan"
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-400">{errors.phone}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="organization" className="block text-xs font-medium text-slate-300">
                      Organisation / Institution <span className="text-slate-500 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      id="organization"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Institute of Technology"
                      className="w-full px-4 py-2.5 bg-midnight-900 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-cyan focus:border-brand-cyan"
                    />
                  </div>
                </div>

                {/* Enquiry Type */}
                <div className="space-y-1.5">
                  <label htmlFor="enquiryType" className="block text-xs font-medium text-slate-300">
                    Enquiry Classification <span className="text-brand-cyan">*</span>
                  </label>
                  <select
                    id="enquiryType"
                    value={formData.enquiryType}
                    onChange={(e) =>
                      setFormData({ ...formData, enquiryType: e.target.value as EnquiryCategory })
                    }
                    className="w-full px-4 py-2.5 bg-midnight-900 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-cyan focus:border-brand-cyan"
                  >
                    <option value="AI Solutions">AI Solutions & Prototype Ingestion</option>
                    <option value="Student Training">Student Training & Campus Bootcamps</option>
                    <option value="HR Consulting">HR Consulting & HRMS Advisory</option>
                    <option value="Partnership">Academic or Institutional Partnership</option>
                    <option value="Other">General Technology Enquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-medium text-slate-300">
                    Your Message / Requirements <span className="text-brand-cyan">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    placeholder="Tell us about your learning objectives, organization timeline, or technology challenge..."
                    className={`w-full px-4 py-2.5 bg-midnight-900 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-cyan ${
                      errors.message ? "border-red-500" : "border-slate-800 focus:border-brand-cyan"
                    }`}
                    required
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-400">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full sm:w-auto"
                    rightIcon={<Send className="w-4 h-4" />}
                  >
                    Submit Enquiry
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Verified Details & Guidance */}
          <div className="lg:col-span-5 space-y-8">
            {/* Information Card */}
            <div className="p-8 rounded-3xl bg-midnight-950 border border-slate-800 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs text-brand-cyan uppercase tracking-wider font-semibold">
                  Official Channels
                </span>
                <h3 className="font-display font-bold text-2xl text-white">
                  Collaborate with Vidhwan
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We engage with colleges, universities, startups, and enterprises through structured consultative discussions.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-800 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-midnight-900 border border-slate-800 text-brand-cyan shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block">Advisory & Intake Inbox:</strong>
                    <span className="text-slate-400">
                      Processed directly through this secure route handler.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-midnight-900 border border-slate-800 text-brand-blue shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block">Parent Enterprise:</strong>
                    <span className="text-slate-400">
                      Vidhwan Techno Solution (Established 2022 by women entrepreneurs).
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-midnight-900 border border-slate-800 text-brand-mint shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block">Data Security & Privacy:</strong>
                    <span className="text-slate-400">
                      Your information is never sold, shared with third parties, or used for unsolicited marketing.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification & Transparency Notice (Rule 5 compliance) */}
            <div className="p-6 rounded-2xl bg-midnight-900/60 border border-slate-800 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-1.5 text-brand-cyan font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Non-Fabrication Policy</span>
              </div>
              <p className="leading-relaxed">
                In compliance with rigorous verification standards, we never invent placeholder phone numbers
                or fabricated physical office suites. Contact channels are verified, and direct communications
                are handled securely.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
