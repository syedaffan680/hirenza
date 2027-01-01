import Link from "next/link";
import Logo from "@/components/Logo";
import "./hallmark-tokens.css";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-teal-100">
      {/*
        Theme 2: Modern Executive (Lattice Inspired)
        Teal & Indigo Gradients, soft cards, generous whitespace, high-end executive typography.
      */}

      <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <Logo size="md" />

          <nav className="hidden lg:flex items-center gap-10 text-sm font-bold text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-teal-600 transition-colors">Product</a>
            <a href="#pricing" className="hover:text-teal-600 transition-colors">Pricing</a>
            <Link href="/ceo" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-black">CEO Command Center</Link>
          </nav>

          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900">Sign In</Link>
            <Link
              href="/register"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white font-black text-sm shadow-lg shadow-teal-600/20 hover:scale-[1.02] active:scale-95 transition-all"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section - Modern Executive */}
        <section className="relative pt-32 pb-32 md:pt-48 md:pb-44 overflow-hidden px-8">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-teal-500/10 to-indigo-500/10 rounded-full blur-[140px] pointer-events-none"></div>

          <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-black uppercase tracking-widest mb-10 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
              Modern Executive Recruitment Ecosystem
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-10">
              High-Performance Hiring, <br />
              <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-indigo-600 bg-clip-text text-transparent">Powered by Neural AI.</span>
            </h1>

            <p className="max-w-2xl text-lg sm:text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-14">
              Hirenza.ai combines automated CV parsing, explainable candidate match scoring, and executive command analytics for growing enterprises.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5 w-full max-w-md justify-center">
              <Link
                href="/register"
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-base shadow-xl shadow-indigo-600/25 transition-all text-center"
              >
                Get Started Free
              </Link>
              <Link
                href="/ceo"
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-bold text-base shadow-sm hover:bg-slate-50 transition-all text-center"
              >
                Explore CEO Portal
              </Link>
            </div>
          </div>
        </section>

        {/* Modern Executive Feature Grid */}
        <section id="features" className="py-32 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-xs font-black uppercase tracking-[0.25em] text-teal-600 dark:text-teal-400 mb-4">Enterprise Capabilities</h2>
              <h3 className="text-4xl font-black tracking-tight">Built for modern HR and executive leadership</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="p-10 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all">
                <div className="w-14 h-14 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center text-2xl font-black mb-8">
                  ⚡
                </div>
                <h4 className="text-2xl font-black mb-4">Neural CV Screening</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Instantly parse resumes, extract key technical proficiencies, and rank applicants by exact job relevance.
                </p>
              </div>

              <div className="p-10 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center text-2xl font-black mb-8">
                  📊
                </div>
                <h4 className="text-2xl font-black mb-4">CEO Command Center</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Monitor hiring health scores, team pipeline throughput, and AI credit utilization from a single executive dashboard.
                </p>
              </div>

              <div className="p-10 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all">
                <div className="w-14 h-14 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center text-2xl font-black mb-8">
                  🎯
                </div>
                <h4 className="text-2xl font-black mb-4">Smart Interview Assistant</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Automatically generate customized behavioral and technical interview questions tailored to each candidate's background.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing - Modern Executive */}
        <section id="pricing" className="py-32 px-8 border-t border-slate-100 dark:border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-xs font-black uppercase tracking-[0.25em] text-teal-600 mb-4">Simple Investment</h2>
              <h3 className="text-4xl font-black tracking-tight">Transparent pricing in PKR for growing teams</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
              <div className="p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm">
                <h4 className="text-xl font-black">Starter</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 mb-8">For early startups</p>
                <div className="text-4xl font-black tracking-tighter mb-8">PKR 2,999<span className="text-sm text-slate-400 font-medium ml-2">/mo</span></div>
                <ul className="space-y-4 mb-10 flex-1 text-sm font-bold text-slate-600 dark:text-slate-300">
                  <li>✓ 5 Active Job Postings</li>
                  <li>✓ 100 AI CV Screenings</li>
                  <li>✓ Standard AI Matching</li>
                </ul>
                <Link href="/register" className="w-full py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-center hover:bg-slate-200 transition-colors">
                  Get Started
                </Link>
              </div>

              <div className="p-10 rounded-3xl bg-slate-900 text-white flex flex-col shadow-2xl relative scale-105 z-10 border border-slate-800">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-teal-500 text-white text-[10px] font-black uppercase tracking-widest">
                  Most Popular
                </div>
                <h4 className="text-xl font-black">Growth</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 mb-8">For scaling enterprises</p>
                <div className="text-4xl font-black tracking-tighter mb-8">PKR 7,999<span className="text-sm text-slate-500 font-medium ml-2">/mo</span></div>
                <ul className="space-y-4 mb-10 flex-1 text-sm font-bold text-slate-200">
                  <li>✓ 20 Active Job Postings</li>
                  <li>✓ 500 AI CV Screenings</li>
                  <li>✓ CEO Command Center Access</li>
                  <li>✓ Priority Support</li>
                </ul>
                <Link href="/register" className="w-full py-4 rounded-2xl bg-teal-500 text-slate-950 font-black text-center hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/20">
                  Choose Growth
                </Link>
              </div>

              <div className="p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm">
                <h4 className="text-xl font-black">Business</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 mb-8">For agencies</p>
                <div className="text-4xl font-black tracking-tighter mb-8">PKR 14,999<span className="text-sm text-slate-400 font-medium ml-2">/mo</span></div>
                <ul className="space-y-4 mb-10 flex-1 text-sm font-bold text-slate-600 dark:text-slate-300">
                  <li>✓ Unlimited Job Postings</li>
                  <li>✓ Unlimited AI Screenings</li>
                  <li>✓ Multi-User Team Access</li>
                </ul>
                <Link href="/register" className="w-full py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-center hover:bg-slate-200 transition-colors">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 dark:border-slate-800 py-16 px-8 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <Logo size="sm" />
          <p className="text-xs font-bold text-slate-400">© 2026 Hirenza.ai. Modern Executive Hiring Ecosystem.</p>
        </div>
      </footer>
    </div>
  );
}
