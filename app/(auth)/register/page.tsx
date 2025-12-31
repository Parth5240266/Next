"use client";

import Link from "next/link";
import { useState } from "react";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-slate-50 to-sky-50 px-4">
      <div className="w-full max-w-md space-y-6 rounded-3xl bg-white/85 p-8 shadow-2xl shadow-sky-100/60 ring-1 ring-slate-100">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">DocuSense AI</p>
            <p className="text-xs text-slate-500">Start free</p>
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-slate-900">Create account</h1>
          <p className="text-sm text-slate-600">Frontend only. No backend wiring.</p>
        </div>
        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Email</label>
            <Input type="email" placeholder="you@company.com" required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Password</label>
            <Input type="password" placeholder="••••••••" required />
          </div>
          <Button
            type="button"
            fullWidth
            onClick={() => setLoading(true)}
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </Button>
        </form>
        <p className="text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-sky-700">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

