"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

interface UserSession {
  id: string;
  name: string;
  email: string;
  role: string;
  companyId: string;
}

interface CompanyDetails {
  name: string;
  plan: string;
  aiCredits: number;
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserSession | null>(null);
  const [company, setCompany] = useState<CompanyDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyAndUser();
  }, [pathname]);

  const fetchCompanyAndUser = async () => {
    try {
      const res = await fetch("/api/company");
      if (res.ok) {
        const data = await res.json();
        setCompany(data.company);
        setUser(data.user || null);
      } else {
        setUser(null);
        setCompany(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout");
    router.push("/login");
  };

  const isCEO = user?.role === "CEO" || user?.role === "admin";

  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href={user ? "/dashboard" : "/"}>
          <Logo size="md" />
        </Link>

        {/* Navigation Links */}
        {user ? (
          <nav className="hidden md:flex items-center gap-1 sm:gap-2">
            <Link
              href="/dashboard"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/dashboard"
                  ? "bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-teal-400"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/jobs/create"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/jobs/create"
                  ? "bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-teal-400"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              + Post Job
            </Link>
            <Link
              href="/billing"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/billing"
                  ? "bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-teal-400"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              Plans & Billing
            </Link>

            {/* CEO Portal Link (Highlighted for Executive) */}
            <Link
              href="/ceo"
              className={`px-3 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${
                pathname === "/ceo"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                  : "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-600 hover:text-white"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              CEO Portal
              {isCEO && (
                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-200 dark:bg-indigo-800 text-indigo-900 dark:text-indigo-100 ml-1">
                  Exec
                </span>
              )}
            </Link>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="/#features" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
              Features
            </a>
            <a href="/#pricing" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
              Pricing (PKR)
            </a>
            <Link href="/ceo" className="hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors">
              CEO Portal
            </Link>
          </nav>
        )}

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* AI Credits Badge */}
              <Link
                href="/billing"
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/80 text-xs font-bold text-teal-700 dark:text-teal-300 hover:bg-teal-100 transition-colors"
                title="AI Credits Remaining"
              >
                <span>⚡</span>
                <span>{company?.aiCredits ?? 0} Credits</span>
              </Link>

              <button
                onClick={handleLogout}
                className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 sm:px-4 py-2 rounded-lg transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="text-sm font-bold bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 px-4 sm:px-5 py-2.5 rounded-xl transition-all shadow-md shadow-teal-500/20"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
