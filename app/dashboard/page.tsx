"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";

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
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      try {
        const jobsRes = await fetch("/api/jobs");
        const jobsData = await jobsRes.json();
        if (jobsData.success) setJobs(jobsData.jobs);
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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Page heading */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Active Jobs</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Manage open positions and AI screening pipeline.</p>
          </div>
          <Link
            href="/jobs/create"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
          >
            + Post New Job
          </Link>
        </div>

        {/* Jobs grid */}
        {loading ? (
          <div className="text-slate-400 py-16 text-center font-medium">Synchronizing with hiring engine…</div>
        ) : jobs.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
            <p className="text-slate-500 font-bold">No active positions yet.</p>
            <Link
              href="/jobs/create"
              className="inline-block mt-6 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition-all"
            >
              Post First Job
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-4 hover:shadow-lg hover:border-teal-300 dark:hover:border-teal-700 transition-all">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-black leading-tight">{job.title}</h3>
                  <span className="shrink-0 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900 text-teal-700 dark:text-teal-400 text-[10px] font-black uppercase tracking-widest">
                    {job.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">{job.description}</p>
                <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">{job.employmentType}</span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">{job.experienceLevel}</span>
                </div>
                <div className="mt-auto flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    href={`/jobs/${job.id}`}
                    className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline transition-colors"
                  >
                    View Pipeline
                  </Link>
                  <button
                    onClick={() => handleDelete(job.id)}
                    className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors ml-auto"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-100 dark:border-slate-900 py-10 text-center text-xs font-bold text-slate-400">
        Hirenza.ai Executive Dashboard
      </footer>
    </div>
  );
}
