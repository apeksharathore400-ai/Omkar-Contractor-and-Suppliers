"use client";

import React from "react";
import Link from "next/link";
import { initialJobOpenings } from "@/lib/supabase/mockDb";
import { useLanguage } from "@/lib/i18n/context";
import {
  HardHat,
  MapPin,
  Banknote,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export default function JobsPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <HardHat className="w-4 h-4 text-emerald-600" />
            {language === "hi" ? "कारखाना रोजगार अवसर" : "Factory Job Openings"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-4">
            {t.workerSection.jobsTitle}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            {t.workerSection.jobsSubtitle}
          </p>
        </div>

        {/* Ethical Recruitment Banner (Zero Fees) */}
        <div className="bg-emerald-950 text-emerald-100 rounded-2xl p-6 sm:p-8 mb-12 border border-emerald-800 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-extrabold text-white text-base sm:text-lg">
                  {language === "hi"
                    ? "शून्य भर्ती शुल्क नीति (100% निःशुल्क भर्ती)"
                    : "Strict Zero Recruitment Fee Policy - 100% Free Job Allocation"}
                </h3>
                <p className="text-emerald-200 text-xs sm:text-sm mt-1 leading-relaxed">
                  {language === "hi"
                    ? "एपेक्स मैनपावर किसी भी कर्मचारी या श्रमिक से नौकरी के नाम पर एक भी रुपया नहीं लेता। यदि कोई व्यक्ति पैसे मांगता है तो तुरंत हमें सूचित करें।"
                    : "Apex Manpower never charges any fee or deposit from workers. Direct bank salary, PF passbook, ESIC hospital card, and safety boots provided free of cost."}
                </p>
              </div>
            </div>
            <Link
              href="/register-worker"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm shrink-0 text-center"
            >
              {language === "hi" ? "अपना नाम दर्ज करें" : "Register with Us"}
            </Link>
          </div>
        </div>

        {/* Jobs List */}
        <div className="space-y-6 mb-16">
          {initialJobOpenings.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 hover:border-amber-400 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-industrial-950">
                      {job.title}
                    </h2>
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {job.category.replace("_", " ")}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {job.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-semibold text-emerald-700">
                      <Banknote className="w-3.5 h-3.5" />
                      {job.salary_range}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      {job.vacancies} Vacancies
                    </span>
                  </div>
                </div>

                <Link
                  href={`/register-worker?job=${encodeURIComponent(job.title)}`}
                  className="bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shrink-0 flex items-center justify-center gap-2"
                >
                  <span>{t.workerSection.applyNow}</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                {job.description}
              </p>

              <div className="bg-slate-50 rounded-xl p-4">
                <span className="text-xs font-bold text-slate-700 block mb-2">
                  Job Requirements & Benefits:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  {job.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
