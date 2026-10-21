"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/lib/i18n/context";
import { MessageCircle, X } from "lucide-react";

export const WhatsAppButton: React.FC = () => {
  const { language } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(true);

  const greeting =
    language === "hi"
      ? `नमस्ते एपेक्स मैनपावर, हमें हमारे कारखाने के लिए कर्मचारियों की आवश्यकता है। कृपया जानकारी साझा करें।`
      : `Hello Omkar Contractor & Suppliers, we require industrial manpower for our factory. Please connect with us with quotation & compliance details.`;

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    greeting
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Informative Tooltip */}
      {showTooltip && (
        <div className="mb-2 max-w-xs bg-slate-900 text-white text-xs py-2 px-3 rounded-lg shadow-xl border border-slate-700 flex items-start gap-2 animate-bounce">
          <span>
            {language === "hi"
              ? "तत्काल व्हाट्सएप पूछताछ (प्लांट प्रमुख एवं एचआर हेतु)"
              : "Direct WhatsApp support for Plant Heads & HR Managers"}
          </span>
          <button
            onClick={() => setShowTooltip(false)}
            aria-label="Close tooltip"
            className="text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 focus:ring-4 focus:ring-green-300"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="font-semibold text-sm tracking-wide hidden sm:inline">
          {language === "hi" ? "व्हाट्सएप चैट" : "WhatsApp Us"}
        </span>
      </a>
    </div>
  );
};
