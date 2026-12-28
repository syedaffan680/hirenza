import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getJobCandidates } from "@/lib/candidates";
import { getJobById } from "@/lib/jobs";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const job = await getJobById(id);
    if (!job || job.companyId !== user.companyId) {
      return NextResponse.json({ success: false, message: "Job not found" }, { status: 404 });
    }

    const applications = await getJobCandidates(id);
    return NextResponse.json({ success: true, applications });
  } catch (err) {
    console.error("GET candidates error:", err);
    return NextResponse.json({ success: false, message: (err as Error).message }, { status: 500 });
  }
}
