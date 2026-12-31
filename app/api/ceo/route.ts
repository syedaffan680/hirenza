import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import prisma from "@/lib/prisma";

const CEO_EMAIL = "syedaffan680@gmail.com"; // Restrict strictly to your email

export async function GET() {
  const sessionUser = await getSessionUser();

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Strictly check if user is the CEO
  if (sessionUser.email.toLowerCase() !== CEO_EMAIL.toLowerCase()) {
    return NextResponse.json({ error: "Access strictly restricted to CEO" }, { status: 403 });
  }

  if (!sessionUser.companyId) {
    return NextResponse.json({ error: "Company not found" }, { status: 404 });
  }

  // Fetch company details, jobs, applications, candidates, recruiters, usage
  const company = await prisma.company.findUnique({
    where: { id: sessionUser.companyId },
    include: {
      users: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
      },
      jobs: {
        include: {
          applications: true,
          createdBy: { select: { name: true, email: true } },
        },
        orderBy: { createdAt: "desc" },
      },
      usageLogs: {
        orderBy: { createdAt: "desc" },
        take: 15,
      },
    },
  });

  if (!company) {
    return NextResponse.json({ error: "Company not found" }, { status: 404 });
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
      id: sessionUser.id,
      name: sessionUser.name,
      email: sessionUser.email,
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
