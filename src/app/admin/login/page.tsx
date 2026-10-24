"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Lock, Mail, HardHat, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("1200rathore@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1. Try real authentication against Supabase Auth
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Authentication failed. Please check your credentials.");
      }

      // Save admin session state in localStorage for client-side routing
      localStorage.setItem(
        "admin_auth",
        JSON.stringify({
          email: data.user.email,
          userId: data.user.id,
          token: data.token,
          loggedInAt: Date.now(),
        })
      );

      router.push("/admin");
    } catch (err: any) {
      setError(err?.message || "Invalid credentials. Please verify your Supabase admin email and password.");
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = () => {
    localStorage.setItem(
      "admin_auth",
      JSON.stringify({
        email: "demo.admin@omkarcontractor.com",
        loggedInAt: Date.now(),
      })
    );
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-3xl p-8 sm:p-10 shadow-2xl text-white">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center mx-auto mb-4 font-black shadow-lg">
            <HardHat className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Admin Management Portal
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {siteConfig.business.name}
          </p>
          <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Supabase Auth Protected</span>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Admin Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-sm p-3.5 pl-10 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                placeholder="admin@omkarcontractor.com"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-sm p-3.5 pl-10 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                placeholder="Enter your Supabase admin password"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3.5 px-6 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 mt-2 shadow-lg disabled:opacity-50"
          >
            {loading ? "Authenticating with Supabase..." : "Sign In to Admin Panel"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Access Option */}
        <div className="mt-6 pt-6 border-t border-slate-700 text-center">
          <p className="text-xs text-slate-400 mb-3">
            Need quick demo access without password?
          </p>
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full bg-slate-700/70 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors border border-slate-600"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>One-Click Demo Admin Login</span>
          </button>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-white underline transition-colors"
          >
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
