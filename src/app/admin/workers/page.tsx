"use client";

import React, { useState } from "react";
import { initialWorkerApplications } from "@/lib/supabase/mockDb";
import { WorkerApplication, WorkerStatus } from "@/types/database";
import {
  Search,
  Filter,
  CheckCircle2,
  HardHat,
  FileText,
  UserCheck,
  Eye,
} from "lucide-react";

export default function AdminWorkersPage() {
  const [workers, setWorkers] = useState<WorkerApplication[]>(initialWorkerApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleStatusChange = (id: string, newStatus: WorkerStatus) => {
    setWorkers((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: newStatus } : w))
    );
  };

  const filtered = workers.filter((w) => {
    const matchesSearch =
      w.full_name.toLowerCase().includes(search.toLowerCase()) ||
      w.phone.includes(search) ||
      w.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === "all" || w.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Worker Talent Pool & Applications
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Registered worker applications, trade qualifications, and secure document verification.
        </p>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by worker name, phone, or trade skill..."
            className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white w-full sm:w-auto"
          >
            <option value="all">All Application Statuses</option>
            <option value="new">New Applicants</option>
            <option value="screened">Screened / Ready</option>
            <option value="hired">Deployed / Hired</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Workers Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
                <th className="p-4">App ID</th>
                <th className="p-4">Worker Profile</th>
                <th className="p-4">Mobile</th>
                <th className="p-4">Job Role(s)</th>
                <th className="p-4">Experience & Past Work</th>
                <th className="p-4">Shift & Zone</th>
                <th className="p-4">Readiness</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-mono font-bold text-slate-900">{w.id}</td>
                  <td className="p-4">
                    <div className="font-bold text-slate-900">{w.full_name}</div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                      {w.gender && (
                        <span className="capitalize">{w.gender}</span>
                      )}
                      {w.age && <span>• {w.age}</span>}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-slate-700">{w.phone}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {w.skills.map((s, idx) => (
                        <span key={idx} className="bg-industrial-950 text-amber-400 font-bold px-2 py-0.5 rounded text-[11px]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-slate-600">
                    <div className="font-semibold">{w.experience_years} Yr Experience</div>
                    {w.previous_work && (
                      <div className="text-[11px] text-slate-500 truncate max-w-xs">{w.previous_work}</div>
                    )}
                  </td>
                  <td className="p-4 text-slate-600">
                    <div className="font-medium text-slate-800">{w.preferred_location}</div>
                    {w.shift_preference && (
                      <div className="text-[11px] text-slate-500">{w.shift_preference}</div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col gap-0.5 text-[10px]">
                      {w.has_aadhaar && (
                        <span className="text-emerald-700 font-semibold">✓ Aadhaar Card</span>
                      )}
                      {w.has_bank_account && (
                        <span className="text-blue-700 font-semibold">✓ Bank Account</span>
                      )}
                      {w.fitness_ready && (
                        <span className="text-slate-600 font-medium">✓ Fit for Lifting</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <select
                      value={w.status}
                      onChange={(e) => handleStatusChange(w.id, e.target.value as WorkerStatus)}
                      className={`text-[11px] font-bold uppercase rounded-lg px-2.5 py-1.5 border border-transparent focus:outline-none ${
                        w.status === "new"
                          ? "bg-amber-100 text-amber-800"
                          : w.status === "screened"
                          ? "bg-blue-100 text-blue-800"
                          : w.status === "hired"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      <option value="new">New</option>
                      <option value="screened">Screened</option>
                      <option value="hired">Hired / Deployed</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
