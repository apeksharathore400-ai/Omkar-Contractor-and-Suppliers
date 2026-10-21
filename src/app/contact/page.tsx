"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/lib/i18n/context";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function ContactPage() {
  const { t, language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            {language === "hi" ? "संपर्क एवं कार्यालय" : "Contact & Industrial Helpdesk"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-industrial-950 mt-3 mb-4">
            {language === "hi"
              ? "हमारी संचालन टीम से सीधा संपर्क करें"
              : "Connect with Our Industrial Operations Desk"}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            {language === "hi"
              ? "फैक्टरी जनशक्ति मांग, अनुपालन ऑडिट अथवा कार्यबल परामर्श हेतु संपर्क करें।"
              : "Direct support for Factory Owners, Plant Heads, and HR Managers. Visit our office or connect via phone or WhatsApp."}
          </p>
        </div>

        {/* Contact Info Cards + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Column 1 & 2: Contact Matrix & Map */}
          <div className="lg:col-span-1 space-y-6">
            {/* Phone Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-industrial-950">
                    {language === "hi" ? "सीधे संपर्क नंबर" : "Direct Contact Numbers"}
                  </h3>
                  <span className="text-xs text-slate-500">24/7 Operations & Plant Support</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase">Primary Hotline</span>
                    <a
                      href="tel:+917354328919"
                      className="text-base font-bold text-industrial-950 hover:text-amber-600"
                    >
                      +91 73543 28919
                    </a>
                  </div>
                  <a
                    href="tel:+917354328919"
                    className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg hover:bg-amber-100"
                  >
                    Call
                  </a>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase">Secondary / Operations</span>
                    <a
                      href="tel:+919479801200"
                      className="text-base font-bold text-industrial-950 hover:text-amber-600"
                    >
                      +91 94798 01200
                    </a>
                  </div>
                  <a
                    href="tel:+919479801200"
                    className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg hover:bg-amber-100"
                  >
                    Call
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-[#25D366]/10 border border-[#25D366]/30 p-6 rounded-2xl shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">
                    {language === "hi" ? "व्हाट्सएप चैट" : "Instant WhatsApp Desk"}
                  </h3>
                  <span className="text-xs text-slate-600">Quick rate cards & queries</span>
                </div>
              </div>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm transition-colors"
              >
                <span>{language === "hi" ? "व्हाट्सएप पर चैट करें" : "Chat on WhatsApp"}</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-industrial-950">
                    {language === "hi" ? "आधिकारिक ईमेल" : "Official Inquiries"}
                  </h3>
                  <span className="text-xs text-slate-500">Quotations & proposals</span>
                </div>
              </div>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block text-sm font-bold text-industrial-900 hover:text-amber-600 break-all"
              >
                {siteConfig.contact.email}
              </a>
            </div>

            {/* Address Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-industrial-950">
                    {language === "hi" ? "कार्यालय का पता" : "Branch & Head Office"}
                  </h3>
                  <span className="text-xs text-slate-500">Indore / Pithampur Industrial Corridor</span>
                </div>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {siteConfig.contact.address.line1},<br />
                {siteConfig.contact.address.line2},<br />
                {siteConfig.contact.address.city}, {siteConfig.contact.address.state} - {siteConfig.contact.address.pincode}
              </p>
            </div>
          </div>

          {/* Column 2 & 3: Contact Form + Map */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-industrial-950 mb-2">
                {language === "hi" ? "संदेश अथवा सामान्य पूछताछ भेजें" : "Send an Inquiry to Our Management"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Looking for manpower supply? Use the detailed{" "}
                <a href="/request-manpower" className="text-amber-600 font-bold underline">
                  Request Manpower form
                </a>{" "}
                for formal quotations. For other inquiries, use this form.
              </p>

              {submitted ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-emerald-950 text-lg">
                    {language === "hi" ? "संदेश प्राप्त हुआ!" : "Message Sent Successfully!"}
                  </h4>
                  <p className="text-xs text-emerald-800">
                    Thank you. Our team will review your message and reply via phone or email shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-emerald-900 underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500"
                        placeholder="Rajesh Sharma"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500"
                        placeholder="+91 98220 12345"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500"
                        placeholder="rajesh@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500"
                        placeholder="Factory staffing inquiry / Plant visit"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Message / Requirement Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500"
                      placeholder="Please mention your factory location and estimated requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-6 py-3 rounded-xl text-xs transition-colors shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <div className="p-4 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-industrial-950 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  Office Location Map (Indore / Pithampur Industrial Belt)
                </span>
                <span className="text-[11px] text-slate-500">Google Maps View</span>
              </div>
              <div className="h-72 w-full bg-slate-200">
                <iframe
                  src={siteConfig.contact.address.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Omkar Contractor & Suppliers Office Location"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
