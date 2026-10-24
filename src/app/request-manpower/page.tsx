"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/config/siteConfig";
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Building2,
  Clock,
  Phone,
  ArrowRight,
  FileText,
  Lock,
} from "lucide-react";

function RequestManpowerForm() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const preselectedCategory = searchParams.get("category") || "loading";

  const [formData, setFormData] = useState({
    company_name: "",
    contact_person: "",
    phone: "",
    email: "",
    worker_category: preselectedCategory,
    worker_count: "15",
    factory_location: "",
    duration_type: "Annual Contract / Long-term Deployment",
    tentative_start_date: "",
    notes: "",
    consent_given: true,
    _hp_company_website: "", // Honeypot field
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<{
    referenceId: string;
    submittedAt: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setFormData((prev) => ({ ...prev, worker_category: preselectedCategory }));
    }
  }, [preselectedCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.consent_given) {
      setError("Please check the consent box to proceed.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/manpower-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please check form fields.");
      }

      setSuccessResult({
        referenceId: data.referenceId,
        submittedAt: new Date().toLocaleTimeString(),
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please call our hotline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5" />
            {language === "hi" ? "त्वरित स्टाफिंग मांग" : "Direct Factory Requisition"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-3">
            {t.forms.requestTitle}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            {t.forms.requestSubtitle}
          </p>
        </div>

        {/* Success View */}
        {successResult ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Requisition Confirmed
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-industrial-950">
                {t.forms.successTitle}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto">
                {t.forms.successMessage}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-md mx-auto text-left space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-2">
                <span className="text-slate-500">Requisition Reference ID:</span>
                <span className="font-mono font-bold text-sm text-industrial-950">
                  {successResult.referenceId}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-2">
                <span className="text-slate-500">Company:</span>
                <span className="font-semibold text-slate-800">{formData.company_name}</span>
              </div>
              <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-2">
                <span className="text-slate-500">Category & Count:</span>
                <span className="font-semibold text-slate-800">
                  {formData.worker_count} Workers ({formData.worker_category})
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Target Start Date:</span>
                <span className="font-semibold text-slate-800">
                  {formData.tentative_start_date || "Immediate"}
                </span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="w-full sm:w-auto bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Back to Home
              </Link>
              <button
                type="button"
                onClick={() => setSuccessResult(null)}
                className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          /* Form Container */
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10">
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Invisible Honeypot Field for Spam Protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="_hp_company_website">Do not fill this field</label>
                <input
                  type="text"
                  id="_hp_company_website"
                  name="_hp_company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData._hp_company_website}
                  onChange={(e) =>
                    setFormData({ ...formData, _hp_company_website: e.target.value })
                  }
                />
              </div>

              {/* 1. Company & Contact Person */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.companyName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company_name}
                    onChange={(e) =>
                      setFormData({ ...formData, company_name: e.target.value })
                    }
                    placeholder={t.forms.companyNamePlaceholder}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.contactPerson} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact_person}
                    onChange={(e) =>
                      setFormData({ ...formData, contact_person: e.target.value })
                    }
                    placeholder={t.forms.contactPersonPlaceholder}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>
              </div>

              {/* 2. Phone & Corporate Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={t.forms.phonePlaceholder}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.forms.emailPlaceholder}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>
              </div>

              {/* 3. Worker Category & Headcount */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.workerCategory} *
                  </label>
                  <select
                    value={formData.worker_category}
                    onChange={(e) =>
                      setFormData({ ...formData, worker_category: e.target.value })
                    }
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                  >
                    <option value="loading">{language === "hi" ? "लोडिंग (Loading)" : "Loading"}</option>
                    <option value="production">{language === "hi" ? "प्रोडक्शन (Production)" : "Production"}</option>
                    <option value="unloading">{language === "hi" ? "अनलोडिंग (Unloading)" : "Unloading"}</option>
                    <option value="packing">{language === "hi" ? "पैकिंग (Packing)" : "Packing"}</option>
                    <option value="shifting">{language === "hi" ? "शिफ्टिंग (Shifting)" : "Shifting"}</option>
                    <option value="all_type_labour">{language === "hi" ? "ऑल टाइप लेबर (All Type Labour)" : "All Type Labour"}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.workerCount} *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="2000"
                    required
                    value={formData.worker_count}
                    onChange={(e) =>
                      setFormData({ ...formData, worker_count: e.target.value })
                    }
                    placeholder={t.forms.workerCountPlaceholder}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>
              </div>

              {/* 4. Factory Location & Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.factoryLocation} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.factory_location}
                    onChange={(e) =>
                      setFormData({ ...formData, factory_location: e.target.value })
                    }
                    placeholder={t.forms.factoryLocationPlaceholder}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.durationType} *
                  </label>
                  <select
                    value={formData.duration_type}
                    onChange={(e) =>
                      setFormData({ ...formData, duration_type: e.target.value })
                    }
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                  >
                    <option value="Annual Contract / Long-term Deployment">
                      {t.forms.durationLong}
                    </option>
                    <option value="Medium-term (3 - 12 Months)">
                      {t.forms.durationMedium}
                    </option>
                    <option value="Short-term / Seasonal (1 - 3 Months)">
                      {t.forms.durationTemporary}
                    </option>
                    <option value="Turnkey / Project-based">
                      {t.forms.durationTurnkey}
                    </option>
                  </select>
                </div>
              </div>

              {/* 5. Start Date & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.startDate} *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.tentative_start_date}
                    onChange={(e) =>
                      setFormData({ ...formData, tentative_start_date: e.target.value })
                    }
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.notes}
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={t.forms.notesPlaceholder}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>
              </div>

              {/* Statutory Privacy & Consent Checkbox (DPDP Act) */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.consent_given}
                    onChange={(e) =>
                      setFormData({ ...formData, consent_given: e.target.checked })
                    }
                    className="mt-1 w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    {t.forms.consent}{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      className="text-amber-600 font-bold underline"
                    >
                      Read DPDP Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-400 active:bg-amber-600 disabled:opacity-50 text-slate-950 font-black py-4 px-8 rounded-xl shadow-lg hover:shadow-xl text-base transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span>{t.forms.submitting}</span>
                ) : (
                  <>
                    <span>{t.forms.submitButton}</span>
                    <ArrowRight className="w-5 h-5 text-slate-950" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RequestManpowerPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading form...</div>}>
      <RequestManpowerForm />
    </Suspense>
  );
}
