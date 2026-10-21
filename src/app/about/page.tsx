"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/lib/i18n/context";
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  Users,
  HardHat,
  Factory,
  Scale,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            {language === "hi" ? "कंपनी परिचय" : "About Our Organization"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-4">
            {language === "hi"
              ? "विश्वसनीय औद्योगिक श्रम आपूर्ति में 14 वर्षों की उत्कृष्टता"
              : "14+ Years of Trust in Industrial Workforce Management"}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {siteConfig.business.description}
          </p>
        </div>

        {/* Company Background & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-industrial-950">
              {language === "hi" ? "हमारी पृष्ठभूमि एवं यात्रा" : "Our Journey & Industrial Footprint"}
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Founded in {siteConfig.business.foundedYear}, {siteConfig.business.name} began with a simple commitment: 
              to provide Indore and Madhya Pradesh&apos;s manufacturing sector with reliable, disciplined, and 100% statutorily compliant workforce solutions.
            </p>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Over the last decade, as Pithampur, Sanwer Road, and Dewas grew into prominent automobile and pharmaceutical hubs,
              we expanded our operations to supply over {siteConfig.business.workersSuppliedApprox.toLocaleString()}+ verified workers across {siteConfig.business.factoriesServed}+ active factories.
            </p>
            <div className="pt-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-industrial-900 text-amber-400 flex items-center justify-center font-bold">
                  <Scale className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-industrial-950">
                    {language === "hi" ? "श्रम कानूनों का पूर्ण सम्मान" : "Zero Legal Liability Guarantee"}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {language === "hi"
                      ? "मासिक पीएफ, ईएसआईसी और न्यूनतम वेतन चालान बिलिंग से पहले प्रस्तुत किए जाते हैं।"
                      : "Monthly PF, ESIC & wage proofs submitted to Principal Employer before invoicing."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
            <h3 className="text-xl font-bold text-industrial-950 border-b border-slate-100 pb-3">
              {language === "hi" ? "संस्थापक एवं नेतृत्व संदेश" : "Founder & Managing Director's Pledge"}
            </h3>
            <blockquote className="text-slate-600 italic text-sm leading-relaxed">
              &ldquo;In the manufacturing industry, missing even five operators can bring an entire automotive assembly line to a halt. We treat our clients&apos; production schedules as sacred, ensuring disciplined attendance, transparent payroll, and complete statutory peace of mind.&rdquo;
            </blockquote>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
              <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700">
                MD
              </div>
              <div>
                <div className="font-bold text-sm text-industrial-950">
                  Managing Director [REPLACE: Name]
                </div>
                <div className="text-xs text-slate-500">
                  {siteConfig.business.tradeName}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision & Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-industrial-950 mb-2">
              {language === "hi" ? "हमारा मिशन (Mission)" : "Our Mission"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To empower industrial plants with zero-downtime workforce deployment while ensuring fair compensation, dignifying safety, and prompt social security benefits for every worker.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Factory className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-industrial-950 mb-2">
              {language === "hi" ? "हमारा विजन (Vision)" : "Our Vision"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To be recognized as Madhya Pradesh&apos;s most compliant and technologically dependable contract labour supplier for tier-1 OEMs and heavy industries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-industrial-950 mb-2">
              {language === "hi" ? "सुरक्षा एवं कल्याण" : "Worker Safety & Welfare"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Strict zero-tolerance for safety violations. Every deployed worker is equipped with ISI-certified PPE, safety shoes, helmets, and mandatory safety protocol training.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-industrial-950 text-white p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-3xl font-bold">
              {language === "hi"
                ? "क्या आप अपनी फैक्टरी के लिए मानव संसाधन का विस्तार करना चाहते हैं?"
                : "Ready to streamline your factory staffing with zero compliance risk?"}
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Contact our industrial operations desk today.
            </p>
          </div>
          <Link
            href="/request-manpower"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl text-sm shrink-0 flex items-center gap-2"
          >
            <span>{t.nav.requestManpower}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
