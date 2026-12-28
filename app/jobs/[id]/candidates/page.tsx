"use client";
import { useState, useEffect, use } from "react";
import Link from "next/link";

interface CandidateApp {
  id: string;
  matchScore: number;
  matchReason: string;
  stage: string;
  status: string;
  candidate: {
    id: string;
    name: string;
    email: string;
    skills: string;
    experience: string;
  };
}

export default function JobCandidatesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: jobId } = use(params);
  const [job, setJob] = useState<any>(null);
  const [applications, setApplications] = useState<CandidateApp[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Quick screening modal state
  const [showScreenModal, setShowScreenModal] = useState(false);
  const [candidateName, setCandidateName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [screening, setScreening] = useState(false);

  useEffect(() => {
    fetchData();
  }, [jobId]);

  const fetchData = async () => {
    try {
      const [jobRes, candRes] = await Promise.all([
        fetch(`/api/jobs/${jobId}`),
        fetch(`/api/jobs/${jobId}/candidates`),
      ]);

      const jobData = await jobRes.json();
      const candData = await candRes.json();

      if (jobData.success) setJob(jobData.job);
      if (candData.success) setApplications(candData.applications);
    } catch (err) {
      setError("Failed to load candidate pipeline.");
    } finally {
      setLoading(false);
    }
  };

  const handleScreenCV = async (e: React.FormEvent) => {
    e.preventDefault();
    setScreening(true);
    setError("");

    try {
      const res = await fetch("/api/candidates/screen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId,
          candidateName,
          candidateEmail,
          resumeText,
          fileName: "paste-resume.txt",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || "Screening failed");
        return;
      }

      setCandidateName("");
      setCandidateEmail("");
      setResumeText("");
      setShowScreenModal(false);
      fetchData();
    } catch (err) {
      setError("Network error during screening.");
    } finally {
      setScreening(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center font-sans">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center animate-pulse mx-auto mb-4 text-emerald-400 font-bold">
            H
          </div>
          <p className="text-slate-400 text-sm">Loading AI Recruitment Pipeline...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-emerald-500/25">
                H
              </div>
              <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Hirenza<span className="text-emerald-400">.ai</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href={`/jobs/${jobId}`} className="text-sm text-slate-300 hover:text-emerald-400 transition-colors">
              ← Job Details
            </Link>
            <button
              onClick={() => setShowScreenModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20"
            >
              + Screen New CV with AI
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
              AI Pipeline
            </span>
            <span className="text-slate-400 text-sm">• {job?.title || "Job Opening"}</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Candidate Screening & Matching</h1>
          <p className="text-slate-400 text-sm mt-1">AI-powered match scores ranked by relevance to job requirements.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Candidates List / Pipeline Grid */}
        {applications.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-500 text-2xl font-bold">
              CV
            </div>
            <h3 className="text-lg font-semibold text-slate-200 mb-1">No candidates screened yet</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">
              Click &quot;Screen New CV with AI&quot; above to paste a candidate resume and let Hirenza AI extract skills and calculate match scores instantly.
            </p>
            <button
              onClick={() => setShowScreenModal(true)}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all"
            >
              Screen First CV
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {applications.map((app) => {
              let skillsArr: string[] = [];
              try {
                skillsArr = JSON.parse(app.candidate.skills);
              } catch {
                skillsArr = [];
              }

              const scoreColor =
                app.matchScore >= 80
                  ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
                  : app.matchScore >= 60
                  ? "text-amber-400 bg-amber-500/10 border-amber-500/30"
                  : "text-red-400 bg-red-500/10 border-red-500/30";

              return (
                <div
                  key={app.id}
                  className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-slate-100">{app.candidate.name}</h3>
                      <span className="text-xs text-slate-400">{app.candidate.email}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-medium uppercase tracking-wider">
                        {app.stage}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 italic bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
                      &quot;{app.matchReason}&quot;
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {skillsArr.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 text-xs font-medium border border-slate-700/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-6 justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 border-slate-800">
                    <div className="text-center px-4 py-2 rounded-xl bg-slate-950/60 border border-slate-800">
                      <div className={`text-2xl font-black ${scoreColor.split(" ")[0]}`}>
                        {app.matchScore}%
                      </div>
                      <div className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">Match Score</div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-slate-400 text-right">Status: <strong className="text-emerald-400 capitalize">{app.status}</strong></span>
                      <div className="flex gap-2">
                        <Link
                          href={`/jobs/${jobId}/candidates/${app.id}/interview`}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/20 transition-all text-center"
                        >
                          AI Interview Prep
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Screen CV Modal */}
      {showScreenModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Screen Candidate CV with AI</h2>
              <button
                onClick={() => setShowScreenModal(false)}
                className="text-slate-400 hover:text-slate-100 text-sm font-semibold"
              >
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleScreenCV} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Candidate Name *</label>
                  <input
                    type="text"
                    required
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="e.g. Ali Khan"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Candidate Email *</label>
                  <input
                    type="email"
                    required
                    value={candidateEmail}
                    onChange={(e) => setCandidateEmail(e.target.value)}
                    placeholder="e.g. ali@example.com"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Resume / CV Text *</label>
                <textarea
                  required
                  rows={6}
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste candidate resume content here (experience, tech stack, education)..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm focus:outline-none focus:border-emerald-500 resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowScreenModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-sm font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={screening}
                  className="px-6 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold text-sm transition-all"
                >
                  {screening ? "Analyzing CV with AI..." : "Run AI Screen"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
