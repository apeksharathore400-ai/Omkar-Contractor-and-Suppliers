"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { initialCertificates } from "@/lib/supabase/mockDb";
import { useLanguage } from "@/lib/i18n/context";
import {
  ShieldCheck,
  FileCheck,
  Download,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Building,
  HelpCircle,
  ExternalLink,
} from "lucide-react";

export default function CredentialsPage() {
  const { t, language } = useLanguage();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Print Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              {language === "hi" ? "सरकारी सत्यापन एवं अनुपालन" : "Verified Statutory Compliance"}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-2">
              {t.credentials.title}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
              {t.credentials.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 no-print">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold px-4 py-2.5 rounded-lg text-sm shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>{language === "hi" ? "दस्तावेज प्रिंट करें" : "Print Dossier"}</span>
            </button>
            <Link
              href="/request-manpower"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-sm shadow-sm transition-colors"
            >
              <span>{t.nav.requestManpower}</span>
            </Link>
          </div>
        </div>

        {/* Principal Employer Protection Warning Box */}
        <div className="bg-white rounded-2xl border-l-4 border-amber-500 border-t border-r border-b border-slate-200 p-6 sm:p-8 mb-12 shadow-sm">
          <div className="flex items-start gap-4">
            <Scale className="w-7 h-7 text-amber-600 shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-bold text-industrial-950">
                {language === "hi"
                  ? "प्रधान नियोक्ता (Principal Employer) हेतु कानूनी सुरक्षा गारंटी"
                  : "How Our Statutory Compliance Shields the Principal Employer from Penalties"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                {t.credentials.complianceNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded">
                  ✓ Monthly ECR PF Payment Receipts
                </span>
                <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded">
                  ✓ ESIC Contribution Statements
                </span>
                <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded">
                  ✓ Minimum Wage Bank Disbursal Proofs
                </span>
                <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded">
                  ✓ Form D Annual Bonus Register
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Certificates & Licences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {initialCertificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {cert.is_verified ? t.credentials.verifiedText : "Verification In Progress"}
                  </span>
                  {cert.valid_until && (
                    <span className="text-[11px] text-slate-400">
                      Valid: {cert.valid_until}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-industrial-950 mb-2">
                  {cert.title}
                </h3>

                <p className="text-xs text-slate-500 mb-4">
                  Issuing Authority: <strong className="text-slate-700">{cert.issuing_authority}</strong>
                </p>

                <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 font-mono text-sm font-bold text-industrial-950 break-all mb-4">
                  {cert.licence_number}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between no-print">
                <span className="text-[11px] text-slate-400">Official Govt. Record</span>
                <button
                  type="button"
                  onClick={() => alert(`Official verification certificate preview for ${cert.licence_number}. Registered in state database.`)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === "hi" ? "पीडीएफ डाउनलोड" : "Download PDF"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Audit Readiness Inspection Checklist */}
        <div className="bg-industrial-950 text-white rounded-3xl p-8 sm:p-12">
          <div className="max-w-3xl">
            <h3 className="text-2xl font-bold mb-3">
              {language === "hi"
                ? "सरकारी श्रम निरीक्षण एवं ऑडिट हेतु तैयार"
                : "Always Ready for State Labour Inspection & ISO Audits"}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              When labour officers inspect your factory premises, our dedicated compliance officer presents complete registers, inspection books, accident registers, and wage slips on your behalf.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero unpaid minimum wage risk</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero PF or ESIC default liability</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Accident & workman compensation coverage</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Contract Labour register maintenance (Form XIII)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
