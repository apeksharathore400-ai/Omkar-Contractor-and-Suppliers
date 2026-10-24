"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { initialRequests, initialWorkerApplications } from "@/lib/supabase/mockDb";
import { AdminDocument, ContactQuery } from "@/types/database";
import {
  Inbox,
  CheckCircle2,
  Users,
  FileText,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Phone,
  Briefcase,
  ExternalLink,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [requests] = useState(initialRequests);
  const [workers] = useState(initialWorkerApplications);
  const [docs, setDocs] = useState<AdminDocument[]>([]);
  const [queries, setQueries] = useState<ContactQuery[]>([]);

  useEffect(() => {
    // Load stored documents
    const savedDocs = localStorage.getItem("omkar_admin_docs");
    if (savedDocs) {
      try {
        setDocs(JSON.parse(savedDocs));
      } catch (e) {}
    } else {
      const defaults: AdminDocument[] = [
        {
          id: "doc-1",
          title: "Contract Labour Licence / Establishment Registration",
          category: "labour_licence",
          file_name: "Labour_Licence_INDO260923SE004380.pdf",
          file_size: "1.2 MB",
          file_url: "#",
          uploaded_at: "2026-10-15T09:30:00Z",
          notes: "Registration No: INDO260923SE004380",
        },
        {
          id: "doc-2",
          title: "GST Registration Certificate",
          category: "gst",
          file_name: "GST_23BILPK6632A1ZM.pdf",
          file_size: "840 KB",
          file_url: "#",
          uploaded_at: "2026-10-16T11:20:00Z",
          notes: "GSTIN: 23BILPK6632A1ZM",
        },
        {
          id: "doc-3",
          title: "Monthly ESIC & PF Combined Electronic Challan (ECR)",
          category: "esic_pf",
          file_name: "ESIC_EPF_ECR_Challan_Sept2026.pdf",
          file_size: "2.4 MB",
          file_url: "#",
          uploaded_at: "2026-10-18T14:15:00Z",
          notes: "EPFO: MPIND2463638000 | ESIC: 18000391760000999",
        },
      ];
      setDocs(defaults);
      localStorage.setItem("omkar_admin_docs", JSON.stringify(defaults));
    }

    // Load stored queries
    const savedQueries = localStorage.getItem("omkar_admin_queries");
    if (savedQueries) {
      try {
        setQueries(JSON.parse(savedQueries));
      } catch (e) {}
    } else {
      const defaultQueries: ContactQuery[] = [
        {
          id: "QRY-101",
          name: "Sunil Shinde (Plant HR)",
          phone: "9823019842",
          email: "sunil.shinde@bplast.com",
          subject: "Requirement of 25 Machine Helpers for Pithampur Plant",
          message: "We need 25 workers for injection moulding shifts starting from 1st of next month.",
          created_at: "2026-10-21T09:15:00Z",
          status: "new",
        },
        {
          id: "QRY-102",
          name: "Dr. Arvind Mehta",
          phone: "9479801200",
          email: "arvind.mehta@cyanopharma.com",
          subject: "Cleanroom Visual Inspection Staffing Query",
          message: "Seeking quotation for 15 female visual inspection workforce for manufacturing unit.",
          created_at: "2026-10-20T14:40:00Z",
          status: "contacted",
        },
        {
          id: "QRY-103",
          name: "Ramesh Pawar",
          phone: "7354328919",
          email: "ramesh.p@logisticsindia.in",
          subject: "Loading & Unloading Labour Contract Enquiry",
          message: "Require 40 loading personnel for night shift container operations.",
          created_at: "2026-10-19T16:20:00Z",
          status: "resolved",
        },
      ];
      setQueries(defaultQueries);
      localStorage.setItem("omkar_admin_queries", JSON.stringify(defaultQueries));
    }
  }, []);

  const newQueriesCount = queries.filter((q) => q.status === "new").length;
  const newRequestsCount = requests.filter((r) => r.status === "new").length;

  return (
    <div className="space-y-6">
      {/* Clean Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Quick overview of factory requisitions, worker applications, and customer inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/requests"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
          >
            <Briefcase className="w-4 h-4" />
            <span>Manpower Requests</span>
          </Link>
          <Link
            href="/admin/queries"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <span>Inquiries ({queries.length})</span>
          </Link>
        </div>
      </div>

      {/* 4 Clean Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/admin/requests"
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-400 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Manpower Requests
            </span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 mt-2">
            {requests.length}
          </div>
          <span className="text-xs text-blue-600 font-medium mt-1 flex items-center gap-1">
            {newRequestsCount} new pending review →
          </span>
        </Link>

        <Link
          href="/admin/workers"
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-400 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Worker Pool
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 mt-2">
            {workers.length}
          </div>
          <span className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
            Registered labour candidates →
          </span>
        </Link>

        <Link
          href="/admin/queries"
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-400 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Client Queries
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 mt-2">
            {queries.length}
          </div>
          <span className="text-xs text-amber-600 font-medium mt-1 flex items-center gap-1">
            {newQueriesCount} unread incoming →
          </span>
        </Link>

        <Link
          href="/admin/documents"
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-400 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Compliance & Licences
            </span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 mt-2">
            {docs.length}
          </div>
          <span className="text-xs text-purple-600 font-medium mt-1 flex items-center gap-1">
            Official verified documents →
          </span>
        </Link>
      </div>

      {/* Two Clean Recent Overview Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Manpower Inquiries */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Inbox className="w-4 h-4 text-amber-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  Recent Factory Requisitions
                </h2>
              </div>
              <Link
                href="/admin/requests"
                className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
              >
                <span>View All ({requests.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {requests.slice(0, 4).map((req) => (
                <div
                  key={req.id}
                  className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">{req.company_name}</div>
                    <div className="text-slate-500 mt-0.5">
                      {req.contact_person} • <span className="font-medium text-slate-700">{req.worker_count} workers</span> ({req.worker_category})
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        req.status === "new"
                          ? "bg-amber-100 text-amber-800"
                          : req.status === "in_progress"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {req.status.replace("_", " ")}
                    </span>
                    <div className="text-[10px] text-slate-400 mt-1">
                      {new Date(req.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
            <Link
              href="/admin/requests"
              className="text-xs font-semibold text-slate-600 hover:text-amber-600"
            >
              Manage all client requests and change fulfillment status →
            </Link>
          </div>
        </div>

        {/* Recent Client Queries */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  Recent Inquiries & Messages
                </h2>
              </div>
              <Link
                href="/admin/queries"
                className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
              >
                <span>View All ({queries.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {queries.slice(0, 4).map((q) => (
                <div
                  key={q.id}
                  className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 text-xs"
                >
                  <div className="max-w-[70%]">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <span>{q.name}</span>
                      <a
                        href={`tel:${q.phone}`}
                        className="text-[11px] text-amber-600 font-mono hover:underline inline-flex items-center gap-0.5"
                      >
                        <Phone className="w-3 h-3" />
                        {q.phone}
                      </a>
                    </div>
                    <div className="text-slate-500 truncate mt-0.5">
                      {q.subject}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        q.status === "new"
                          ? "bg-amber-100 text-amber-800"
                          : q.status === "contacted"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {q.status}
                    </span>
                    <div className="text-[10px] text-slate-400 mt-1">
                      {new Date(q.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
            <Link
              href="/admin/queries"
              className="text-xs font-semibold text-slate-600 hover:text-blue-600"
            >
              Open inquiries inbox to respond to plant managers →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
