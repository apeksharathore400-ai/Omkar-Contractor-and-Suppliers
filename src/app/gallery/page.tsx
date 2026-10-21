"use client";

import React, { useState } from "react";
import Image from "next/image";
import { initialGallery } from "@/lib/supabase/mockDb";
import { useLanguage } from "@/lib/i18n/context";
import { HardHat, Eye, Filter } from "lucide-react";

export default function GalleryPage() {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", labelEn: "All Operations", labelHi: "सभी कार्य" },
    { id: "shop_floor", labelEn: "Shop Floor & Assembly", labelHi: "शॉप फ्लोर एवं असेंबली" },
    { id: "safety_training", labelEn: "Safety & PPE", labelHi: "सुरक्षा एवं पीपीई" },
    { id: "loading", labelEn: "Loading & Logistics", labelHi: "लोडिंग एवं लॉजिस्टिक्स" },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? initialGallery
      : initialGallery.filter((item) => item.category === selectedCategory);

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            {language === "hi" ? "कार्य स्थल चित्र दीर्घा" : "On-Site Operations Gallery"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-4">
            {language === "hi"
              ? "कार्यस्थल, सुरक्षा अभ्यास और टीम की झलकियां"
              : "Disciplined Work Teams, Safety Compliance & Shop Floor Operations"}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            {language === "hi"
              ? "हमारे कर्मचारी पूर्ण सुरक्षा उपकरणों (PPE) और उचित कार्य संस्कृति के साथ तैनात किए जाते हैं।"
              : "Witness our workforce in action: strict adherence to 5S hygiene, protective equipment, and industrial punctuality."}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? "bg-industrial-900 text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {language === "hi" ? cat.labelHi : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group hover:shadow-lg transition-all"
            >
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-industrial-950/80 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-md border border-white/20">
                    {item.category.replace("_", " ").toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-lg text-industrial-950 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
