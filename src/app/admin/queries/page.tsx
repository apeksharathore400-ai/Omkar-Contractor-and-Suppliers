"use client";

import React, { useState, useEffect } from "react";
import { ContactQuery } from "@/types/database";
import {
  MessageSquare,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Eye,
  Trash2,
  X,
} from "lucide-react";

const initialQueries: ContactQuery[] = [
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

export default function AdminQueriesPage() {
  const [queries, setQueries] = useState<ContactQuery[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedQuery, setSelectedQuery] = useState<ContactQuery | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("omkar_admin_queries");
    if (saved) {
      try {
        setQueries(JSON.parse(saved));
      } catch (e) {
        setQueries(initialQueries);
      }
    } else {
      setQueries(initialQueries);
      localStorage.setItem("omkar_admin_queries", JSON.stringify(initialQueries));
    }
  }, []);

  const saveQueries = (newQueries: ContactQuery[]) => {
    setQueries(newQueries);
    localStorage.setItem("omkar_admin_queries", JSON.stringify(newQueries));
  };

  const handleStatusChange = (id: string, newStatus: ContactQuery["status"]) => {
    const updated = queries.map((q) =>
      q.id === id ? { ...q, status: newStatus } : q
    );
    saveQueries(updated);
    if (selectedQuery && selectedQuery.id === id) {
      setSelectedQuery({ ...selectedQuery, status: newStatus });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this query?")) {
      const updated = queries.filter((q) => q.id !== id);
      saveQueries(updated);
    }
  };

  const filteredQueries = queries.filter((q) => {
    const matchesSearch =
      q.name.toLowerCase().includes(search.toLowerCase()) ||
      q.phone.includes(search) ||
      (q.email && q.email.toLowerCase().includes(search.toLowerCase())) ||
      (q.subject && q.subject.toLowerCase().includes(search.toLowerCase())) ||
      q.message.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || q.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Client Inquiries & Contact Queries
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            View and respond to queries received from the website contact form and factory enquiry desks.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search queries by name, phone, email, subject, or message..."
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
            <option value="all">All Query Statuses</option>
            <option value="new">New Inquiries</option>
            <option value="contacted">Contacted / In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Queries Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">
            Incoming Queries ({filteredQueries.length})
          </h3>
          <span className="text-xs text-slate-500">
            Real-time messages sent by Factory Owners & HRs
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
                <th className="p-4">Ref ID</th>
                <th className="p-4">Sender Details</th>
                <th className="p-4">Subject & Message Preview</th>
                <th className="p-4">Received On</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredQueries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    No queries found matching the search.
                  </td>
                </tr>
              ) : (
                filteredQueries.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-mono font-bold text-slate-900">{q.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{q.name}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <a href={`tel:${q.phone}`} className="text-amber-600 font-semibold hover:underline">
                          {q.phone}
                        </a>
                        {q.email && <span>• {q.email}</span>}
                      </div>
                    </td>
                    <td className="p-4 max-w-md">
                      <div className="font-bold text-slate-800 truncate">
                        {q.subject || "General Inquiry"}
                      </div>
                      <p className="text-slate-500 text-[11px] truncate mt-0.5">
                        {q.message}
                      </p>
                    </td>
                    <td className="p-4 text-slate-500 whitespace-nowrap">
                      {new Date(q.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <select
                        value={q.status}
                        onChange={(e) => handleStatusChange(q.id, e.target.value as ContactQuery["status"])}
                        className={`text-[11px] font-bold uppercase rounded-lg px-2.5 py-1 border border-transparent focus:outline-none ${
                          q.status === "new"
                            ? "bg-amber-100 text-amber-800"
                            : q.status === "contacted"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="p-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedQuery(q)}
                          className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg font-bold text-xs transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                        <button
                          onClick={() => handleDelete(q.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Query Detail Modal */}
      {selectedQuery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-amber-600">
                  {selectedQuery.id}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Query from {selectedQuery.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedQuery(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Phone Number:</span>
                <a href={`tel:${selectedQuery.phone}`} className="font-bold text-amber-600 underline">
                  {selectedQuery.phone}
                </a>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Email:</span>
                <span className="font-bold text-slate-900">{selectedQuery.email || "—"}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
              <span className="text-slate-400 block mb-1">Subject:</span>
              <span className="font-bold text-slate-900 block mb-3">
                {selectedQuery.subject || "General Inquiry"}
              </span>

              <span className="text-slate-400 block mb-1">Full Message:</span>
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                {selectedQuery.message}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500">Status:</span>
                <select
                  value={selectedQuery.status}
                  onChange={(e) => handleStatusChange(selectedQuery.id, e.target.value as ContactQuery["status"])}
                  className="p-2 border rounded-lg text-xs font-bold"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedQuery(null)}
                className="bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-4 py-2 rounded-xl text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
