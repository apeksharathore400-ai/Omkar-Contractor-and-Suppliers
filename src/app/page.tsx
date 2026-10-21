"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/lib/i18n/context";
import { initialServices, initialClients } from "@/lib/supabase/mockDb";
import {
  ShieldCheck,
  CheckCircle2,
  Users,
  Building2,
  Clock,
  ArrowRight,
  HardHat,
  FileText,
  BadgeAlert,
  Award,
  Sparkles,
  PhoneCall,
  Briefcase,
  ChevronRight,
} from "lucide-react";

export default function HomePage() {
  const { t, language } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-b from-industrial-950 via-industrial-900 to-slate-900 text-white overflow-hidden py-20 lg:py-28 border-b-4 border-amber-500">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {/* Government Verified Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t.hero.badge}</span>
              <span className="text-emerald-500 font-normal">|</span>
              <span className="font-mono text-emerald-200">CLRA: {siteConfig.credentials.labourLicenceNo}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight sm:leading-none mb-6">
              {t.hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed mb-8">
              {t.hero.subtitle}
            </p>

            {/* High-Conversion CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/request-manpower"
                className="inline-flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl text-base transition-all transform hover:-translate-y-0.5"
              >
                <Briefcase className="w-5 h-5 text-slate-950" />
                <span>{t.hero.requestCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/credentials"
                className="inline-flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold px-6 py-4 rounded-xl text-base transition-colors"
              >
                <FileText className="w-5 h-5 text-amber-400" />
                <span>{t.hero.credentialsCta}</span>
              </Link>
            </div>

            {/* Direct Plant Head Hotline */}
            <div className="mt-8 flex items-center gap-3 text-xs sm:text-sm text-slate-400">
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>
                {language === "hi"
                  ? "तात्कालिक आवश्यकता हेतु सीधा संपर्क करें:"
                  : "Urgent factory requirement? Speak to Operations directly:"}{" "}
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-amber-400 font-bold hover:underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Numbers & Metrics Strip */}
      <section className="bg-white border-b border-slate-200 shadow-sm relative z-10 -mt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900">
                {siteConfig.business.yearsExperience}+
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                {t.stats.yearsExp}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900">
                {siteConfig.business.workersSuppliedApprox.toLocaleString()}+
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                {t.stats.workersSupplied}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900">
                {siteConfig.business.factoriesServed}+
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                {t.stats.factoriesServed}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-600">
                100%
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                {t.stats.complianceRate}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Statutory Verification & Credential Highlights */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              {language === "hi" ? "कानूनी सुरक्षा" : "Zero Legal Liability"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-industrial-950 mt-3 mb-4">
              {t.credentials.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {t.credentials.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">CLRA LICENCE</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3" /> {t.credentials.verifiedText}
                </span>
              </div>
              <div className="font-mono font-bold text-base text-industrial-950 mb-2">
                {siteConfig.credentials.labourLicenceNo}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Govt. of Maharashtra Labour Commissionerate contractor licence under Section 12(1).
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">GSTIN</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3" /> {t.credentials.verifiedText}
                </span>
              </div>
              <div className="font-mono font-bold text-base text-industrial-950 mb-2">
                {siteConfig.credentials.gstNo}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                100% GST input tax credit (ITC) compliant with regular GSTR-1 & GSTR-3B filings.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">EPFO CODE</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3" /> {t.credentials.verifiedText}
                </span>
              </div>
              <div className="font-mono font-bold text-base text-industrial-950 mb-2">
                {siteConfig.credentials.pfCode}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Independent EPFO establishment code with monthly Electronic Challan cum Return (ECR).
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">ESIC SUB-CODE</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3" /> {t.credentials.verifiedText}
                </span>
              </div>
              <div className="font-mono font-bold text-base text-industrial-950 mb-2">
                {siteConfig.credentials.esicCode}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Complete health insurance cover for workers, insulating principal employer from claims.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/credentials"
              className="inline-flex items-center gap-2 text-sm font-bold text-industrial-900 hover:text-amber-600 underline underline-offset-4"
            >
              <span>{language === "hi" ? "सभी सरकारी लाइसेंस और प्रमाणपत्र विवरण देखें →" : "View complete statutory documents and verification proofs →"}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Core Services Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                {language === "hi" ? "कार्यबल श्रेणियां" : "Manpower Categories"}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-industrial-950 mt-3 mb-2">
                {t.services.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {t.services.subtitle}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-industrial-900 hover:text-amber-600 shrink-0"
            >
              <span>{language === "hi" ? "सभी 6 श्रेणियां देखें" : "View All 6 Categories"}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initialServices.map((service) => (
              <div
                key={service.id}
                className="group p-6 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-slate-200 text-slate-700">
                      {service.badge_label}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {service.compliance_tags[0]}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-industrial-950 mb-3 group-hover:text-amber-600 transition-colors">
                    {language === "hi" ? service.title_hi : service.title_en}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {language === "hi" ? service.description_hi : service.description_en}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1 text-[11px] text-slate-500">
                    {service.compliance_tags.slice(1).map((tag, idx) => (
                      <span key={idx} className="bg-slate-200/70 px-1.5 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/request-manpower?category=${service.category}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700"
                  >
                    <span>{language === "hi" ? "मांगें" : "Request"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trust Pillars: Why Industrial Plant Heads Rely On Us */}
      <section className="py-20 bg-industrial-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800">
              {language === "hi" ? "विश्वसनीयता के मानक" : "Industrial Standards"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 mb-4">
              {t.trustPillars.title}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              {t.trustPillars.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteConfig.keyPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-industrial-900/80 p-6 rounded-2xl border border-industrial-800 hover:border-amber-500/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-base mb-4 border border-amber-500/20">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {language === "hi" ? pillar.titleHi : pillar.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {language === "hi" ? pillar.descHi : pillar.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Client Feedback & Factory Endorsement */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-industrial-950 mb-3">
              {language === "hi"
                ? "हमारे औद्योगिक ग्राहकों का अनुभव"
                : "Trusted by Leading Manufacturing Units"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {language === "hi"
                ? "पुणे और चाकण औद्योगिक क्षेत्र के प्लांट प्रमुखों द्वारा सत्यापित प्रदर्शन"
                : "Verified feedback from Plant Heads, Factory Managers & HR Leaders."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initialClients.map((client) => (
              <div
                key={client.id}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                      {client.industry}
                    </span>
                    <span className="text-xs text-slate-400">{client.location}</span>
                  </div>
                  <blockquote className="text-slate-700 text-xs sm:text-sm leading-relaxed italic mb-6">
                    &ldquo;{client.testimonial_quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="font-bold text-sm text-industrial-950">
                    {client.testimonial_author}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    {client.testimonial_designation}
                  </div>
                  <div className="text-xs font-semibold text-industrial-800 mt-1">
                    {client.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. High-Impact CTA Requisition Banner */}
      <section className="py-16 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-slate-950 text-amber-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === "hi"
                  ? "4 घंटे में प्रस्ताव प्राप्त करें"
                  : "Same-Day Deployment Assessment"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              {language === "hi"
                ? "क्या आपकी फैक्टरी को कुशल या सामान्य श्रमिकों की आवश्यकता है?"
                : "Need Verified Industrial Manpower for Your Production Line?"}
            </h2>
            <p className="text-slate-900 text-sm sm:text-base font-medium mt-2 max-w-2xl">
              {language === "hi"
                ? "तुरंत अपनी मांग दर्ज करें। हमारे संचालन निदेशक पूरी अनुपालन सूची के साथ आपसे संपर्क करेंगे।"
                : "Submit your requirement in 2 minutes. Receive competitive wage structures, compliance dossiers, and deployment timelines."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <Link
              href="/request-manpower"
              className="w-full sm:w-auto text-center bg-slate-950 hover:bg-slate-900 text-white font-extrabold px-8 py-4 rounded-xl shadow-xl text-base transition-all"
            >
              {t.nav.requestManpower} →
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="w-full sm:w-auto text-center bg-white/90 hover:bg-white text-slate-950 font-bold px-6 py-4 rounded-xl text-base transition-colors"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* 8. Worker Recruitment & DPDP Compliance Strip */}
      <section className="py-8 bg-industrial-900 text-slate-300 text-xs border-t border-industrial-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <HardHat className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {language === "hi"
                ? "श्रमिकों के लिए: हमारे साथ कोई भर्ती शुल्क नहीं लिया जाता। समय पर वेतन, ईएसआईसी और पीएफ की गारंटी।"
                : "For Factory Workers: Zero recruitment fees. Direct on-time wages, PF passbook, ESIC medical benefits, and free PPE."}
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/jobs"
              className="font-bold text-amber-400 hover:text-amber-300 underline underline-offset-2"
            >
              {language === "hi" ? "रोजगार रिक्तियां देखें" : "View Job Openings"}
            </Link>
            <span>•</span>
            <Link
              href="/register-worker"
              className="font-bold text-white hover:text-amber-400 underline underline-offset-2"
            >
              {language === "hi" ? "श्रमिक ऑनलाइन फॉर्म" : "Worker Registration"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
