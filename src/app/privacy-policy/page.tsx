"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { ShieldCheck, Lock, FileText, ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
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
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 w-fit mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Digital Personal Data Protection (DPDP) Act Compliant
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-industrial-950 mb-2">
            Privacy Policy & Data Protection Charter
          </h1>
          <p className="text-xs text-slate-500">
            Last updated: October 2026 | {siteConfig.business.name}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sm:p-12 space-y-8 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              1. Introduction & Scope
            </h2>
            <p>
              {siteConfig.business.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Contractor&rdquo;) operates as a registered labour contractor supplying manpower under the Contract Labour (Regulation & Abolition) Act, 1970. We are committed to processing personal data belonging to factory clients and worker candidates responsibly and lawfully under India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              2. Data We Collect
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>
                <strong>Factory & Client Inquiries:</strong> Company name, plant address, contact person name, mobile number, corporate email, worker categories, and shift requisitions.
              </li>
              <li>
                <strong>Worker Candidates:</strong> Full name, telephone number, trade skills, factory experience, preferred industrial zone, and identity verification proofs (Aadhaar/Voter ID/ITI certificates) uploaded for statutory compliance and background check.
              </li>
              <li>
                <strong>Technical Data:</strong> IP address, browser type, and access timestamps solely used for anti-spam rate limiting and form protection.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              3. Purpose of Processing & Legal Basis
            </h2>
            <p>We process collected data exclusively for:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Preparing commercial quotations and staffing proposals for factory principals.</li>
              <li>Registering workers in statutory EPFO and ESIC social security schemes upon deployment.</li>
              <li>Fulfilling statutory contractor record-keeping (Form XIII register of contract labour).</li>
              <li>Worker safety training, PPE provisioning, and emergency medical contact.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              4. Security of Worker ID Documents
            </h2>
            <p>
              Worker identity documents are stored in encrypted, private cloud storage. They are accessible exclusively to authorized compliance officers via temporary signed URLs with strict expiry. No identity proofs or personal credentials are ever exposed publicly or sold to third-party telemarketers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              5. Retention & Data Erasure
            </h2>
            <p>
              Requisitions from potential factory clients that do not materialize into contracts are purged after 12 months. Worker applicant records are retained for active staffing matching until consent is withdrawn.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-industrial-950">
              6. Grievance Officer & Contact
            </h2>
            <p>
              If you wish to review, correct, or request the deletion of your personal information, please write to our Grievance Officer at:
            </p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <span className="font-bold block text-industrial-950">{siteConfig.business.name}</span>
              <span className="text-slate-600 block">Attention: Compliance & Data Grievance Cell</span>
              <span className="text-slate-600 block">Email: {siteConfig.contact.email}</span>
              <span className="text-slate-600 block">Phone: {siteConfig.contact.phoneDisplay}</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
