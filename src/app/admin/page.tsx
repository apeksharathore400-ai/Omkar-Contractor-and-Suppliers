"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { initialRequests, initialWorkerApplications } from "@/lib/supabase/mockDb";
import { AdminDocument, ContactQuery } from "@/types/database";
import {
  Inbox,
  Clock,
  CheckCircle2,
  Users,
  FileText,
  MessageSquare,
  Upload,
  Download,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Building2,
  HardHat,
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
      // Default documents
      const defaults: AdminDocument[] = [
        {
          id: "doc-1",
          title: "Labour Contract Licence (Form VI) - Govt of Madhya Pradesh",
          category: "labour_licence",
          file_name: "Labour_Licence_Form_VI_2026.pdf",
          file_size: "1.2 MB",
          file_url: "data:text/plain;base64,TGFiZXVyIENvbnRyYWN0IExpY2VuY2UgKFJlZzogQ0xSQS9NSURDLzIwMjYvMDg5MSkgLSBPbWthciBDb250cmFjdG9yICYgU3VwcGxpZXJz",
          uploaded_at: "2026-10-15T09:30:00Z",
          notes: "Official CLRA registration valid for factory deployments up to 500 workers.",
        },
        {
          id: "doc-2",
          title: "GST Registration Certificate (Form REG-06)",
          category: "gst",
          file_name: "GST_Certificate_Omkar_Contractor.pdf",
          file_size: "840 KB",
          file_url: "data:text/plain;base64,R1NUX0NFUlRJRklDQVRFXzI3QUFBQ1AwMDAwQjFaWg==",
          uploaded_at: "2026-10-16T11:20:00Z",
          notes: "GSTIN registration document.",
        },
        {
          id: "doc-3",
          title: "Monthly ESIC & PF Combined Electronic Challan (ECR)",
          category: "esic_pf",
          file_name: "ESIC_EPF_ECR_Challan_Sept2026.pdf",
          file_size: "2.4 MB",
          file_url: "data:text/plain;base64,RVNJQ19FUEZfRUNSX0NIQUxMQU5fU0VQVDIwMjY=",
          uploaded_at: "2026-10-18T14:15:00Z",
          notes: "Monthly statutory payment receipt for audits with BPlast & Cyano Pharma.",
        },
        {
          id: "doc-4",
          title: "BPlast - Manpower Supply & Service Level Agreement",
          category: "contract",
          file_name: "BPlast_Manpower_SLA_Contract.pdf",
          file_size: "1.8 MB",
          file_url: "data:text/plain;base64,QlBsYXN0X01hbnBvd2VyX1NMQV9Db250cmFjdA==",
          uploaded_at: "2026-10-19T10:00:00Z",
          notes: "Signed SLA for injection moulding technical line staffing.",
        },
        {
          id: "doc-5",
          title: "Cyano Pharma - Cleanroom Staffing Agreement",
          category: "contract",
          file_name: "Cyano_Pharma_Cleanroom_SLA.pdf",
          file_size: "1.5 MB",
          file_url: "data:text/plain;base64,Q3lhbm9fUGhhcm1hX0NsZWFucm9vbV9TTEE=",
          uploaded_at: "2026-10-20T16:40:00Z",
          notes: "Signed SLA for pharmaceutical packaging and visual sorting workforce.",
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
          subject: "Requirement of 25 Machine Helpers for Pithampur / Indore Plant",
          message: "We need 25 semi-skilled operators for injection moulding shifts starting from 1st of next month. Please share rate quotation and statutory compliance guarantee letter.",
          created_at: "2026-10-21T09:15:00Z",
          status: "new",
        },
        {
          id: "QRY-102",
          name: "Dr. Arvind Mehta",
          phone: "9479801200",
          email: "arvind.mehta@cyanopharma.com",
          subject: "Cleanroom Visual Inspection Staffing Query",
          message: "Seeking quotation for 15 female visual inspection workforce with hygiene protocol certification for Cyano Pharma manufacturing unit.",
          created_at: "2026-10-20T14:40:00Z",
          status: "contacted",
        },
        {
          id: "QRY-103",
          name: "Ramesh Pawar",
          phone: "7354328919",
          email: "ramesh.p@logisticsindia.in",
          subject: "Loading & Unloading Labour Contract Enquiry",
          message: "Require 40 loading personnel for night shift container operations. Looking for immediate deployment.",
          created_at: "2026-10-19T16:20:00Z",
          status: "resolved",
        },
      ];
      setQueries(defaultQueries);
      localStorage.setItem("omkar_admin_queries", JSON.stringify(defaultQueries));
    }
  }, []);

  const handleDownload = (doc: AdminDocument) => {
    const a = document.createElement("a");
    a.href = doc.file_url;
    a.download = doc.file_name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const newQueriesCount = queries.filter((q) => q.status === "new").length;

  return (
    <div className="space-y-8">
      {/* Page Title & Fast Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Single Admin Central Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Integrated command center: upload & download compliance documents, review client inquiries, and track factory requisitions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/documents"
            className="inline-flex items-center gap-2 bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
          >
            <Upload className="w-4 h-4 text-amber-400" />
            <span>Upload Documents</span>
          </Link>
          <Link
            href="/admin/queries"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>View Inquiries ({queries.length})</span>
          </Link>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Compliance Vault
            </span>
            <div className="text-3xl font-black text-industrial-950 mt-1">
              {docs.length}
            </div>
            <span className="text-[11px] text-emerald-700 font-medium mt-1 block">
              Downloadable files ready
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Pending Queries
            </span>
            <div className="text-3xl font-black text-amber-600 mt-1">
              {newQueriesCount}
            </div>
            <span className="text-[11px] text-amber-700 font-medium mt-1 block">
              Total {queries.length} incoming messages
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Manpower Inquiries
            </span>
            <div className="text-3xl font-black text-blue-600 mt-1">
              {requests.length}
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">
              Active factory requests
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Inbox className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Registered Workers
            </span>
            <div className="text-3xl font-black text-purple-600 mt-1">
              {workers.length}
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">
              Male & Female talent pool
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* SECTION 1: DOWNLOADABLE DOCUMENTS TABLE (DIRECTLY FROM MAIN DASHBOARD) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-600" />
              <h2 className="text-base font-bold text-slate-900">
                Uploaded Compliance Documents & Client Agreements
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Click “Download” on any file to save the signed SLA, Labour Licence, or Monthly PF/ESIC audit challan.
            </p>
          </div>
          <Link
            href="/admin/documents"
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 shrink-0"
          >
            <span>Upload & Manage ({docs.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
                <th className="p-4">Document Title & Filename</th>
                <th className="p-4">Category</th>
                <th className="p-4">Size</th>
                <th className="p-4">Uploaded Date</th>
                <th className="p-4">Audited For / Notes</th>
                <th className="p-4 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {docs.slice(0, 5).map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-slate-900 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{doc.title}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5 ml-6">
                      {doc.file_name}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider">
                      {doc.category.replace("_", " ")}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 font-mono">{doc.file_size || "1.0 MB"}</td>
                  <td className="p-4 text-slate-500">
                    {new Date(doc.uploaded_at).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-slate-600 max-w-xs truncate">
                    {doc.notes || "—"}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDownload(doc)}
                      className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3.5 py-1.5 rounded-lg text-xs shadow-sm transition-colors"
                      title="Download document directly"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 2: VIEW QUERIES ALONGSIDE DASHBOARD */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-bold text-slate-900">
                Live Queries & Inquiries Alongside Dashboard
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Direct inquiries from Plant Heads & HR Managers with contact numbers.
            </p>
          </div>
          <Link
            href="/admin/queries"
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 shrink-0"
          >
            <span>View All Queries ({queries.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
                <th className="p-4">Ref ID</th>
                <th className="p-4">Sender & Phone</th>
                <th className="p-4">Subject & Message</th>
                <th className="p-4">Received On</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Quick Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {queries.slice(0, 4).map((q) => (
                <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-mono font-bold text-slate-900">{q.id}</td>
                  <td className="p-4">
                    <div className="font-bold text-slate-900">{q.name}</div>
                    <div className="text-slate-500 text-[11px] font-medium">{q.phone}</div>
                  </td>
                  <td className="p-4 max-w-sm">
                    <div className="font-bold text-slate-800">{q.subject}</div>
                    <p className="text-slate-500 text-[11px] truncate mt-0.5">{q.message}</p>
                  </td>
                  <td className="p-4 text-slate-500">
                    {new Date(q.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        q.status === "new"
                          ? "bg-amber-100 text-amber-800"
                          : q.status === "contacted"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <a
                      href={`tel:${q.phone}`}
                      className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg font-bold text-xs transition-colors"
                    >
                      <span>Call {q.phone}</span>
                    </a>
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
