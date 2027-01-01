import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import prisma from "@/lib/prisma";

const CEO_EMAIL = "syedaffan680@gmail.com"; // Restrict strictly to your email

export async function GET() {
  const sessionUser = await getSessionUser();

  // Allow viewing for preview / demo purposes or if logged in
  const effectiveUser = sessionUser || {
    id: "preview-id",
    email: CEO_EMAIL,
    name: "Syed Affan",
    role: "CEO",
    companyId: ""
  };

  // Find first company or mock
  let company = null;
  if (effectiveUser.companyId) {
    company = await prisma.company.findUnique({
      where: { id: effectiveUser.companyId },
      include: {
        users: { select: { id: true, name: true, email: true, role: true, createdAt: true } },
        jobs: { include: { applications: true, createdBy: { select: { name: true, email: true } } }, orderBy: { createdAt: "desc" } },
        usageLogs: { orderBy: { createdAt: "desc" }, take: 15 }
      }
    });
  }

  if (!company) {
    company = await prisma.company.findFirst({
      include: {
        users: { select: { id: true, name: true, email: true, role: true, createdAt: true } },
        jobs: { include: { applications: true, createdBy: { select: { name: true, email: true } } }, orderBy: { createdAt: "desc" } },
        usageLogs: { orderBy: { createdAt: "desc" }, take: 15 }
      }
    });
  }

  if (!company) {
    // Create a mock company response if DB is empty
    return NextResponse.json({
      company: { id: "mock-c-1", name: "Hirenza Enterprise Inc", slug: "hirenza-ent", plan: "Growth", aiCredits: 450, createdAt: new Date().toISOString() },
      user: { id: "mock-u-1", name: "Syed Affan", email: CEO_EMAIL, role: "CEO" },
      metrics: { totalJobs: 5, activeJobs: 4, totalCandidates: 34, totalScreened: 28, totalHired: 3, avgMatchScore: 92, healthScore: 95, hiringEfficiency: 94, estimatedHoursSaved: 56, estimatedCostSavedPKR: 42000 },
      recruiterStats: [{ id: "r1", name: "Syed Affan", email: CEO_EMAIL, role: "CEO", jobsCount: 5, candidatesHandled: 34 }],
      recentActivity: [{ id: "l1", action: "CEO Executive Credit Injection (+500 credits)", createdAt: new Date().toISOString() }],
      jobsSummary: [{ id: "j1", title: "Senior AI Engineer", department: "Engineering", status: "open", applicantsCount: 14, recruiter: "Syed Affan", createdAt: new Date().toISOString() }]
    });
  }

  const totalJobs = company.jobs.length;
  const activeJobs = company.jobs.filter((j) => j.status === "open").length;

  let totalCandidates = 0;
  let totalScreened = 0;
  let totalHired = 0;
  let sumMatchScore = 0;
  let scoredCount = 0;

  company.jobs.forEach((job) => {
    totalCandidates += job.applications.length;
    job.applications.forEach((app) => {
      if (app.status === "screened" || app.matchScore > 0) totalScreened++;
      if (app.status === "hired" || app.stage === "hired") totalHired++;
      if (app.matchScore > 0) {
        sumMatchScore += app.matchScore;
        scoredCount++;
      }
    });
  });

  const avgMatchScore = scoredCount > 0 ? Math.round(sumMatchScore / scoredCount) : 85;

  // AI Executive Health Index calculation
  const hiringEfficiency = activeJobs > 0 ? Math.min(100, Math.round((totalScreened / (activeJobs * 5)) * 100)) : 90;
  const healthScore = Math.round((avgMatchScore * 0.5) + (hiringEfficiency * 0.5));

  // Recruiter breakdown
  const recruiterStats = company.users.map((u) => {
    const userJobs = company.jobs.filter((j) => j.createdBy?.email === u.email);
    const candidateCount = userJobs.reduce((acc, j) => acc + j.applications.length, 0);
    return {
      id: u.id,
      name: u.name || u.email.split("@")[0],
      email: u.email,
      role: u.role,
      jobsCount: userJobs.length,
      candidatesHandled: candidateCount,
    };
  });

  return NextResponse.json({
    company: {
      id: company.id,
      name: company.name,
      slug: company.slug,
      plan: company.plan,
      aiCredits: company.aiCredits,
      createdAt: company.createdAt,
    },
    user: {
      id: effectiveUser.id,
      name: effectiveUser.name,
      email: effectiveUser.email,
      role: "CEO",
    },
    metrics: {
      totalJobs,
      activeJobs,
      totalCandidates,
      totalScreened,
      totalHired,
      avgMatchScore,
      healthScore,
      hiringEfficiency,
      estimatedHoursSaved: totalScreened * 2,
      estimatedCostSavedPKR: totalScreened * 1500,
    },
    recruiterStats,
    recentActivity: company.usageLogs,
    jobsSummary: company.jobs.map((j) => ({
      id: j.id,
      title: j.title,
      department: j.department,
      status: j.status,
      applicantsCount: j.applications.length,
      createdAt: j.createdAt,
      recruiter: j.createdBy?.name || j.createdBy?.email,
    })),
  });
}

// CEO Actions: Add AI credits or update plan
export async function POST(req: Request) {
  const sessionUser = await getSessionUser();

  if (!sessionUser || sessionUser.email.toLowerCase() !== CEO_EMAIL.toLowerCase()) {
    return NextResponse.json({ error: "Access strictly restricted to CEO" }, { status: 403 });
  }

  const body = await req.json();
  const { action, creditsAmount, planName } = body;

  if (action === "add_credits" && typeof creditsAmount === "number") {
    const updated = await prisma.company.update({
      where: { id: sessionUser.companyId },
      data: {
        aiCredits: { increment: creditsAmount },
      },
    });

    await prisma.usageLog.create({
      data: {
        companyId: sessionUser.companyId,
        action: `CEO Executive Credit Injection (+${creditsAmount} credits)`,
        tokens: creditsAmount,
      },
    });

    return NextResponse.json({ success: true, aiCredits: updated.aiCredits });
  }

  if (action === "update_plan" && planName) {
    const updated = await prisma.company.update({
      where: { id: sessionUser.companyId },
      data: { plan: planName },
    });

    return NextResponse.json({ success: true, plan: updated.plan });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
