import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getJobs, createJob } from "@/lib/jobs";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const jobs = await getJobs(user.companyId);
    return NextResponse.json({ success: true, jobs });
  } catch (err) {
    console.error("GET /api/jobs error:", err);
    return NextResponse.json({ success: false, message: (err as Error).message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const job = await createJob({
      title: body.title,
      description: body.description,
      requirements: body.requirements,
      companyId: user.companyId,
      createdById: user.id,
      employmentType: body.employmentType,
      experienceLevel: body.experienceLevel,
      salaryRange: body.salaryRange,
      status: body.status || "open",
    });

    return NextResponse.json({ success: true, job });
  } catch (err) {
    console.error("POST /api/jobs error:", err);
    return NextResponse.json({ success: false, message: (err as Error).message }, { status: 500 });
  }
}