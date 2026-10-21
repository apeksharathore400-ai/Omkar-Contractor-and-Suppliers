"use client";

import React, { useState } from "react";
import { initialServices } from "@/lib/supabase/mockDb";
import { ServiceItem } from "@/types/database";
import { Wrench, CheckCircle2, Plus, Edit2 } from "lucide-react";

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>(initialServices);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Services & Labour Categories
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Configure public labour offerings, safety standards, and compliance tags.
          </p>
        </div>

        <button
          onClick={() => alert("New service creation modal")}
          className="inline-flex items-center gap-2 bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add New Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                  {service.badge_label}
                </span>
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 mb-2">
                {service.title_en}
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                {service.description_en}
              </p>

              <div className="flex flex-wrap gap-1 text-[11px] mb-4">
                {service.compliance_tags.map((tag, idx) => (
                  <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-600 px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400">Sort Priority: {service.sort_order}</span>
              <button
                onClick={() => alert(`Edit service ${service.title_en}`)}
                className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 font-bold"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit Category</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
