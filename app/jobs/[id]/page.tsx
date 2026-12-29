"use client"

import { useEffect, useState, use } from "react";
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

export default function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadJob() {
      try {
        const res = await fetch(`/api/jobs/${id}`);
        const data = await res.json();
        if (data.success) {
          setJob(data.job);
          setLoading(false);
        }
      } catch (err) {
        console.error("Failed to load job", err);
        setLoading(false);
      }
    }
    loadJob();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-8 text-center">
          <p className="text-xl text-slate-500">Loading job details…</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-8 text-center">
          <p className="text-xl text-slate-500">Job not found.</p>
          <Link href="/dashboard" className="inline-block mt-6 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-medium">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-emerald-500/25">
              H
            </div>
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Hirenza<span className="text-emerald-400">.ai</span>
            </span>
          </div>

          <Link href="/dashboard" className="text-sm text-slate-300 hover:text-emerald-400 transition-colors">
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Job details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
            <div className="lg:w-2/3">
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <h2 className="text-2xl font-bold leading-tight">{job.title}</h2>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wide">
                    {job.status}
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed">{job.description}</p>
                <p className="text-sm text-slate-500 mt-6">
                  <strong>Employment Type:</strong> {job.employmentType} •
                  <strong>Level:</strong> {job.experienceLevel}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  <strong>Salary:</strong> {job.salaryRange || "Not specified"}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  <strong>Requirements:</strong>
                </p>
                <ul className="mt-2 pl-6 text-sm text-slate-400">
                  {job.requirements.split("\n").filter(Boolean).map((line, i) => (
                    <li key={i} className="mb-1">{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Job actions */}
            <div className="lg:w-1/3 flex flex-col gap-4">
              <Link
                href={`/jobs/${id}/candidates`}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all"
              >
                <p className="font-semibold text-lg mb-2">Screen Candidates</p>
                <p className="text-slate-400 text-sm">Upload CVs and let AI rank candidates for this job.</p>
              </Link>

              <button
                onClick={() => router.push("/jobs/create")}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all"
              >
                <p className="font-semibold text-lg mb-2">Edit Job</p>
                <p className="text-slate-400 text-sm">Update this job's details.</p>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-slate-800/50 py-8 px-6 text-center text-sm text-slate-500">
        Hirenza.ai — Intelligent Recruitment & AI Hiring Ecosystem
      </footer>
    </div>
  );
}
