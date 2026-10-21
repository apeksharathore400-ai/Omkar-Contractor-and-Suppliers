"use client";

import React, { useState } from "react";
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
  UserCheck,
  Sparkles,
} from "lucide-react";

export default function JobsPage() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"all" | "male" | "female">("all");

  const maleJobs = initialJobOpenings.filter((j) => j.gender_preference === "male");
  const femaleJobs = initialJobOpenings.filter((j) => j.gender_preference === "female");

  const displayedJobs =
    activeTab === "all"
      ? initialJobOpenings
      : activeTab === "male"
      ? maleJobs
      : femaleJobs;

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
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
        <div className="bg-emerald-950 text-emerald-100 rounded-2xl p-6 sm:p-8 mb-10 border border-emerald-800 shadow-md">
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
                    ? "ओमकार कॉन्ट्रैक्टर एंड सप्लायर्स किसी भी कर्मचारी या श्रमिक से नौकरी के नाम पर एक भी रुपया नहीं लेता। प्रत्यक्ष बैंक खाता वेतन, PF पासबुक एवं ESIC अस्पताल कार्ड निःशुल्क उपलब्ध कराए जाते हैं।"
                    : "Omkar Contractor & Suppliers never charges any fee or deposit from workers. Direct bank salary, PF passbook, ESIC hospital card, and safety boots provided free of cost."}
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

        {/* Male / Female Segment Filter Tabs */}
        <div className="bg-white p-2 sm:p-3 rounded-2xl border border-slate-200 shadow-sm mb-10 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === "all"
                ? "bg-industrial-950 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Users className="w-4 h-4 text-amber-400" />
            <span>All Openings ({initialJobOpenings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("male")}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === "male"
                ? "bg-blue-700 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <UserCheck className="w-4 h-4 text-blue-300" />
            <span>Male Openings (पुरुष कार्यबल) ({maleJobs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("female")}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === "female"
                ? "bg-pink-700 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Sparkles className="w-4 h-4 text-pink-300" />
            <span>Female Openings (महिला कार्यबल) ({femaleJobs.length})</span>
          </button>
        </div>

        {/* Section Notice regarding upcoming pricings */}
        <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            <span>
              <strong>Note:</strong> Detailed factory contract pricing & wage structures are updated directly by management.
            </span>
          </div>
          <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-amber-200">
            Pricings Available On Demand
          </span>
        </div>

        {/* Jobs List Grid */}
        <div className="space-y-6 mb-16">
          {displayedJobs.map((job) => {
            const isFemale = job.gender_preference === "female";
            return (
              <div
                key={job.id}
                className={`bg-white rounded-2xl border p-6 sm:p-8 shadow-sm transition-all hover:shadow-md ${
                  isFemale
                    ? "border-pink-200 hover:border-pink-400"
                    : "border-slate-200 hover:border-blue-400"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-xl font-bold text-industrial-950">
                        {job.title}
                      </h2>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isFemale
                            ? "bg-pink-100 text-pink-800 border border-pink-200"
                            : "bg-blue-100 text-blue-800 border border-blue-200"
                        }`}
                      >
                        {isFemale ? "Female Preferred (महिला)" : "Male (पुरुष)"}
                      </span>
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
                    className={`font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shrink-0 flex items-center justify-center gap-2 text-white shadow-sm transition-colors ${
                      isFemale
                        ? "bg-pink-700 hover:bg-pink-800"
                        : "bg-industrial-900 hover:bg-industrial-800"
                    }`}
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
                    Key Requirements & Facility Benefits:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isFemale ? "text-pink-600" : "text-emerald-600"
                          }`}
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
