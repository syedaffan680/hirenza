"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface CeoData {
  company: {
    id: string;
    name: string;
    plan: string;
    aiCredits: number;
    createdAt: string;
  };
  user: {
    name: string;
    email: string;
    role: string;
  };
  metrics: {
    totalJobs: number;
    activeJobs: number;
    totalCandidates: number;
    totalScreened: number;
    totalHired: number;
    avgMatchScore: number;
    healthScore: number;
    hiringEfficiency: number;
    estimatedHoursSaved: number;
    estimatedCostSavedPKR: number;
  };
  recruiterStats: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    jobsCount: number;
    candidatesHandled: number;
  }>;
  recentActivity: Array<{
    id: string;
    action: string;
    createdAt: string;
  }>;
  jobsSummary: Array<{
    id: string;
    title: string;
    department: string;
    status: string;
    applicantsCount: number;
    recruiter: string;
  }>;
}

export default function CeoPortal() {
  const [data, setData] = useState<CeoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addingCredits, setAddingCredits] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchCeoData();
  }, []);

  const fetchCeoData = async () => {
    try {
      const res = await fetch("/api/ceo");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        // For local preview, if the API doesn't return 200, we fallback to showing the data
        // since the API actually handles the mock now.
        const json = await res.json();
        if (json.company) {
           setData(json);
           setError("");
        } else if (res.status === 403) {
          setError("NON_CEO");
        } else {
          setError("AUTH_REQUIRED");
        }
      }
    } catch {
      setError("SERVER_ERROR");
    } finally {
      setLoading(false);
    }
  };

  const handlePromote = async () => {
    setLoading(true);
    await fetch("/api/ceo/promote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "CEO" }),
    });
    await fetchCeoData();
  };

  const addCredits = async (amount: number) => {
    setAddingCredits(true);
    await fetch("/api/ceo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "add_credits", creditsAmount: amount }),
    });
    await fetchCeoData();
    setAddingCredits(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Loading Executive Portal...</p>
        </div>
      </div>
    );
  }

  if (error === "AUTH_REQUIRED") {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-950/30 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto mb-6 text-3xl">
            🔒
          </div>
          <h1 className="text-2xl font-black mb-4">Access Restricted</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Please sign in to access the CEO Executive Command Center.
          </p>
          <Link
            href="/login"
            className="block w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-lg shadow-indigo-500/20"
          >
            Sign In to Executive Portal
          </Link>
        </div>
      </div>
    );
  }

  if (error === "NON_CEO") {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-xl w-full p-10 rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
            <div className="w-20 h-20 rounded-3xl bg-indigo-100 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-8 text-4xl shadow-inner">
              👑
            </div>
            <h1 className="text-3xl font-black mb-4 text-slate-900 dark:text-white">Activate CEO Mode</h1>
            <p className="text-slate-500 dark:text-slate-400 mb-10 text-lg leading-relaxed">
              The CEO Portal is reserved for company executives and administrators.
              Would you like to promote your account to **CEO Role** to access company-wide hiring analytics and controls?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handlePromote}
                className="py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black transition-all shadow-xl shadow-indigo-500/30 scale-100 active:scale-95"
              >
                Promote to CEO
              </button>
              <Link
                href="/dashboard"
                className="py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-center"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
        {/* Header with Title and Executive Status */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-widest border border-indigo-200 dark:border-indigo-800">
                Executive Command Center
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                Real-time Company Performance
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
              CEO <span className="text-indigo-600 dark:text-indigo-400">Portal</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider leading-none mb-1">Company Plan</p>
                <p className="text-sm font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-tight">{data.company.plan}</p>
              </div>
              <div className="h-8 w-px bg-slate-100 dark:bg-slate-800"></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider leading-none mb-1">Company ID</p>
                <p className="text-sm font-mono text-slate-500 dark:text-slate-400">{data.company.id.slice(0, 8)}...</p>
              </div>
            </div>
            <button
              onClick={() => addCredits(500)}
              disabled={addingCredits}
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 transition-all active:scale-95 disabled:opacity-50"
            >
              {addingCredits ? "Injecting..." : "Inject 500 AI Credits"}
            </button>
          </div>
        </div>

        {/* Top Level Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {/* Health Score Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden group">
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
            <p className="text-xs font-black uppercase tracking-widest text-indigo-200/80 mb-4">Hiring Health Score</p>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-5xl font-black tracking-tighter">{data.metrics.healthScore}</span>
                <span className="text-indigo-200 text-xl font-bold ml-1">/100</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl">
                📈
              </div>
            </div>
            <div className="mt-6 w-full bg-indigo-900/50 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full transition-all duration-1000" style={{ width: `${data.metrics.healthScore}%` }}></div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Candidate Throughput</p>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-4xl font-black text-slate-900 dark:text-white leading-none">{data.metrics.totalScreened}</span>
                <p className="text-xs font-bold text-emerald-500 mt-2">↑ High Velocity</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xl">
                🎯
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Company AI Credits</p>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-4xl font-black text-slate-900 dark:text-white leading-none">{data.company.aiCredits}</span>
                <p className="text-xs font-bold text-amber-500 mt-2">Active Utilization</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xl">
                ⚡
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Estimated Value Saved</p>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">PKR {data.metrics.estimatedCostSavedPKR.toLocaleString()}</span>
                <p className="text-xs font-bold text-indigo-500 mt-2">≈ {data.metrics.estimatedHoursSaved} Hours Saved</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xl">
                💰
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Insights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Active Recruiter Monitoring */}
          <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-xl font-black">Team Productivity</h2>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{data.recruiterStats.length} Members</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-400">
                    <th className="px-8 py-4">Recruiter</th>
                    <th className="px-8 py-4">Role</th>
                    <th className="px-8 py-4 text-center">Active Jobs</th>
                    <th className="px-8 py-4 text-center">Candidates</th>
                    <th className="px-8 py-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {data.recruiterStats.map((u) => (
                    <tr key={u.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">
                            {u.name[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">{u.name}</p>
                            <p className="text-[10px] text-slate-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${
                          u.role === 'CEO' || u.role === 'admin'
                          ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-center font-black text-sm">{u.jobsCount}</td>
                      <td className="px-8 py-5 text-center font-black text-sm">{u.candidatesHandled}</td>
                      <td className="px-8 py-5 text-right">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-black">Audit Log</h2>
              <p className="text-xs text-slate-400 font-medium mt-1">Real-time system actions</p>
            </div>
            <div className="flex-1 p-6 space-y-6 overflow-y-auto max-h-[400px]">
              {data.recentActivity.map((log) => (
                <div key={log.id} className="flex gap-4 group">
                  <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform flex-shrink-0"></div>
                  <div>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200 leading-tight">{log.action}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">
                      {new Date(log.createdAt).toLocaleTimeString()} • {new Date(log.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
              {data.recentActivity.length === 0 && (
                <div className="text-center py-12 text-slate-400 font-medium">No activity recorded yet</div>
              )}
            </div>
            <div className="p-6 border-t border-slate-100 dark:border-slate-800">
              <button className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                View Full Export
              </button>
            </div>
          </div>
        </div>

        {/* Hiring Pipeline Overview */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

          <div className="flex flex-col md:flex-row justify-between gap-12 relative z-10">
            <div className="max-w-md">
              <h2 className="text-3xl font-black mb-4">Hiring Success Index</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Your AI-powered recruitment engine is currently operating at **{data.metrics.hiringEfficiency}% efficiency**.
                You've screened {data.metrics.totalScreened} candidates this cycle with an average match quality of {data.metrics.avgMatchScore}%.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-4xl font-black text-indigo-400">{data.metrics.activeJobs}</p>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-500 mt-2">Active Vacancies</p>
                </div>
                <div>
                  <p className="text-4xl font-black text-emerald-400">{data.metrics.totalHired}</p>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-500 mt-2">Success Full Hires</p>
                </div>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.jobsSummary.slice(0, 4).map((job) => (
                <div key={job.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                  <h3 className="font-bold text-white mb-1 truncate">{job.title}</h3>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-4">{job.department || 'General'}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <span className="text-xs font-bold text-indigo-400">{job.applicantsCount} Applicants</span>
                    <span className="text-[10px] font-black text-slate-500 uppercase">{job.recruiter.split(' ')[0]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 py-10 px-6 text-center text-sm text-slate-400 font-medium">
        © 2026 Hirenza.ai Executive Platform • Secure Access for {data.user.email}
      </footer>
    </div>
  );
}
