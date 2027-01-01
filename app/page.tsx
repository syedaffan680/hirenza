import Link from "next/link";
import Logo from "@/components/Logo";
import "./hallmark-tokens.css";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fcfcfc] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-teal-100">
      {/*
        Hallmark v2.0.0 Refactor
        Audience: CEOs and Founders
        Tone: Technical Luxury
        Job: Hiring Ecosystem Entry
      */}

      <header className="bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl sticky top-0 z-50 py-4">
        <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">
          <Logo size="sm" />

          <nav className="hidden lg:flex items-center gap-12 text-[13px] font-bold uppercase tracking-wider text-slate-400">
            <a href="#features" className="hover:text-slate-900 transition-colors">Product</a>
            <a href="#solutions" className="hover:text-slate-900 transition-colors">Solutions</a>
            <Link href="/ceo" className="text-indigo-600 hover:text-indigo-500">Executive Portal</Link>
          </nav>

          <div className="flex items-center gap-8">
            <Link href="/login" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900">Login</Link>
            <Link
              href="/register"
              className="px-8 py-3 bg-slate-900 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-2xl shadow-slate-900/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero: No "AI Boxes", just high-end typography and depth */}
        <section className="pt-32 pb-40 px-8 text-center max-w-5xl mx-auto">
          <div className="inline-block px-4 py-1 mb-10 border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
            Intelligence at Work
          </div>

          <h1 className="text-6xl sm:text-8xl font-black tracking-tight leading-[0.9] text-slate-900 mb-12">
            The platform for <br/>
            <span className="text-teal-600">High-Performance</span> Hiring.
          </h1>

          <p className="max-w-xl mx-auto text-lg sm:text-xl text-slate-500 font-medium leading-relaxed mb-16">
            Hirenza unifies neural CV screening, smart candidate matching, and executive analytics into one high-fidelity ecosystem.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/register"
              className="w-full sm:w-auto px-12 py-5 bg-indigo-600 text-white rounded-full font-black text-sm uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-600/30"
            >
              Build Your Team
            </Link>
            <Link
              href="/ceo"
              className="w-full sm:w-auto px-12 py-5 border-2 border-slate-200 text-slate-900 rounded-full font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all"
            >
              CEO Portal
            </Link>
          </div>
        </section>

        {/* The Signature Section: Replacing Generic Boxes with a Minimal Dashboard Slab */}
        <section className="px-8 pb-40">
          <div className="max-w-6xl mx-auto bg-white rounded-[48px] border border-slate-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="grid grid-cols-12">
              {/* Sidebar */}
              <div className="col-span-3 border-r border-slate-50 p-10 space-y-12">
                <div className="space-y-4">
                  <div className="h-2 w-24 bg-slate-100 rounded-full"></div>
                  <div className="h-2 w-16 bg-slate-50 rounded-full"></div>
                </div>
                <div className="space-y-6">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`flex items-center gap-4 ${i === 1 ? "opacity-100" : "opacity-30"}`}>
                      <div className="w-8 h-8 rounded-xl bg-slate-50"></div>
                      <div className="h-2 w-20 bg-slate-100 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Preview Area */}
              <div className="col-span-9 p-16 space-y-16">
                <div className="flex items-end justify-between">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black tracking-tight text-slate-900">Neural Pipeline</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Real-time screening output</p>
                  </div>
                  <div className="h-12 w-32 bg-teal-500 rounded-full opacity-10"></div>
                </div>

                <div className="grid grid-cols-3 gap-10">
                  {[1,2,3].map(i => (
                    <div key={i} className="p-8 rounded-[32px] border border-slate-50 space-y-6">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50"></div>
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-slate-100 rounded-full"></div>
                        <div className="h-2 w-2/3 bg-slate-50 rounded-full"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing: No "AI Cards", just structured modular units */}
        <section id="pricing" className="py-40 bg-slate-50/50 border-t border-slate-100 px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="col-span-1 space-y-6">
              <h3 className="text-4xl font-black tracking-tight text-slate-900">Investment in Talent</h3>
              <p className="text-slate-500 font-medium leading-relaxed">Simple, executive-level plans for teams of every size.</p>
            </div>

            <div className="col-span-2 grid grid-cols-2 gap-8">
              <div className="p-12 bg-white rounded-[40px] border border-slate-100 space-y-10">
                <div>
                  <h4 className="text-xl font-black text-slate-900">Starter</h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Founders only</p>
                </div>
                <div className="text-4xl font-black tracking-tighter text-slate-900">PKR 2,999<span className="text-sm text-slate-300 ml-2">/mo</span></div>
                <Link href="/register" className="block text-center py-4 bg-slate-50 rounded-full text-xs font-black uppercase tracking-widest text-slate-900 hover:bg-slate-100">Select</Link>
              </div>

              <div className="p-12 bg-slate-900 text-white rounded-[40px] space-y-10 shadow-2xl shadow-slate-900/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-teal-400 opacity-20 text-6xl font-black">★</div>
                <div>
                  <h4 className="text-xl font-black">Growth</h4>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Scaling Teams</p>
                </div>
                <div className="text-4xl font-black tracking-tighter">PKR 7,999<span className="text-sm text-slate-600 ml-2">/mo</span></div>
                <Link href="/register" className="block text-center py-4 bg-white rounded-full text-xs font-black uppercase tracking-widest text-slate-900 hover:bg-slate-100">Choose</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-24 px-8 border-t border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto flex items-center justify-between opacity-40">
          <Logo size="sm" />
          <p className="text-[10px] font-black uppercase tracking-widest">© 2026 Hirenza — Built for Executives</p>
        </div>
      </footer>
    </div>
  );
}
