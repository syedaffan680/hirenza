import Link from "next/link";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900">
      {/* Premium Navigation */}
      <header className="border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Logo size="md" />

          <nav className="hidden lg:flex items-center gap-10 text-sm font-bold text-slate-500 dark:text-slate-400">
            <a href="#features" className="hover:text-teal-600 dark:hover:text-teal-400 transition-all">Product</a>
            <a href="#solutions" className="hover:text-teal-600 dark:hover:text-teal-400 transition-all">Solutions</a>
            <a href="#pricing" className="hover:text-teal-600 dark:hover:text-teal-400 transition-all">Pricing</a>
            <Link href="/ceo" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-all">CEO Portal</Link>
          </nav>

          <div className="flex items-center gap-5">
            <Link
              href="/login"
              className="hidden sm:block text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-6 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm transition-all shadow-xl shadow-slate-900/10 dark:shadow-white/5 hover:scale-[1.02] active:scale-95"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section - Lattice Inspired */}
      <section className="relative pt-24 pb-24 md:pt-40 md:pb-40 overflow-hidden px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[150px]"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-800/50 text-teal-600 dark:text-teal-400 text-[11px] font-black uppercase tracking-[0.2em] mb-10 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
            Intelligence at Work
          </div>

          <h1 className="max-w-5xl text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 dark:text-white leading-[0.95] mb-10">
            The platform for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-indigo-600">High-Performance</span> Hiring.
          </h1>

          <p className="max-w-2xl text-xl sm:text-2xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-14 px-4">
            Hirenza.ai unifies AI-driven CV screening, smart candidate matching, and executive hiring analytics into one beautiful, intelligent ecosystem.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 w-full max-w-lg justify-center px-4">
            <Link
              href="/register"
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-lg transition-all shadow-2xl shadow-indigo-500/30 flex items-center justify-center gap-2 group"
            >
              Build Your Team
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link
              href="/ceo"
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-bold text-lg transition-all shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center"
            >
              Explore CEO Portal
            </Link>
          </div>

          {/* Abstract App Preview / Dashboard Mockup */}
          <div className="mt-24 w-full max-w-6xl p-2 sm:p-4 rounded-[40px] bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_0_100px_rgba(0,0,0,0.05)] dark:shadow-[0_0_100px_rgba(0,0,0,0.2)]">
            <div className="aspect-[16/9] w-full rounded-[30px] bg-white dark:bg-slate-950 overflow-hidden flex flex-col border border-slate-100 dark:border-slate-800">
               {/* Simplified Mockup Content */}
               <div className="h-14 border-b border-slate-50 dark:border-slate-900 flex items-center px-6 justify-between bg-slate-50/50 dark:bg-slate-950/50">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400/20"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400/20"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400/20"></div>
                  </div>
                  <div className="w-48 h-3 rounded-full bg-slate-200 dark:bg-slate-800/50"></div>
                  <div className="w-8 h-8 rounded-full bg-teal-500/10"></div>
               </div>
               <div className="flex-1 p-8 grid grid-cols-12 gap-6">
                  <div className="col-span-3 space-y-4">
                    {[1,2,3,4].map(i => <div key={i} className={`h-8 rounded-lg ${i===1 ? 'bg-teal-500/20 w-full' : 'bg-slate-100 dark:bg-slate-900 w-3/4'}`}></div>)}
                  </div>
                  <div className="col-span-9 grid grid-cols-3 gap-6">
                    {[1,2,3].map(i => (
                      <div key={i} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-900 space-y-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10"></div>
                        <div className="h-4 w-3/4 bg-slate-100 dark:bg-slate-900 rounded-md"></div>
                        <div className="h-10 w-full bg-slate-50 dark:bg-slate-950 rounded-md"></div>
                      </div>
                    ))}
                    <div className="col-span-3 h-48 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center">
                      <span className="text-slate-400 font-bold text-sm tracking-widest uppercase">Candidate Pipeline Dashboard</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Enterprise Professional */}
      <section className="py-20 border-t border-slate-100 dark:border-slate-900 px-6 bg-slate-50/30 dark:bg-slate-950/30">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">12m</p>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Time Saved Annually</p>
          </div>
          <div>
            <p className="text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">98%</p>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Hiring Accuracy</p>
          </div>
          <div>
            <p className="text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">PKR 0</p>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Zero Cost Entry</p>
          </div>
          <div>
            <p className="text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">150+</p>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Teams in Pakistan</p>
          </div>
        </div>
      </section>

      {/* Feature Section - Lattice Cards */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
            <div className="max-w-2xl">
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-teal-600 dark:text-teal-400 mb-6">Unrivaled Intelligence</h2>
              <h3 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">The complete toolkit for <br />the modern CEO.</h3>
            </div>
            <Link href="/register" className="text-slate-900 dark:text-white font-black text-sm border-b-2 border-indigo-600 pb-1 hover:text-indigo-600 transition-all">
              See all features →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Feature 1 */}
             <div className="p-10 rounded-[32px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-2xl hover:shadow-teal-500/5 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-teal-50 dark:bg-teal-950/50 flex items-center justify-center text-3xl mb-10 group-hover:scale-110 transition-transform shadow-inner">
                  🧠
                </div>
                <h4 className="text-2xl font-black mb-4">Neural CV Screening</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Automatically parse complex resumes and extract hard skills, experience depth, and career trajectory with AI precision.
                </p>
             </div>

             {/* Feature 2 */}
             <div className="p-10 rounded-[32px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-2xl hover:shadow-indigo-500/5 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-3xl mb-10 group-hover:scale-110 transition-transform shadow-inner">
                  🎯
                </div>
                <h4 className="text-2xl font-black mb-4">Match Scoring</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Candidate suitability is calculated against job requirements, providing instant ranking and explainable AI insights.
                </p>
             </div>

             {/* Feature 3 */}
             <div className="p-10 rounded-[32px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-2xl hover:shadow-slate-500/5 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-center text-3xl mb-10 group-hover:scale-110 transition-transform shadow-inner">
                  👔
                </div>
                <h4 className="text-2xl font-black mb-4">CEO Dashboard</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  A high-level command center for executives to monitor hiring health, team performance, and strategic talent gaps.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing - greytHR Inspired Professionalism */}
      <section id="pricing" className="py-32 bg-slate-50/50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-900 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400 mb-6">Investment in Talent</h2>
            <h3 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">Flexible plans for <br />high-growth teams.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
             {/* Starter */}
             <div className="p-10 rounded-[40px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex flex-col shadow-sm">
                <h4 className="text-xl font-black text-slate-900 dark:text-white">Starter</h4>
                <p className="text-sm font-bold text-slate-400 mt-2 mb-8">For growing startups in Pakistan</p>
                <div className="mb-10">
                  <span className="text-5xl font-black tracking-tighter">PKR 2,999</span>
                  <span className="text-slate-400 font-bold text-sm ml-2">/ month</span>
                </div>
                <ul className="space-y-5 mb-12 flex-1">
                  {[ '5 Active Job Postings', '100 AI CV Screenings', 'Advanced AI Matching', 'Standard Support' ].map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-[10px]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="w-full py-5 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
                  Get Started
                </Link>
             </div>

             {/* Growth - Highlighted */}
             <div className="p-10 rounded-[40px] bg-slate-900 dark:bg-white text-white dark:text-slate-950 flex flex-col shadow-2xl relative scale-105 z-10 border border-slate-800 dark:border-slate-100">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-teal-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
                <h4 className="text-xl font-black">Growth</h4>
                <p className="text-sm font-bold text-slate-400 dark:text-slate-500 mt-2 mb-8">For scaling enterprises</p>
                <div className="mb-10">
                  <span className="text-5xl font-black tracking-tighter">PKR 7,999</span>
                  <span className="text-slate-400 dark:text-slate-500 font-bold text-sm ml-2">/ month</span>
                </div>
                <ul className="space-y-5 mb-12 flex-1">
                  {[ '20 Active Job Postings', '500 AI CV Screenings', 'Premium Match Insight', 'CEO Command Center', 'Priority Email Support' ].map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm font-bold opacity-90">
                      <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 dark:text-teal-600 flex items-center justify-center text-[10px]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="w-full py-5 rounded-2xl bg-teal-500 text-slate-950 font-black text-center hover:bg-teal-400 transition-all shadow-xl shadow-teal-500/25">
                  Upgrade Now
                </Link>
             </div>

             {/* Business */}
             <div className="p-10 rounded-[40px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex flex-col shadow-sm">
                <h4 className="text-xl font-black text-slate-900 dark:text-white">Business</h4>
                <p className="text-sm font-bold text-slate-400 mt-2 mb-8">For recruitment agencies</p>
                <div className="mb-10">
                  <span className="text-5xl font-black tracking-tighter">PKR 14,999</span>
                  <span className="text-slate-400 font-bold text-sm ml-2">/ month</span>
                </div>
                <ul className="space-y-5 mb-12 flex-1">
                  {[ 'Unlimited Postings', 'Unlimited AI Screenings', 'Team Collaboration', 'API Access', 'Account Manager' ].map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-[10px]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="w-full py-5 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
                  Contact Sales
                </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Footer - Professional & Detailed */}
      <footer className="mt-auto border-t border-slate-100 dark:border-slate-900 py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16">
          <div className="max-w-sm">
            <Logo size="md" />
            <p className="mt-8 text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              Automating recruitment for the next generation of Pakistani talent. Intelligent, fair, and high-performance hiring starts here.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-20">
             <div>
                <h5 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-8">Product</h5>
                <ul className="space-y-4 text-sm font-bold text-slate-500 dark:text-slate-400">
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Features</a></li>
                  <li><Link href="/ceo" className="hover:text-teal-600 transition-colors">CEO Portal</Link></li>
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Integrations</a></li>
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Pricing</a></li>
                </ul>
             </div>
             <div>
                <h5 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-8">Resources</h5>
                <ul className="space-y-4 text-sm font-bold text-slate-500 dark:text-slate-400">
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Documentation</a></li>
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Hiring Guides</a></li>
                  <li><a href="#" className="hover:text-teal-600 transition-colors">API Reference</a></li>
                </ul>
             </div>
             <div>
                <h5 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-8">Legal</h5>
                <ul className="space-y-4 text-sm font-bold text-slate-500 dark:text-slate-400">
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Privacy</a></li>
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Terms</a></li>
                  <li><a href="#" className="hover:text-teal-600 transition-colors">Security</a></li>
                </ul>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-slate-50 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
           <p className="text-xs font-bold text-slate-400 italic">Built for Executives. Powered by AI.</p>
           <p className="text-xs font-bold text-slate-400">© 2026 Hirenza.ai. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
