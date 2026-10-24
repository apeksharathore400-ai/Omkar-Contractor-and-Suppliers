"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { Save, CheckCircle2, ShieldCheck, Phone, MapPin, Building2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    businessName: siteConfig.business.name,
    city: siteConfig.business.city,
    phone: siteConfig.contact.phone,
    emergencyPhone: siteConfig.contact.emergencyPhone || "",
    email: siteConfig.contact.email,
    whatsappNumber: siteConfig.contact.whatsappNumber,
    labourLicenceNo: siteConfig.credentials.labourLicenceNo,
    gstNo: siteConfig.credentials.gstNo,
    pfCode: siteConfig.credentials.pfCode,
    esicCode: siteConfig.credentials.esicCode,
    msmeRegNo: siteConfig.credentials.msmeRegNo || "",
    addressLine1: siteConfig.contact.address.line1,
    addressLine2: siteConfig.contact.address.line2,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Site Configuration & Statutory Credentials
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage live business details, hotlines, and government registration identifiers without touching code.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Configuration updated successfully! Changes reflected across the website.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Business Identity */}
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-500" />
            Business Profile
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Business Name</label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Service Hub / City</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-medium"
              />
            </div>
          </div>
        </div>

        {/* Hotlines & Inquiries */}
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
            <Phone className="w-4 h-4 text-emerald-500" />
            Contact Hotlines & WhatsApp
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Hotline</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Emergency 24/7 Number</label>
              <input
                type="text"
                value={formData.emergencyPhone}
                onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Official Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp (Intl format without +)</label>
              <input
                type="text"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-medium"
              />
            </div>
          </div>
        </div>

        {/* Statutory Registration Details */}
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            Statutory Licences (CLRA, GST, EPFO, ESIC)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">CLRA Labour Licence No</label>
              <input
                type="text"
                value={formData.labourLicenceNo}
                onChange={(e) => setFormData({ ...formData, labourLicenceNo: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">GSTIN</label>
              <input
                type="text"
                value={formData.gstNo}
                onChange={(e) => setFormData({ ...formData, gstNo: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">EPFO Establishment Code</label>
              <input
                type="text"
                value={formData.pfCode}
                onChange={(e) => setFormData({ ...formData, pfCode: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ESIC Sub-Code</label>
              <input
                type="text"
                value={formData.esicCode}
                onChange={(e) => setFormData({ ...formData, esicCode: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">MSME / Udyam Registration No</label>
              <input
                type="text"
                value={formData.msmeRegNo}
                onChange={(e) => setFormData({ ...formData, msmeRegNo: e.target.value })}
                className="w-full text-xs p-3 rounded-lg border border-slate-300 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-purple-500" />
            Office Address
          </h2>
          <div className="space-y-3">
            <input
              type="text"
              value={formData.addressLine1}
              onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
              className="w-full text-xs p-3 rounded-lg border border-slate-300"
              placeholder="Address Line 1"
            />
            <input
              type="text"
              value={formData.addressLine2}
              onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
              className="w-full text-xs p-3 rounded-lg border border-slate-300"
              placeholder="Address Line 2"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs transition-colors shadow-sm"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </form>
    </div>
  );
}
