"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BillingPage() {
  const [company, setCompany] = useState<any>(null);
  const [usageLogs, setUsageLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const res = await fetch("/api/company");
      const data = await res.json();
      if (data.success) {
        setCompany(data.company);
        setUsageLogs(data.usageLogs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = (planName: string) => {
    alert(`Upgrading to ${planName} plan (Mock billing checkout in PKR).`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-emerald-500/25">
                H
              </div>
              <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Hirenza<span className="text-emerald-400">.ai</span>
              </span>
            </Link>
          </div>
          <Link href="/dashboard" className="text-sm text-slate-300 hover:text-emerald-400 transition-colors">
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight">Billing & Subscription</h1>
          <p className="text-slate-400 mt-2">Manage your plan, check AI credit balance, and view usage logs.</p>
        </div>

        {loading ? (
          <div className="text-slate-400 py-12">Loading billing details...</div>
        ) : (
          <div className="space-y-12">
            {/* Current Plan & Credits Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase font-semibold text-slate-500 tracking-wider">Current Plan</span>
                  <h2 className="text-2xl font-bold text-white capitalize mt-1">{company?.plan || "Free"} Plan</h2>
                  <p className="text-slate-400 text-sm mt-2">Access to standard AI recruitment features and candidate pipeline.</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-sm text-slate-400">Status: <strong className="text-emerald-400">Active</strong></span>
                  <span className="text-xs text-slate-500">PKR Billing</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase font-semibold text-slate-500 tracking-wider">AI Credits Balance</span>
                  <h2 className="text-3xl font-black text-emerald-400 mt-1">{company?.aiCredits || 0} Credits</h2>
                  <p className="text-slate-400 text-sm mt-2">Used for CV parsing, candidate match scoring, and AI interview prep.</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Auto-refreshes monthly</span>
                  <button onClick={() => alert("Credit top-up coming soon!")} className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">
                    + Top Up Credits
                  </button>
                </div>
              </div>
            </div>

            {/* Pricing Tiers */}
            <div>
              <h2 className="text-xl font-bold mb-6">Available Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col">
                  <h3 className="text-lg font-bold text-white">Starter</h3>
                  <div className="my-4"><span className="text-3xl font-black">PKR 2,999</span><span className="text-slate-400 text-sm">/mo</span></div>
                  <p className="text-slate-400 text-sm mb-6">For growing startups & small businesses.</p>
                  <button onClick={() => handleUpgrade("Starter")} className="mt-auto w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-sm transition-all">
                    Upgrade to Starter
                  </button>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900 border-2 border-emerald-500 flex flex-col relative shadow-xl shadow-emerald-500/10">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider">Most Popular</span>
                  <h3 className="text-lg font-bold text-white">Growth</h3>
                  <div className="my-4"><span className="text-3xl font-black">PKR 7,999</span><span className="text-slate-400 text-sm">/mo</span></div>
                  <p className="text-slate-400 text-sm mb-6">For expanding teams and active hiring.</p>
                  <button onClick={() => handleUpgrade("Growth")} className="mt-auto w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all">
                    Upgrade to Growth
                  </button>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col">
                  <h3 className="text-lg font-bold text-white">Business</h3>
                  <div className="my-4"><span className="text-3xl font-black">PKR 14,999</span><span className="text-slate-400 text-sm">/mo</span></div>
                  <p className="text-slate-400 text-sm mb-6">For recruitment agencies & enterprises.</p>
                  <button onClick={() => handleUpgrade("Business")} className="mt-auto w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold text-sm transition-all">
                    Upgrade to Business
                  </button>
                </div>
              </div>
            </div>

            {/* Usage Logs */}
            <div>
              <h2 className="text-xl font-bold mb-4">AI Usage Logs</h2>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                {usageLogs.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 text-sm">No usage activity recorded yet.</div>
                ) : (
                  <div className="divide-y divide-slate-800">
                    {usageLogs.map((log: any) => (
                      <div key={log.id} className="p-4 flex items-center justify-between text-sm">
                        <div>
                          <span className="font-semibold text-slate-200 capitalize">{log.action.replace("_", " ")}</span>
                          <span className="text-slate-500 text-xs ml-3">{new Date(log.createdAt).toLocaleString()}</span>
                        </div>
                        <span className="text-red-400 font-medium text-xs">-{log.tokens} credit</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-12 border-t border-slate-800/50 py-8 px-6 text-center text-sm text-slate-500">
        Hirenza.ai — Intelligent Recruitment & AI Hiring Ecosystem
      </footer>
    </div>
  );
}
