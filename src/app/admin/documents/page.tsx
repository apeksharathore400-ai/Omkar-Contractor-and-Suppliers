"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AdminDocument } from "@/types/database";
import {
  FileText,
  Upload,
  Download,
  Trash2,
  Search,
  Filter,
  CheckCircle2,
  HardHat,
  Eye,
  Plus,
  AlertCircle,
} from "lucide-react";

// Default initial documents for labour contractor compliance & factory agreements
const initialAdminDocs: AdminDocument[] = [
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

export default function AdminDocumentsPage() {
  const [documents, setDocuments] = useState<AdminDocument[]>([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // New Document Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<AdminDocument["category"]>("compliance");
  const [notes, setNotes] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Load from localStorage or initialize
  useEffect(() => {
    const saved = localStorage.getItem("omkar_admin_docs");
    if (saved) {
      try {
        setDocuments(JSON.parse(saved));
      } catch (e) {
        setDocuments(initialAdminDocs);
      }
    } else {
      setDocuments(initialAdminDocs);
      localStorage.setItem("omkar_admin_docs", JSON.stringify(initialAdminDocs));
    }
  }, []);

  const saveDocs = (newDocs: AdminDocument[]) => {
    setDocuments(newDocs);
    localStorage.setItem("omkar_admin_docs", JSON.stringify(newDocs));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Please select a file to upload.");
      return;
    }

    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result as string;
      const newDoc: AdminDocument = {
        id: "doc-" + Date.now(),
        title: title || selectedFile.name,
        category,
        file_name: selectedFile.name,
        file_size: (selectedFile.size / (1024 * 1024)).toFixed(2) + " MB",
        file_url: base64Data,
        uploaded_at: new Date().toISOString(),
        notes: notes || undefined,
      };

      const updated = [newDoc, ...documents];
      saveDocs(updated);

      // Reset
      setTitle("");
      setNotes("");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setIsUploading(false);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    };

    reader.readAsDataURL(selectedFile);
  };

  const handleDownload = (doc: AdminDocument) => {
    const a = document.createElement("a");
    a.href = doc.file_url;
    a.download = doc.file_name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this document?")) {
      const updated = documents.filter((d) => d.id !== id);
      saveDocs(updated);
    }
  };

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.file_name.toLowerCase().includes(search.toLowerCase()) ||
      (doc.notes && doc.notes.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = categoryFilter === "all" || doc.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Document Repository & Compliance Vault
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Secure admin document storage: upload licences, agreements, wage sheets, and download them instantly.
          </p>
        </div>
      </div>

      {/* Upload Box */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Upload New Document
            </h2>
            <p className="text-xs text-slate-500">
              Supported formats: PDF, DOCX, XLSX, JPG, PNG (Statutory filings, client agreements, audit packs)
            </p>
          </div>
        </div>

        {uploadSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Document uploaded successfully and ready for download from the dashboard table below!</span>
          </div>
        )}

        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Document Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Form XXIV Return / Labour Licence Renewal"
                className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AdminDocument["category"])}
                className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white"
              >
                <option value="compliance">General Compliance</option>
                <option value="labour_licence">Labour Licence (CLRA)</option>
                <option value="gst">GST Filings & Certificates</option>
                <option value="esic_pf">ESIC / EPF Challans</option>
                <option value="wage_sheet">Wage & Register of Workers</option>
                <option value="contract">Client SLA & Contracts (BPlast/Cyano)</option>
                <option value="other">Other Document</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select File (PDF / Image / Sheet) *
              </label>
              <input
                type="file"
                required
                ref={fileInputRef}
                onChange={handleFileChange}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Internal Notes / Reference Details
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Shared with Cyano Pharma audit committee on 20th Oct"
              className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isUploading}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-sm transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploading ? "Uploading Document..." : "Save & Add to Dashboard"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search uploaded documents by name, title, or notes..."
            className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium bg-white w-full sm:w-auto"
          >
            <option value="all">All Document Categories</option>
            <option value="compliance">General Compliance</option>
            <option value="labour_licence">Labour Licence</option>
            <option value="gst">GST</option>
            <option value="esic_pf">ESIC / EPF</option>
            <option value="wage_sheet">Wage Sheet</option>
            <option value="contract">Contracts (BPlast / Cyano)</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">
            Available Documents ({filteredDocs.length})
          </h3>
          <span className="text-xs text-slate-500">
            Directly downloadable for audit, inspections & client reporting
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
                <th className="p-4">Document Title & Filename</th>
                <th className="p-4">Category</th>
                <th className="p-4">Size</th>
                <th className="p-4">Uploaded Date</th>
                <th className="p-4">Notes</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    No documents found matching the search.
                  </td>
                </tr>
              ) : (
                filteredDocs.map((doc) => (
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
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleDownload(doc)}
                          className="inline-flex items-center gap-1.5 bg-industrial-900 hover:bg-industrial-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs shadow-sm transition-colors"
                          title="Download document to computer"
                        >
                          <Download className="w-3.5 h-3.5 text-amber-400" />
                          <span>Download</span>
                        </button>
                        <button
                          onClick={() => handleDelete(doc.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                          title="Delete document"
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
    </div>
  );
}
