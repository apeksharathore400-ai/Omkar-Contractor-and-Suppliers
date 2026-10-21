"use client";

import React from "react";
import Link from "next/link";
import { initialClients } from "@/lib/supabase/mockDb";
import { useLanguage } from "@/lib/i18n/context";
import {
  Building2,
  Quote,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Factory,
} from "lucide-react";

export default function ClientsPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            {language === "hi" ? "ग्राहक एवं संदर्भ" : "Clients & Track Record"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-4">
            {language === "hi"
              ? "विश्वसनीय औद्योगिक संयंत्र एवं विनिर्माण इकाइयां"
              : "Trusted by 48+ Leading Manufacturing Plants Across Madhya Pradesh (Indore, Pithampur, Dewas)"}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            {language === "hi"
              ? "ऑटोमोबाइल, भारी इंजीनियरिंग, लॉजिस्टिक्स और फार्मा क्षेत्रों में हमारी जनशक्ति निरंतर उत्पादन सुनिश्चित करती है।"
              : "Delivering disciplined manpower and uninterrupted shift output for Tier-1 automotive, fabrication, and FMCG manufacturing."}
          </p>
        </div>

        {/* NDA & Permission Disclaimer */}
        <div className="mb-10 p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
          <span>
            {language === "hi"
              ? "नोट: क्लाइंट की गोपनीयता और समझौते के नियमों का सम्मान करते हुए केवल लिखित अनुमति प्राप्त संदर्भ ही यहां प्रदर्शित किए गए हैं।"
              : "Note: In strict compliance with non-disclosure agreements (NDAs), only verified references with written permission are publicly displayed."}
          </span>
        </div>

        {/* Client Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {initialClients.map((client) => (
            <div
              key={client.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                    {client.industry}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Client
                  </span>
                </div>

                <h3 className="font-bold text-lg text-industrial-950 mb-1">
                  {client.name}
                </h3>
                <p className="text-xs text-slate-500 mb-6 flex items-center gap-1">
                  <Factory className="w-3.5 h-3.5 text-slate-400" />
                  <span>{client.location}</span>
                </p>

                <div className="relative pl-6 mb-6">
                  <Quote className="w-4 h-4 text-amber-500 absolute left-0 top-0 opacity-80" />
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                    &ldquo;{client.testimonial_quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="font-bold text-sm text-industrial-950">
                  {client.testimonial_author}
                </div>
                <div className="text-xs text-slate-500">
                  {client.testimonial_designation}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sectors Served Matrix */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-16">
          <h2 className="text-xl font-bold text-industrial-950 mb-6">
            {language === "hi" ? "हमारे मुख्य औद्योगिक क्षेत्र" : "Key Industry Sectors We Support"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="block font-bold text-sm text-industrial-950 mb-1">Automobile & Auto Components</span>
              <span className="text-[11px] text-slate-500">Assembly, press shop, CNC lines</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="block font-bold text-sm text-industrial-950 mb-1">Heavy Engineering & Forging</span>
              <span className="text-[11px] text-slate-500">MIG welding, cutting, grinding</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="block font-bold text-sm text-industrial-950 mb-1">Warehousing & 3PL Logistics</span>
              <span className="text-[11px] text-slate-500">Truck loading, palletizing, sorting</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="block font-bold text-sm text-industrial-950 mb-1">FMCG & Packaging</span>
              <span className="text-[11px] text-slate-500">Conveyor packing, labelling</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="block font-bold text-sm text-industrial-950 mb-1">Electrical & Electronics</span>
              <span className="text-[11px] text-slate-500">Wire harness, testing, cleanroom</span>
            </div>
          </div>
        </div>

        {/* Requisition CTA */}
        <div className="bg-industrial-950 text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">
              {language === "hi"
                ? "क्या आपकी कंपनी को समर्पित श्रम अनुबंध की आवश्यकता है?"
                : "Looking for an established contractor for your manufacturing facility?"}
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Connect with our business development director for a tailored staffing proposal.
            </p>
          </div>
          <Link
            href="/request-manpower"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm shrink-0 flex items-center gap-2"
          >
            <span>{t.nav.requestManpower}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
