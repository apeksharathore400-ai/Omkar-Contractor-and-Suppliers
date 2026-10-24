"use client";

import React, { useState, useEffect, Suspense } from "react";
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
  Truck,
  Factory,
  PackageCheck,
  Package,
  ArrowLeftRight,
  Users,
  CreditCard,
  Building2,
  Clock,
  Activity,
} from "lucide-react";

// The strictly defined 6 jobs
const JOB_DEFINITIONS = [
  {
    key: "Loading",
    category: "loading",
    nameEn: "Loading",
    nameHi: "लोडिंग",
    descEn: "Truck & container loading, pallet and carton dispatch",
    descHi: "ट्रक एवं कंटेनर लोडिंग, बॉक्स व तैयार माल लोडिंग",
    icon: Truck,
  },
  {
    key: "Production",
    category: "production",
    nameEn: "Production",
    nameHi: "प्रोडक्शन",
    descEn: "Machine helper, assembly line conveyor & parts handling",
    descHi: "मशीन ऑपरेटर सहायता, असेंबली लाइन एवं उत्पादन कार्य",
    icon: Factory,
  },
  {
    key: "Unloading",
    category: "unloading",
    nameEn: "Unloading",
    nameHi: "अनलोडिंग",
    descEn: "Raw material offloading, inward shipment & destuffing",
    descHi: "कच्चा माल उतारना, इनवर्ड आवक व कंटेनर खाली करना",
    icon: PackageCheck,
  },
  {
    key: "Packing",
    category: "packing",
    nameEn: "Packing",
    nameHi: "पैकिंग",
    descEn: "Carton packing, polybag sealing, labeling & checking",
    descHi: "बॉक्स पैकिंग, रैपिंग, लेबलिंग एवं चेकिंग",
    icon: Package,
  },
  {
    key: "Shifting",
    category: "shifting",
    nameEn: "Shifting",
    nameHi: "शिफ्टिंग",
    descEn: "Internal shop-floor material shifting & pallet movement",
    descHi: "फैक्टरी के अंदर माल व पैलेट की सुरक्षित शिफ्टिंग",
    icon: ArrowLeftRight,
  },
  {
    key: "All Type Labour",
    category: "all_type_labour",
    nameEn: "All Type Labour",
    nameHi: "ऑल टाइप लेबर",
    descEn: "Versatile factory workforce for flexible multi-utility tasks",
    descHi: "फैक्टरी के सभी सामान्य एवं बहुउपयोगी कार्यों हेतु",
    icon: Users,
  },
];

