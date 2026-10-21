"use client";

import React, { useState } from "react";
import { initialRequests } from "@/lib/supabase/mockDb";
import { ManpowerRequest, RequestStatus } from "@/types/database";
import {
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  FileSpreadsheet,
  X,
  Phone,
  Mail,
  Building,
  Calendar,
} from "lucide-react";

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<ManpowerRequest[]>(initialRequests);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedRequest, setSelectedRequest] = useState<ManpowerRequest | null>(null);

  // Status update handler
  const handleStatusChange = (id: string, newStatus: RequestStatus) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: newStatus, updated_at: new Date().toISOString() } : r
      )
    );
    if (selectedRequest && selectedRequest.id === id) {
      setSelectedRequest((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  // Filtered list
  const filteredRequests = requests.filter((r) => {
    const matchesSearch =
      r.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.contact_person.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.phone.includes(searchQuery) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "all" || r.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Real CSV Export
  const handleExportCSV = () => {
    const headers = [
      "ID",
      "Company Name",
      "Contact Person",
      "Phone",
      "Email",
      "Worker Category",
      "Worker Count",
      "Factory Location",
      "Duration",
      "Start Date",
      "Status",
      "Notes",
      "Created At",
    ];

    const rows = filteredRequests.map((r) => [
      r.id,
      `"${r.company_name.replace(/"/g, '""')}"`,
      `"${r.contact_person.replace(/"/g, '""')}"`,
      r.phone,
      r.email,
      r.worker_category,
      r.worker_count,
      `"${r.factory_location.replace(/"/g, '""')}"`,
      `"${r.duration_type.replace(/"/g, '""')}"`,
      r.tentative_start_date,
      r.status,
      `"${(r.notes || "").replace(/"/g, '""')}"`,
      r.created_at,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `manpower_requests_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Title & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Manpower Requisitions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review, update status, and export client staffing requests.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export to CSV ({filteredRequests.length})</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by company, contact person, or phone..."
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
            <option value="all">All Statuses</option>
            <option value="new">New Inquiries</option>
            <option value="in_progress">In Progress</option>
            <option value="fulfilled">Fulfilled</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
                <th className="p-4">Ref ID</th>
                <th className="p-4">Company Name</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Requirement</th>
                <th className="p-4">Plant Location</th>
                <th className="p-4">Status & Update</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No matching manpower requests found.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-mono font-bold text-slate-900">{req.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{req.company_name}</div>
                      <div className="text-[11px] text-slate-400">
                        Date: {new Date(req.created_at).toLocaleDateString()}
                      </div>
                    </td>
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
                      <select
                        value={req.status}
                        onChange={(e) => handleStatusChange(req.id, e.target.value as RequestStatus)}
                        className={`text-[11px] font-bold uppercase rounded-lg px-2.5 py-1.5 border border-transparent focus:outline-none ${
                          req.status === "new"
                            ? "bg-amber-100 text-amber-800"
                            : req.status === "in_progress"
                            ? "bg-blue-100 text-blue-800"
                            : req.status === "fulfilled"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In Progress</option>
                        <option value="fulfilled">Fulfilled</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedRequest(req)}
                        className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg font-bold text-xs transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-amber-600">
                  {selectedRequest.id}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {selectedRequest.company_name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Contact Person:</span>
                <span className="font-bold text-slate-900">{selectedRequest.contact_person}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Phone Number:</span>
                <a href={`tel:${selectedRequest.phone}`} className="font-bold text-amber-600 underline">
                  {selectedRequest.phone}
                </a>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Email:</span>
                <a href={`mailto:${selectedRequest.email}`} className="font-bold text-slate-900">
                  {selectedRequest.email}
                </a>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Required Headcount:</span>
                <span className="font-bold text-slate-900">
                  {selectedRequest.worker_count} Workers ({selectedRequest.worker_category})
                </span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Engagement Duration:</span>
                <span className="font-bold text-slate-900">{selectedRequest.duration_type}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-slate-400 block mb-1">Tentative Start Date:</span>
                <span className="font-bold text-slate-900">{selectedRequest.tentative_start_date}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
              <span className="text-slate-400 block mb-1">Factory Location:</span>
              <span className="font-medium text-slate-800">{selectedRequest.factory_location}</span>
            </div>

            {selectedRequest.notes && (
              <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-200/60 text-xs">
                <span className="text-amber-800 font-bold block mb-1">Client Shift & Operational Notes:</span>
                <span className="text-slate-700">{selectedRequest.notes}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500">Change Status:</span>
                <select
                  value={selectedRequest.status}
                  onChange={(e) => handleStatusChange(selectedRequest.id, e.target.value as RequestStatus)}
                  className="p-2 border rounded-lg text-xs font-bold"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="fulfilled">Fulfilled</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedRequest(null)}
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
