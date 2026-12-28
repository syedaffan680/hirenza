import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getJobById, updateJob, deleteJob } from "@/lib/jobs";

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
    return NextResponse.json({ success: true, job });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Failed to fetch job" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const job = await updateJob(id, {
      title: body.title,
      description: body.description,
      requirements: body.requirements,
      employmentType: body.employmentType,
      experienceLevel: body.experienceLevel,
      salaryRange: body.salaryRange,
      status: body.status,
    });

    return NextResponse.json({ success: true, job });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Failed to update job" }, { status: 500 });
  }
}

export async function DELETE(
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

    await deleteJob(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Failed to delete job" }, { status: 500 });
  }
}