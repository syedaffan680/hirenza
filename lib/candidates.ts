import { prisma } from "./prisma";

// Create or update a candidate
export async function createCandidate(data: {
  name: string;
  email: string;
  companyId: string;
  phone?: string;
  resumeText?: string;
  fileName?: string;
  skills?: string; // stringified JSON array
  experience?: string;
  education?: string;
  parsedData?: string; // stringified JSON object
}) {
  // Try to find existing candidate by email within the company
  const existing = await prisma.candidate.findFirst({
    where: {
      email: data.email,
      companyId: data.companyId,
    },
  });

  if (existing) {
    return prisma.candidate.update({
      where: { id: existing.id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });
  }

  return prisma.candidate.create({
    data,
  });
}

// Link a candidate to a job (create application)
export async function applyToJob(data: {
  candidateId: string;
  jobId: string;
  matchScore?: number;
  matchReason?: string;
}) {
  return prisma.application.upsert({
    where: {
      jobId_candidateId: {
        jobId: data.jobId,
        candidateId: data.candidateId,
      },
    },
    update: {
      matchScore: data.matchScore,
      matchReason: data.matchReason,
      updatedAt: new Date(),
    },
    create: {
      jobId: data.jobId,
      candidateId: data.candidateId,
      matchScore: data.matchScore || 0,
      matchReason: data.matchReason || "",
      status: "pending",
      stage: "new",
    },
  });
}

// Get candidates for a specific job
export async function getJobCandidates(jobId: string) {
  return prisma.application.findMany({
    where: { jobId },
    include: {
      candidate: true,
    },
    orderBy: {
      matchScore: "desc",
    },
  });
}

// Get single application with full details
export async function getApplication(id: string) {
  return prisma.application.findUnique({
    where: { id },
    include: {
      candidate: true,
      job: true,
    },
  });
}

// Update application status/stage
export async function updateApplication(id: string, data: {
  status?: string;
  stage?: string;
}) {
  return prisma.application.update({
    where: { id },
    data: {
      ...data,
      updatedAt: new Date(),
    },
  });
}