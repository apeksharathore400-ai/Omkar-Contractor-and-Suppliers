"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";
import {
  HardHat,
  CheckCircle2,
  AlertCircle,
  Upload,
  ArrowRight,
  ShieldCheck,
  FileCheck,
} from "lucide-react";

function RegisterWorkerForm() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const requestedJob = searchParams.get("job");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("1");
  const [location, setLocation] = useState("Pithampur Industrial Area");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    requestedJob ? [requestedJob] : ["General Factory Helper"]
  );
  const [file, setFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredId, setRegisteredId] = useState<string | null>(null);

  const availableSkills = [
    "CNC / VMC Machine Operator",
    "Assembly Line Worker",
    "Certified Welder (MIG/TIG)",
    "General Factory Helper",
    "Heavy Loading & Unloading",
    "Industrial Housekeeping & 5S",
    "Factory Security Guard",
    "Lathe Machinist & Fitter",
  ];

  const handleSkillToggle = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError("File size cannot exceed 5 MB.");
        return;
      }
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!consent) {
      setError("You must provide consent under DPDP Act to submit.");
      return;
    }

    if (selectedSkills.length === 0) {
      setError("Please choose at least one skill or job category.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("full_name", fullName);
      formData.append("phone", phone);
      formData.append("experience_years", experience);
      formData.append("preferred_location", location);
      formData.append("skills", JSON.stringify(selectedSkills));
      formData.append("consent_given", "true");
      formData.append("_hp_extra_field", honeypot);

      if (file) {
        formData.append("id_proof", file);
      }

      const res = await fetch("/api/worker-apply", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed.");
      }

      setRegisteredId(data.referenceId || "WRK-REG");
    } catch (err: any) {
      setError(err.message || "An error occurred during submission.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <HardHat className="w-4 h-4 text-emerald-600" />
            {language === "hi" ? "श्रमिक निःशुल्क पंजीकरण" : "Worker Registration"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-industrial-950 mt-3 mb-2">
            {t.workerSection.registerTitle}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm">
            {t.workerSection.registerSubtitle}
          </p>
        </div>

        {/* Confirmation Screen */}
        {registeredId ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-industrial-950">
                {language === "hi"
                  ? "पंजीकरण सफलतापूर्वक पूरा हुआ!"
                  : "Registration Received Successfully!"}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm">
                {language === "hi"
                  ? "आपकी आवेदन संख्या नीचे दी गई है। हमारी भर्ती टीम शीघ्र ही आपको कारखाने में साक्षात्कार हेतु सूचित करेगी।"
                  : "Your application has been logged. Our staffing supervisor will contact you on your mobile with shift allocations."}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-w-xs mx-auto text-xs">
              <span className="text-slate-500 block">Worker Application ID:</span>
              <span className="font-mono font-bold text-base text-industrial-950">
                {registeredId}
              </span>
            </div>

            <div className="pt-2">
              <Link
                href="/jobs"
                className="bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-6 py-3 rounded-xl text-xs inline-block"
              >
                View Other Job Openings
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10">
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Invisible Honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.workerSection.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ramesh Shivaji Shinde"
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.forms.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98220 12345"
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                  />
                </div>
              </div>

              {/* Skills Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {t.workerSection.skills} * (Select all that apply)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {availableSkills.map((skill) => {
                    const isSelected = selectedSkills.includes(skill);
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => handleSkillToggle(skill)}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                          isSelected
                            ? "bg-industrial-900 text-white border-industrial-900 shadow-sm"
                            : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200"
                        }`}
                      >
                        <span>{skill}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Experience & Preferred Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.workerSection.experience} (Years)
                  </label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                  >
                    <option value="0">Fresher (New to factory)</option>
                    <option value="1">1 Year Experience</option>
                    <option value="2">2 - 3 Years</option>
                    <option value="5">5+ Years (Senior / ITI)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    {t.workerSection.preferredLocation}
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                  >
                    <option value="Pithampur Industrial Area">Pithampur Industrial Area (Sector 1-3)</option>
                    <option value="Sanwer Road Industrial Area">Sanwer Road Industrial Area (Indore)</option>
                    <option value="Dewas Industrial Area">Dewas Industrial Corridor</option>
                    <option value="Pologround Indore">Pologround Industrial Estate (Indore)</option>
                    <option value="Rau - Mangliya Logistics">Rau & Mangliya Logistics Belts</option>
                  </select>
                </div>
              </div>

              {/* Document Upload (Private Bucket restricted to PDF, JPG, PNG under 5MB) */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.workerSection.uploadDoc}
                </label>
                <p className="text-[11px] text-slate-500 mb-3">
                  {t.workerSection.uploadDocHelp}
                </p>
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept=".pdf,image/jpeg,image/png,image/jpg"
                    onChange={handleFileChange}
                    className="text-xs text-slate-700 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-industrial-900 file:text-white hover:file:bg-industrial-800"
                  />
                  {file && (
                    <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                      <FileCheck className="w-4 h-4" /> Selected
                    </span>
                  )}
                </div>
              </div>

              {/* DPDP Act Consent */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    {t.workerSection.workerConsent}{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      className="text-amber-600 font-bold underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 disabled:opacity-50 text-white font-extrabold py-4 px-8 rounded-xl shadow-md text-base transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span>Submitting Application...</span>
                ) : (
                  <>
                    <span>{t.workerSection.submitWorker}</span>
                    <ArrowRight className="w-5 h-5 text-white" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RegisterWorkerPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading registration form...</div>}>
      <RegisterWorkerForm />
    </Suspense>
  );
}
