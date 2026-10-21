"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { initialRequests, initialWorkerApplications } from "@/lib/supabase/mockDb";
import {
  Inbox,
  Clock,
  CheckCircle2,
  Users,
  Building2,
  FileSpreadsheet,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [workers, setWorkers] = useState(initialWorkerApplications);

  const newCount = requests.filter((r) => r.status === "new").length;
  const inProgressCount = requests.filter((r) => r.status === "in_progress").length;
  const fulfilledCount = requests.filter((r) => r.status === "fulfilled").length;

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Operations & Inquiries Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time factory requisitions, worker registrations, and statutory compliance status.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/requests"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
          >
            <Inbox className="w-4 h-4" />
            <span>Manage All Requests</span>
          </Link>
        </div>
      </div>

      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              New Inquiries
            </span>
            <div className="text-3xl font-black text-amber-600 mt-1">
              {newCount}
            </div>
            <span className="text-[11px] text-amber-700 font-medium mt-1 block">
              Requires immediate callback
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              In Progress
            </span>
            <div className="text-3xl font-black text-blue-600 mt-1">
              {inProgressCount}
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">
              Rate cards & meetings
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Fulfilled Deployments
            </span>
            <div className="text-3xl font-black text-emerald-600 mt-1">
              {fulfilledCount}
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">
              Active factory contracts
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Worker Pool
            </span>
            <div className="text-3xl font-black text-purple-600 mt-1">
              {workers.length}
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">
              Verified candidates
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent Manpower Requests Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Recent Manpower Requisitions
            </h2>
            <p className="text-xs text-slate-500">
              Latest factory requests received from the online portal
            </p>
          </div>
          <Link
            href="/admin/requests"
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
          >
            <span>View All ({requests.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
                <th className="p-4">Ref ID</th>
                <th className="p-4">Company Name</th>
                <th className="p-4">Contact Person</th>
                <th className="p-4">Category & Count</th>
                <th className="p-4">Location</th>
                <th className="p-4">Status</th>
                <th className="p-4">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.slice(0, 5).map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-mono font-bold text-slate-900">{req.id}</td>
                  <td className="p-4 font-bold text-slate-900">{req.company_name}</td>
                  <td className="p-4">
                    <div className="text-slate-800 font-medium">{req.contact_person}</div>
                    <div className="text-slate-500">{req.phone}</div>
                  </td>
                  <td className="p-4">
                    <span className="font-bold text-slate-900">{req.worker_count} Workers</span>
                    <span className="text-slate-500 block">({req.worker_category})</span>
                  </td>
                  <td className="p-4 text-slate-600">{req.factory_location}</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        req.status === "new"
                          ? "bg-amber-100 text-amber-800"
                          : req.status === "in_progress"
                          ? "bg-blue-100 text-blue-800"
                          : req.status === "fulfilled"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {req.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="p-4 text-slate-500">
                    {new Date(req.created_at).toLocaleDateString()}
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
