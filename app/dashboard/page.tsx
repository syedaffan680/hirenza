"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Job = {
  id: string;
  title: string;
  description: string;
  requirements: string;
  employmentType: string;
  experienceLevel: string;
  salaryRange?: string;
  status: string;
  createdAt: string;
};

export default function DashboardPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiCredits, setAiCredits] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      try {
        const [jobsRes, companyRes] = await Promise.all([
          fetch("/api/jobs"),
          fetch("/api/company")
        ]);
        const jobsData = await jobsRes.json();
        const companyData = await companyRes.json();

        if (jobsData.success) setJobs(jobsData.jobs);
        if (companyData.success) setAiCredits(companyData.company.aiCredits);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      await fetch(`/api/jobs/${id}`, { method: "DELETE" });
      setJobs(jobs.filter((j) => j.id !== id));
    } catch (err) {
      console.error("Failed to delete job", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-emerald-500/25">
              H
            </div>
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Hirenza<span className="text-emerald-400">.ai</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-300">
            <Link href="/billing" className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium hover:bg-emerald-500/20 transition-all flex items-center gap-2">
              <span>✨</span>
              <span>{aiCredits !== null ? `${aiCredits} Credits` : "Loading..."}</span>
            </Link>
            <span className="hidden sm:inline">Welcome back!</span>
            <button
              onClick={async () => {
                await fetch("/api/auth/logout");
                router.push("/login");
              }}
              className="hover:text-emerald-400 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Page heading */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Jobs</h1>
              <p className="text-slate-400 mt-2">Manage your open positions and track candidates.</p>
            </div>
            <Link
              href="/jobs/create"
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all"
            >
              + Create New Job
            </Link>
          </div>

          {/* Jobs grid */}
          {loading ? (
            <div className="text-slate-400 py-16 text-center">Loading jobs…</div>
          ) : jobs.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-slate-800 rounded-2xl">
              <p className="text-slate-400">No jobs yet. Create your first job posting to get started.</p>
              <Link
                href="/jobs/create"
                className="inline-block mt-6 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all"
              >
                + Create New Job
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <div key={job.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col gap-4 hover:border-emerald-500/40 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold leading-tight">{job.title}</h3>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wide">
                      {job.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">{job.description}</p>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800">{job.employmentType}</span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800">{job.experienceLevel}</span>
                    {job.salaryRange && (
                      <span className="px-2.5 py-1 rounded-lg bg-slate-800">{job.salaryRange}</span>
                    )}
                  </div>
                  <div className="mt-auto flex items-center gap-3 pt-2 border-t border-slate-800/60">
                    <Link
                      href={`/jobs/${job.id}`}
                      className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      View & Screen CVs
                    </Link>
                    <button
                      onClick={() => handleDelete(job.id)}
                      className="text-sm text-slate-500 hover:text-red-400 transition-colors ml-auto"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 px-6 text-center text-sm text-slate-500">
        Hirenza.ai — Intelligent Recruitment & AI Hiring Ecosystem
      </footer>
    </div>
  );
}
