"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { ArrowLeft, Scale } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-industrial-900 hover:text-amber-600 mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 w-fit mb-3">
            <Scale className="w-4 h-4 text-amber-600" />
            Contractual Guidelines
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-industrial-950 mb-2">
            Terms of Contractor Service
          </h1>
          <p className="text-xs text-slate-500">
            Applicable to all commercial staffing requisitions | {siteConfig.business.name}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sm:p-12 space-y-8 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              1. Engagement & Quotations
            </h2>
            <p>
              Submissions made through the Request Manpower form constitute preliminary inquiries. Commercial staffing terms, minimum wage rates, service fees, and mobilization timelines become binding only upon mutual execution of a formal Service Agreement between the Principal Employer and {siteConfig.business.name}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              2. Statutory Compliance Obligations
            </h2>
            <p>
              As the licensed contractor, we assume direct responsibility for:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Timely wage disbursal directly into workers&apos; bank accounts as per the Minimum Wages Act.</li>
              <li>Monthly deposit of Provident Fund (PF) contributions with EPFO by the 15th of each month.</li>
              <li>Monthly deposit of ESIC contributions for all covered workers.</li>
              <li>Provision of standard Personal Protective Equipment (PPE) suitable for the specified work category.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              3. Principal Employer Obligations
            </h2>
            <p>
              The Principal Employer shall maintain safe working conditions, provide clean drinking water, adequate restroom facilities, and comply with the Factories Act, 1948 on factory premises.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              4. Governing Law & Jurisdiction
            </h2>
            <p>
              All agreements and terms are governed by the laws of India and the state of Madhya Pradesh. Any disputes are subject to the exclusive jurisdiction of the competent courts in {siteConfig.contact.address.city}, Madhya Pradesh.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
