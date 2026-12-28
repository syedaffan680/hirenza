import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { generateInterviewQuestions } from "@/lib/interviews";
import { getApplication } from "@/lib/candidates";
import { trackUsage } from "@/lib/usage";

// POST /api/interviews/generate
// Body: { applicationId: string }
export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    // Deduct 1 AI credit for interview generation
    try {
      await trackUsage(user.companyId, "interview_generate", 1);
    } catch (usageErr) {
      return NextResponse.json({ success: false, message: (usageErr as Error).message }, { status: 403 });
    }

    const { applicationId } = await request.json();
    if (!applicationId) {
      return NextResponse.json({ success: false, message: "Missing applicationId" }, { status: 400 });
    }

    // Fetch app/candidate/job
    const application = await getApplication(applicationId);
    if (!application || application.job.companyId !== user.companyId) {
      return NextResponse.json({ success: false, message: "Application not found" }, { status: 404 });
    }

    // Generate questions
    const interview = await generateInterviewQuestions({
      jobId: application.jobId,
      candidateId: application.candidateId,
      candidateName: application.candidate.name,
      createdById: user.id,
    });

    return NextResponse.json({ success: true, interview });
  } catch (err) {
    console.error("Interview generation error:", err);
    return NextResponse.json({ success: false, message: (err as Error).message }, { status: 500 });
  }
}
