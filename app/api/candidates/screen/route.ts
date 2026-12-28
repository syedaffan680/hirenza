import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { createCandidate, applyToJob } from "@/lib/candidates";
import { getJobById } from "@/lib/jobs";
import { trackUsage } from "@/lib/usage";

// POST /api/candidates/screen
// Body: { jobId: string, resumeText: string, fileName?: string }
export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    // Deduct 1 AI credit for CV screening
    try {
      await trackUsage(user.companyId, "cv_screen", 1);
    } catch (usageErr) {
      return NextResponse.json({ success: false, message: (usageErr as Error).message }, { status: 403 });
    }

    const { jobId, resumeText, fileName, candidateName, candidateEmail } = await request.json();

    if (!jobId || !resumeText) {
      return NextResponse.json({ success: false, message: "Missing jobId or resumeText" }, { status: 400 });
    }

    // Verify job exists and belongs to company
    const job = await getJobById(jobId);
    if (!job || job.companyId !== user.companyId) {
      return NextResponse.json({ success: false, message: "Job not found" }, { status: 404 });
    }

    // --- AI SIMULATION START ---
    // In a real app, this is where we'd call OpenAI API to parse the resumeText
    // and compare it with job.description + job.requirements

    // For now, we simulate AI extraction and matching:
    const mockSkills = ["React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS"];
    const mockScore = Math.floor(Math.random() * (95 - 65 + 1)) + 65; // Random score between 65-95
    const mockReason = "Candidate has strong expertise in the core tech stack. Extensive experience with React and modern frontend tools aligns well with the requirements.";
    // --- AI SIMULATION END ---

    // 1. Create or update the candidate record
    const candidate = await createCandidate({
      name: candidateName || "Candidate " + Math.floor(Math.random() * 1000),
      email: candidateEmail || `candidate-${Math.floor(Math.random() * 1000)}@example.com`,
      companyId: user.companyId,
      resumeText,
      fileName,
      skills: JSON.stringify(mockSkills),
      experience: "Simulated experience summary from AI parse.",
      education: "Simulated education summary from AI parse.",
      parsedData: JSON.stringify({ matchScore: mockScore, highlights: mockSkills }),
    });

    // 2. Create the application (link candidate to job with score)
    const application = await applyToJob({
      candidateId: candidate.id,
      jobId,
      matchScore: mockScore,
      matchReason: mockReason,
    });

    return NextResponse.json({
      success: true,
      applicationId: application.id,
      matchScore: mockScore,
      matchReason: mockReason,
      candidate: {
        id: candidate.id,
        name: candidate.name,
        skills: mockSkills,
      }
    });

  } catch (err) {
    console.error("Screening error:", err);
    return NextResponse.json({ success: false, message: (err as Error).message }, { status: 500 });
  }
}