function RegisterWorkerForm() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const requestedJob = searchParams.get("job");

  // Determine initial selected job
  const getInitialJob = () => {
    if (!requestedJob) return ["All Type Labour"];
    const match = JOB_DEFINITIONS.find(
      (j) =>
        j.key.toLowerCase() === requestedJob.toLowerCase() ||
        j.category.toLowerCase() === requestedJob.toLowerCase()
    );
    return match ? [match.key] : ["All Type Labour"];
  };

  const [selectedJobs, setSelectedJobs] = useState<string[]>(getInitialJob);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("21 - 30 Years");
  const [gender, setGender] = useState("male");
  const [experience, setExperience] = useState("1");
  const [previousWork, setPreviousWork] = useState("");
  const [fitnessReady, setFitnessReady] = useState(true);
  const [shiftPreference, setShiftPreference] = useState("Any Shift (कोई भी शिफ्ट)");
  const [hasAadhaar, setHasAadhaar] = useState(true);
  const [hasBankAccount, setHasBankAccount] = useState(true);
  const [location, setLocation] = useState("Pithampur Industrial Area");
  const [file, setFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredId, setRegisteredId] = useState<string | null>(null);

  useEffect(() => {
    if (requestedJob) {
      const match = JOB_DEFINITIONS.find(
        (j) =>
          j.key.toLowerCase() === requestedJob.toLowerCase() ||
          j.category.toLowerCase() === requestedJob.toLowerCase()
      );
      if (match && !selectedJobs.includes(match.key)) {
        setSelectedJobs([match.key]);
      }
    }
  }, [requestedJob]);

  const handleJobToggle = (jobKey: string) => {
    if (selectedJobs.includes(jobKey)) {
      if (selectedJobs.length === 1) return; // Keep at least one selected
      setSelectedJobs(selectedJobs.filter((j) => j !== jobKey));
    } else {
      setSelectedJobs([...selectedJobs, jobKey]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError(
          language === "hi"
            ? "दस्तावेज़ फ़ाइल का आकार 5 MB से कम होना चाहिए।"
            : "File size cannot exceed 5 MB."
        );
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
      setError(
        language === "hi"
          ? "कृपया आगे बढ़ने के लिए सहमति बॉक्स पर सही का निशान लगाएं।"
          : "You must provide consent under DPDP Act to submit."
      );
      return;
    }

    if (selectedJobs.length === 0) {
      setError(
        language === "hi"
          ? "कृपया कम से कम एक कार्य (Job) का चयन करें।"
          : "Please choose at least one job role."
      );
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("full_name", fullName);
      formData.append("phone", phone);
      formData.append("age", age);
      formData.append("gender", gender);
      formData.append("experience_years", experience);
      formData.append("previous_work", previousWork);
      formData.append("fitness_ready", fitnessReady ? "true" : "false");
      formData.append("shift_preference", shiftPreference);
      formData.append("has_aadhaar", hasAadhaar ? "true" : "false");
      formData.append("has_bank_account", hasBankAccount ? "true" : "false");
      formData.append("preferred_location", location);
      formData.append("skills", JSON.stringify(selectedJobs));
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
            <HardHat className="w-4 h-4 text-emerald-600" />
            {language === "hi" ? "श्रमिक निःशुल्क पंजीकरण" : "Worker Registration"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-industrial-950 mt-3 mb-2">
            {language === "hi"
              ? "औद्योगिक कार्यबल भर्ती फॉर्म"
              : "Factory Worker Registration"}
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm">
            {language === "hi"
              ? "लोडिंग, प्रोडक्शन, अनलोडिंग, पैकिंग, शिफ्टिंग एवं ऑल टाइप लेबर हेतु सीधा पंजीकरण। 100% निःशुल्क।"
              : "Direct recruitment for Loading, Production, Unloading, Packing, Shifting, and All Type Labour. Zero recruitment fee."}
          </p>
        </div>

        {/* Confirmation Screen */}
        {registeredId ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {language === "hi" ? "पंजीकरण सफल" : "Registration Confirmed"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-industrial-950">
                {language === "hi"
                  ? "आपका पंजीकरण सफलतापूर्वक दर्ज कर लिया गया है!"
                  : "Worker Registration Received Successfully!"}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
                {language === "hi"
                  ? "आपकी आवेदन आईडी नीचे दी गई है। हमारे भर्ती सुपरवाइजर कार्य आवंटन एवं फैक्टरी शिफ्ट विवरण के साथ आपके मोबाइल पर संपर्क करेंगे।"
                  : "Your application ID is generated below. Our staffing desk will contact you via call or WhatsApp regarding shift allocation."}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-xs mx-auto text-xs space-y-1">
              <span className="text-slate-500 block font-medium">Worker Application ID:</span>
              <span className="font-mono font-bold text-xl text-industrial-950">
                {registeredId}
              </span>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/jobs"
                className="w-full sm:w-auto bg-industrial-950 hover:bg-industrial-800 text-white font-bold px-6 py-3.5 rounded-xl text-xs transition-colors"
              >
                {language === "hi" ? "अन्य नौकरियां देखें" : "View Open Factory Jobs"}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setRegisteredId(null);
                  setFullName("");
                  setPhone("");
                  setPreviousWork("");
                }}
                className="w-full sm:w-auto bg-white border border-slate-300 text-slate-700 font-bold px-6 py-3.5 rounded-xl text-xs hover:bg-slate-50"
              >
                {language === "hi" ? "दूसरा फॉर्म भरें" : "Submit Another Application"}
              </button>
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

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Invisible Honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* 1. Job Role Selection (6 Specific Jobs Only) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
                    {language === "hi"
                      ? "1. किस कार्य के लिए आवेदन कर रहे हैं? (एक या अधिक चुनें) *"
                      : "1. Select Job Roles Applied For (Choose 1 or more) *"}
                  </label>
                  <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {selectedJobs.length} Selected
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  {language === "hi"
                    ? "हम विशेष रूप से इन 6 औद्योगिक श्रेणियों में भर्ती करते हैं:"
                    : "We recruit exclusively for these 6 industrial labor roles:"}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {JOB_DEFINITIONS.map((job) => {
                    const isSelected = selectedJobs.includes(job.key);
                    const IconComponent = job.icon;
                    return (
                      <button
                        type="button"
                        key={job.key}
                        onClick={() => handleJobToggle(job.key)}
                        className={`p-4 rounded-2xl border text-left transition-all relative ${
                          isSelected
                            ? "bg-industrial-950 text-white border-industrial-950 shadow-md ring-2 ring-amber-400"
                            : "bg-slate-50 text-slate-800 hover:bg-slate-100 border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                              isSelected
                                ? "bg-amber-400 text-slate-950"
                                : "bg-white text-slate-700 border border-slate-200"
                            }`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                          )}
                        </div>

                        <div className="font-extrabold text-sm sm:text-base mb-1">
                          {language === "hi" ? job.nameHi : job.nameEn}
                        </div>
                        <div
                          className={`text-[11px] leading-relaxed line-clamp-2 ${
                            isSelected ? "text-slate-300" : "text-slate-500"
                          }`}
                        >
                          {language === "hi" ? job.descHi : job.descEn}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Personal & Contact Details */}
              <div className="border-t border-slate-100 pt-6 space-y-4">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <HardHat className="w-4 h-4 text-amber-500" />
                  <span>
                    {language === "hi"
                      ? "2. व्यक्तिगत एवं संपर्क जानकारी (Personal Details)"
                      : "2. Personal & Contact Details"}
                  </span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi"
                        ? "पूरा नाम (आधार कार्ड के अनुसार) *"
                        : "Full Name (As per Aadhaar) *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={language === "hi" ? "उदा. रमेश शिवजी पाटिल" : "e.g. Ramesh Patil"}
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi" ? "मोबाइल नंबर (कॉल व WhatsApp) *" : "Mobile Number (Call & WhatsApp) *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98220 12345"
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi" ? "उम्र (Age Group)" : "Age Group"}
                    </label>
                    <select
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                    >
                      <option value="18 - 20 Years">18 - 20 Years</option>
                      <option value="21 - 30 Years">21 - 30 Years</option>
                      <option value="31 - 40 Years">31 - 40 Years</option>
                      <option value="41 - 48 Years">41 - 48 Years</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi" ? "लिंग (Gender)" : "Gender"}
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                    >
                      <option value="male">
                        {language === "hi" ? "पुरुष (Male)" : "Male (पुरुष)"}
                      </option>
                      <option value="female">
                        {language === "hi" ? "महिला (Female)" : "Female (महिला)"}
                      </option>
                      <option value="all">
                        {language === "hi" ? "अन्य (Other)" : "Other (अन्य)"}
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 3. Experience & Past Work in Selected Jobs */}
              <div className="border-t border-slate-100 pt-6 space-y-4">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>
                    {language === "hi"
                      ? "3. कार्य अनुभव एवं पूर्व फैक्टरी विवरण (Work Experience)"
                      : "3. Job Experience & Previous Workplace"}
                  </span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi"
                        ? "चयनित कार्यों में अनुभव *"
                        : "Experience in Selected Job(s) *"}
                    </label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                    >
                      <option value="0">
                        {language === "hi" ? "फ्रेसर (कोई पूर्व अनुभव नहीं / नया)" : "Fresher (No prior experience)"}
                      </option>
                      <option value="1">
                        {language === "hi" ? "1 वर्ष का अनुभव (1 Year)" : "1 Year Experience"}
                      </option>
                      <option value="2">
                        {language === "hi" ? "2 - 3 वर्ष का अनुभव (2-3 Years)" : "2 - 3 Years"}
                      </option>
                      <option value="4">
                        {language === "hi" ? "4+ वर्ष (अनुभवी / कुशल श्रमिक)" : "4+ Years Experienced"}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi"
                        ? "पूर्व में किस फैक्टरी या वेयरहाउस में काम किया? (वैकल्पिक)"
                        : "Previous Factory / Warehouse Name (Optional)"}
                    </label>
                    <input
                      type="text"
                      value={previousWork}
                      onChange={(e) => setPreviousWork(e.target.value)}
                      placeholder={
                        language === "hi"
                          ? "उदा. पीथमपुर ऑटो प्लांट / देवास वेयरहाउस"
                          : "e.g., Auto Plant Pithampur / Sanwer Rd"
                      }
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Physical Fitness, Shifts & Compliance Readiness */}
              <div className="border-t border-slate-100 pt-6 space-y-4">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  <span>
                    {language === "hi"
                      ? "4. शारीरिक क्षमता, शिफ्ट एवं बैंक विवरण (Fitness & Readiness)"
                      : "4. Physical Fitness, Shift & Banking Readiness"}
                  </span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi"
                        ? "शिफ्ट उपलब्धता (Shift Preference)"
                        : "Shift Availability"}
                    </label>
                    <select
                      value={shiftPreference}
                      onChange={(e) => setShiftPreference(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                    >
                      <option value="Any Shift (रोटेशनल / कोई भी शिफ्ट)">
                        {language === "hi" ? "रोटेशनल / किसी भी शिफ्ट में तैयार" : "Any Shift / Rotational"}
                      </option>
                      <option value="Day Shift Only (केवल दिन की शिफ्ट)">
                        {language === "hi" ? "केवल दिन की शिफ्ट (Day Shift)" : "Day Shift Only"}
                      </option>
                      <option value="Night Shift Only (केवल रात की शिफ्ट)">
                        {language === "hi" ? "केवल रात की शिफ्ट (Night Shift)" : "Night Shift Only"}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === "hi"
                        ? "पसंदीदा औद्योगिक क्षेत्र (Preferred Location)"
                        : "Preferred Industrial Area"}
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
                    >
                      <option value="Pithampur Industrial Area">
                        Pithampur Industrial Area (पीथमपुर सेक्टर 1-3)
                      </option>
                      <option value="Sanwer Road Industrial Area">
                        Sanwer Road Industrial Area (सांवेर रोड, इंदौर)
                      </option>
                      <option value="Dewas Industrial Area">
                        Dewas Industrial Corridor (देवास)
                      </option>
                      <option value="Pologround Indore">
                        Pologround Industrial Estate (पोलो ग्राउंड, इंदौर)
                      </option>
                      <option value="Rau - Mangliya Logistics">
                        Rau & Mangliya Logistics Belts (राऊ एवं मांगलिया)
                      </option>
                      <option value="Any Location in Indore/MP">
                        Any Location in Indore MP (कहीं भी तैयार)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Readiness Quick Toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100">
                    <input
                      type="checkbox"
                      checked={fitnessReady}
                      onChange={(e) => setFitnessReady(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-slate-800 block">
                        {language === "hi" ? "शारीरिक रूप से स्वस्थ" : "Physically Fit"}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {language === "hi" ? "वजन उठाने में सक्षम" : "Fit for lifting/manual work"}
                      </span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100">
                    <input
                      type="checkbox"
                      checked={hasAadhaar}
                      onChange={(e) => setHasAadhaar(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-slate-800 block">
                        {language === "hi" ? "आधार कार्ड उपलब्ध" : "Has Aadhaar Card"}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {language === "hi" ? "PF/ESIC लाभ हेतु" : "For PF & ESIC coverage"}
                      </span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100">
                    <input
                      type="checkbox"
                      checked={hasBankAccount}
                      onChange={(e) => setHasBankAccount(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-slate-800 block">
                        {language === "hi" ? "सक्रिय बैंक खाता" : "Has Bank Account"}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {language === "hi" ? "सीधा वेतन खाते में" : "Direct monthly wages"}
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* 5. Document Upload (ID Proof) */}
              <div className="border-t border-slate-100 pt-6">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    {language === "hi"
                      ? "5. आधार कार्ड या पहचान पत्र की फोटो (वैकल्पिक परंतु अनुशंसित)"
                      : "5. Upload ID Proof / Aadhaar Photo (Optional but Recommended)"}
                  </label>
                  <p className="text-[11px] text-slate-500 mb-3">
                    {language === "hi"
                      ? "स्वीकृत प्रारूप: JPG, PNG, PDF (अधिकतम 5MB)। दस्तावेज़ सुरक्षित रूप से रखे जाते हैं।"
                      : "Accepted formats: JPG, PNG, PDF (Max 5MB). Encrypted private storage."}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="file"
                      accept=".pdf,image/jpeg,image/png,image/jpg"
                      onChange={handleFileChange}
                      className="text-xs text-slate-700 file:mr-3 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-industrial-900 file:text-white hover:file:bg-industrial-800 cursor-pointer"
                    />
                    {file && (
                      <span className="text-xs text-emerald-700 font-bold flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        <FileCheck className="w-4 h-4" /> {file.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 6. DPDP Statutory Consent */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    {language === "hi"
                      ? "मैं पुष्टि करता हूँ कि मेरे द्वारा प्रदान किया गया विवरण सत्य है और मैं डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम (DPDP) के तहत औद्योगिक रोजगार मिलान हेतु सहमति देता हूँ। "
                      : "I confirm the details provided are accurate and consent to data processing for factory job assignment under the Digital Personal Data Protection Act. "}{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      className="text-amber-600 font-bold underline"
                    >
                      {language === "hi" ? "गोपनीयता नीति पढ़ें" : "Privacy Policy"}
                    </Link>
                    .
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 disabled:opacity-50 text-white font-black py-4 px-8 rounded-xl shadow-lg text-base transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
              >
                {loading ? (
                  <span>
                    {language === "hi" ? "पंजीकरण जमा हो रहा है..." : "Submitting Application..."}
                  </span>
                ) : (
                  <>
                    <span>
                      {language === "hi"
                        ? "श्रमिक के रूप में निःशुल्क पंजीकरण करें"
                        : "Register for Factory Job (Zero Fees)"}
                    </span>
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
    <Suspense
      fallback={
        <div className="p-12 text-center text-slate-500">
          Loading registration form...
        </div>
      }
    >
      <RegisterWorkerForm />
    </Suspense>
  );
}
