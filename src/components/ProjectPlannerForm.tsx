"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Clock, Globe, Lock, Send } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";

interface ProjectPlannerFormProps {
  showHeader?: boolean;
  defaultProjectType?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ProjectPlannerForm({
  showHeader = true,
  defaultProjectType = "Custom Software Development",
}: ProjectPlannerFormProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [inquiryStarted, setInquiryStarted] = useState(false);

  const initialFormState = {
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: defaultProjectType,
    description: "",
    website: "",
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleFieldFocus = () => {
    if (!inquiryStarted) {
      setInquiryStarted(true);
      trackConversionEvent({
        event: "project_inquiry_start",
        location: showHeader ? "homepage" : "contact_page",
      });
    }
  };

  const handleResetForm = () => {
    setFormData(initialFormState);
    setErrorMessage(null);
    setFormSubmitted(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedDesc = formData.description.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid work email address.");
      return;
    }

    if (trimmedDesc.length < 15) {
      setErrorMessage(
        "Please share a short overview of your project requirements (at least 15 characters)."
      );
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          name: trimmedName,
          email: trimmedEmail,
          company: formData.company.trim(),
          phone: formData.phone.trim(),
          description: trimmedDesc,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !result?.success) {
        const msg =
          result?.message ||
          "We could not record your inquiry right now. Please check your details and try again.";
        setErrorMessage(msg);
        trackConversionEvent({
          event: "project_inquiry_error",
          projectType: formData.projectType,
        });
        return;
      }

      setFormSubmitted(true);
      trackConversionEvent({
        event: "project_inquiry_submit",
        projectType: formData.projectType,
      });
    } catch {
      setErrorMessage(
        "A network error occurred while sending your inquiry. Please verify your connection and try again."
      );
      trackConversionEvent({
        event: "project_inquiry_error",
        projectType: formData.projectType,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="project-planner" className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {showHeader && (
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              Start Your Project
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Discuss Your Software Requirements
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Share what you are building, modernizing, or automating. Our engineering team reviews every brief personally and replies with practical architecture options and next steps.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Practical Consultation Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
              <h3 className="text-xl font-bold text-slate-900">
                What Happens After You Submit
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-semibold">
                      Direct Engineering Review
                    </strong>
                    <span>
                      Your brief is reviewed by engineers who build production web, mobile, and SaaS systems—not a scripted sales desk.
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-semibold">
                      Clear Scope &amp; Stack Guidance
                    </strong>
                    <span>
                      We evaluate core workflows, suggest a realistic milestone plan, and confirm technical fit candidly.
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Lock className="h-5 w-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-semibold">
                      Confidentiality &amp; 100% IP Ownership
                    </strong>
                    <span>
                      Mutual NDA available prior to detailed technical discovery, with full source code ownership on every engagement.
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5 space-y-2.5 text-xs text-slate-700">
                <div className="flex items-center space-x-2.5">
                  <Clock className="h-4 w-4 text-sky-700 shrink-0" />
                  <span>Typical response: within 1–2 business days (Mon–Fri)</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Globe className="h-4 w-4 text-sky-700 shrink-0" />
                  <span>Based in Maharashtra, India · Collaborating across US, UK, EU, UAE &amp; APAC</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              {formSubmitted ? (
                <div className="text-center py-10 space-y-4" role="status" aria-live="polite">
                  <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Project Inquiry Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your inquiry for{" "}
                    <strong className="text-slate-900">{formData.projectType}</strong> has been recorded. Our engineering team will review your requirements and respond within 1–2 business days.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-300 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-2.5"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Honeypot anti-spam field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-url">Website</label>
                    <input
                      id="website-url"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="full-name" className="block text-xs text-slate-700 font-semibold">
                        Your Full Name *
                      </label>
                      <input
                        id="full-name"
                        name="name"
                        type="text"
                        required
                        maxLength={120}
                        placeholder="Enter your full name"
                        value={formData.name}
                        onFocus={handleFieldFocus}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="company-name" className="block text-xs text-slate-700 font-semibold">
                        Company / Organization
                      </label>
                      <input
                        id="company-name"
                        name="company"
                        type="text"
                        maxLength={120}
                        placeholder="Enter your company or organization name"
                        value={formData.company}
                        onFocus={handleFieldFocus}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="work-email" className="block text-xs text-slate-700 font-semibold">
                        Work Email Address *
                      </label>
                      <input
                        id="work-email"
                        name="email"
                        type="email"
                        required
                        maxLength={180}
                        placeholder="Enter your work email address"
                        value={formData.email}
                        onFocus={handleFieldFocus}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone-number" className="block text-xs text-slate-700 font-semibold">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="phone-number"
                        name="phone"
                        type="tel"
                        maxLength={40}
                        placeholder="Include country code if outside India"
                        value={formData.phone}
                        onFocus={handleFieldFocus}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="project-type" className="block text-xs text-slate-700 font-semibold">
                      Project Type *
                    </label>
                    <select
                      id="project-type"
                      name="projectType"
                      value={formData.projectType}
                      onFocus={handleFieldFocus}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white transition-colors"
                    >
                      <option value="Custom Software Development">Custom Software Development</option>
                      <option value="Mobile App Development">Mobile App Development (React Native)</option>
                      <option value="Web Application Development">Web Application Development</option>
                      <option value="SaaS Product Development">SaaS Product Development</option>
                      <option value="MVP Development">MVP Development</option>
                      <option value="Enterprise Software Development">Enterprise Software Development</option>
                      <option value="Software Modernization">Legacy Software Modernization</option>
                      <option value="API & System Integration">API &amp; System Integration</option>
                      <option value="Talentgate Early Access / Product Inquiry">
                        Talentgate / Neojan Product Inquiry
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="project-description" className="block text-xs text-slate-700 font-semibold">
                      Project Overview &amp; Objectives *
                    </label>
                    <textarea
                      id="project-description"
                      name="description"
                      required
                      rows={4}
                      maxLength={5000}
                      placeholder="Describe what you want to build, key workflows, target users, or systems you need to integrate..."
                      value={formData.description}
                      onFocus={handleFieldFocus}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-700 focus:bg-white transition-colors"
                    />
                  </div>

                  <p className="text-[11px] text-slate-500">
                    By submitting this form, you agree that Dhruvi Software Solutions may use these details solely to respond to your project inquiry.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-sky-700 hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <span className="flex items-center space-x-2">
                        <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Submitting Inquiry...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Project Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
