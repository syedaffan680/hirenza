"use client"
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Login failed");
        return;
      }

      // Cookie set in server response automatically by our API
      router.push("/dashboard");
    } catch (err) {
      setError("Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-emerald-500/25">
              H
            </div>
            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Hirenza<span className="text-emerald-400">.ai</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
            <a href="#solutions" className="hover:text-emerald-400 transition-colors">Solutions</a>
            <a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a>
            <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/register"
              className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 rounded-lg transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-36 md:pb-32 overflow-hidden flex flex-col items-center text-center px-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Next-Gen AI Recruitment Platform
        </div>

        <h1 className="max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8">
          Automate CV Screening &amp; Hiring with <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">AI Precision</span>
        </h1>

        <p className="max-w-2xl text-lg sm:text-xl text-slate-400 font-normal leading-relaxed mb-12">
          Stop drowning in hundreds of unqualified CVs. Hirenza.ai uses advanced AI to parse resumes, rank top candidates, generate tailored interview questions, and supercharge your hiring workflow.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md justify-center">
          <button
            onClick={() => router.push("/register")}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-800 font-semibold text-base transition-all text-center"
          >
            Register
          </button>
          <a
            href="#"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base transition-all text-center"
          >
            Get Started Free
          </a>
        </div>

        {/* Social Proof / Stats */}
        <div className="mt-20 pt-12 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl w-full">
          <div>
            <div className="text-3xl font-extrabold text-white">10x</div>
            <div className="text-sm text-slate-400 mt-1">Faster CV Screening</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">99%</div>
            <div className="text-sm text-slate-400 mt-1">AI Parsing Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">70%</div>
            <div className="text-sm text-slate-400 mt-1">Time Saved per Hire</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">PKR 0</div>
            <div className="text-sm text-slate-400 mt-1">Free Tier Available</div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-24 bg-slate-900/50 border-t border-slate-800/80 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">Powerful Capabilities</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Everything You Need to Hire Top Talent</h3>
            <p className="text-slate-400 mt-4 text-base">Built specifically for growing businesses, startups, and recruitment teams to eliminate manual hiring friction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                📄
              </div>
              <h4 className="text-xl font-bold mb-3">AI CV Parsing &amp; Extraction</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Upload multiple resumes instantly. AI extracts skills, experience, education, and contact data with high precision.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                🎯
              </div>
              <h4 className="text-xl font-bold mb-3">Smart Candidate Matching</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Compare candidates directly against job requirements and generate explainable match scores (0-100%).</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                💡
              </div>
              <h4 className="text-xl font-bold mb-3">AI Job Description Generator</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Create professional, bias-free job descriptions tailored to your exact role, requirements, and experience level in seconds.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                🎙️
              </div>
              <h4 className="text-xl font-bold mb-3">AI Interview Assistant</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Automatically generate customized technical and behavioral interview questions based on candidate CVs and job descriptions.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                📊
              </div>
              <h4 className="text-xl font-bold mb-3">Recruitment Pipeline</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Organize applicants into shortlisted, interviewed, rejected, and hired categories with an intuitive Kanban dashboard.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-6 group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <h4 className="text-xl font-bold mb-3">Lightning Fast Workflow</h4>
              <p className="text-slate-400 text-sm leading-relaxed">No more juggling spreadsheets, emails, and WhatsApp. Keep your entire hiring team in sync in one centralized platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 border-t border-slate-800/80 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">Simple Pricing</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Plans Designed for Every Team Size</h3>
            <p className="text-slate-400 mt-4 text-base">Start free and scale as your hiring needs grow. No hidden fees.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Free */}
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col">
              <h4 className="text-lg font-bold">Free</h4>
              <p className="text-slate-400 text-sm mt-1">For trial &amp; small test hires</p>
              <div className="my-6">
                <span className="text-4xl font-black">PKR 0</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 mb-8 flex-1">
                <li>✓ 1 Active Job Posting</li>
                <li>✓ 15 AI CV Screenings</li>
                <li>✓ Basic Candidate Match</li>
                <li>✓ Email Support</li>
              </ul>
              <Link href="/register" className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-center transition-colors">
                Get Started
              </Link>
            </div>

            {/* Starter */}
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col">
              <h4 className="text-lg font-bold">Starter</h4>
              <p className="text-slate-400 text-sm mt-1">For growing startups</p>
              <div className="my-6">
                <span className="text-4xl font-black">PKR 2,999</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 mb-8 flex-1">
                <li>✓ 5 Active Job Postings</li>
                <li>✓ 100 AI CV Screenings</li>
                <li>✓ Advanced AI Matching</li>
                <li>✓ AI Interview Questions</li>
              </ul>
              <Link href="/register" className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-center transition-colors">
                Choose Starter
              </Link>
            </div>

            {/* Growth */}
            <div className="p-8 rounded-2xl bg-slate-950 border-2 border-emerald-500 flex flex-col relative shadow-2xl shadow-emerald-500/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <h4 className="text-lg font-bold">Growth</h4>
              <p className="text-slate-400 text-sm mt-1">For scaling companies</p>
              <div className="my-6">
                <span className="text-4xl font-black">PKR 7,999</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 mb-8 flex-1">
                <li>✓ 20 Active Job Postings</li>
                <li>✓ 500 AI CV Screenings</li>
                <li>✓ Premium Match Scores</li>
                <li>✓ Interview Assistant &amp; Analytics</li>
                <li>✓ Priority Support</li>
              </ul>
              <Link href="/register" className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-center transition-colors">
                Choose Growth
              </Link>
            </div>

            {/* Business */}
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col">
              <h4 className="text-lg font-bold">Business</h4>
              <p className="text-slate-400 text-sm mt-1">For recruitment agencies</p>
              <div className="my-6">
                <span className="text-4xl font-black">PKR 14,999</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 mb-8 flex-1">
                <li>✓ Unlimited Job Postings</li>
                <li>✓ Unlimited AI Screenings</li>
                <li>✓ Team Collaboration Access</li>
                <li>✓ Advanced Recruitment Analytics</li>
                <li>✓ Dedicated Account Manager</li>
              </ul>
              <Link href="/register" className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-center transition-colors">
                Choose Business
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800 py-12 px-6 text-center text-sm text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">Hirenza.ai</span> — Intelligent Recruitment &amp; AI Hiring Ecosystem.
          </div>
          <div>
            © {new Date().getFullYear()} Hirenza.ai. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
