"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Lock, Mail, HardHat, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@omkarcontractor.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Simple demo auth check for local development & review
    setTimeout(() => {
      if (email.trim() && password.length >= 6) {
        localStorage.setItem("admin_auth", JSON.stringify({ email, loggedInAt: Date.now() }));
        router.push("/admin");
      } else {
        setError("Invalid credentials. Please check your email and password.");
        setLoading(false);
      }
    }, 400);
  };

  const handleQuickDemoLogin = () => {
    localStorage.setItem("admin_auth", JSON.stringify({ email: "admin@omkarcontractor.com", loggedInAt: Date.now() }));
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
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs text-center">
            {error}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-sm p-3.5 pl-10 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                placeholder="••••••••"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3.5 px-6 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 mt-2 shadow-lg"
          >
            {loading ? "Authenticating..." : "Sign In to Admin Panel"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Instant Demo Access Button */}
        <div className="mt-6 pt-6 border-t border-slate-700 text-center">
          <p className="text-xs text-slate-400 mb-3">
            Testing or reviewing the application?
          </p>
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors border border-slate-600"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>One-Click Demo Admin Login</span>
          </button>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-white underline"
          >
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
