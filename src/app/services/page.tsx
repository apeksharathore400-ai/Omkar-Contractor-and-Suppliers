"use client";

import React from "react";
import Link from "next/link";
import { initialServices } from "@/lib/supabase/mockDb";
import { useLanguage } from "@/lib/i18n/context";
import {
  Wrench,
  Factory,
  Users,
  Truck,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Package,
  PackageCheck,
  ArrowLeftRight,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Truck: <Truck className="w-6 h-6 text-amber-500" />,
  Factory: <Factory className="w-6 h-6 text-blue-500" />,
  PackageCheck: <PackageCheck className="w-6 h-6 text-emerald-500" />,
  Package: <Package className="w-6 h-6 text-purple-500" />,
  ArrowLeftRight: <ArrowLeftRight className="w-6 h-6 text-indigo-500" />,
  Users: <Users className="w-6 h-6 text-emerald-600" />,
  Wrench: <Wrench className="w-6 h-6 text-amber-500" />,
  Sparkles: <Sparkles className="w-6 h-6 text-indigo-500" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-rose-500" />,
};

export default function ServicesPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            {language === "hi" ? "औद्योगिक श्रम सेवाएं" : "Industrial Manpower Services"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-4">
            {t.services.title}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8 mb-16">
          {initialServices.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                    {iconMap[service.icon_name] || <Factory className="w-6 h-6 text-slate-700" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl sm:text-2xl font-bold text-industrial-950">
                        {language === "hi" ? service.title_hi : service.title_en}
                      </h2>
                      <span className="text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded">
                        {service.badge_label}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm mt-2 max-w-3xl">
                      {language === "hi" ? service.description_hi : service.description_en}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/request-manpower?category=${service.category}`}
                  className="inline-flex items-center justify-center gap-2 bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-6 py-3 rounded-xl text-sm shrink-0 transition-colors"
                >
                  <span>{language === "hi" ? "इस श्रेणी की मांग करें" : "Request This Category"}</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </Link>
              </div>

              {/* Compliance & Standards Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="font-semibold text-slate-500 block mb-1">
                    {language === "hi" ? "सुरक्षा किट एवं पीपीई:" : "Safety & PPE Provision:"}
                  </span>
                  <span className="text-slate-800 font-medium">
                    Steel-toe boots, ISI safety helmet, high-vis vest, cut gloves
                  </span>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="font-semibold text-slate-500 block mb-1">
                    {language === "hi" ? "वैधानिक सामाजिक सुरक्षा:" : "Statutory Benefits:"}
                  </span>
                  <span className="text-emerald-700 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    100% PF Passbook + ESIC Medical Card + Bonus Act
                  </span>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="font-semibold text-slate-500 block mb-1">
                    {language === "hi" ? "सत्यापन एवं बैकअप:" : "Verification & Standby:"}
                  </span>
                  <span className="text-slate-800 font-medium">
                    Aadhaar validated, police record screened, 10% standby pool
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Safety & Compliance Assurance Card */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-industrial-950 text-base sm:text-lg">
                {language === "hi"
                  ? "विशिष्ट औद्योगिक आवश्यकता या कस्टम शिफ्ट पैटर्न?"
                  : "Have customized shift rotations or specialized machine technical requirements?"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                We design tailored deployment schedules for continuous 24/7 manufacturing plants.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm shrink-0"
          >
            {language === "hi" ? "संचालन टीम से चर्चा करें" : "Talk to Operations Desk"}
          </Link>
        </div>
      </div>
    </div>
  );
}
