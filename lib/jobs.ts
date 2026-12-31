import prisma from "./prisma";

// Get jobs for a company
export async function getJobs(companyId: string) {
  return prisma.job.findMany({
    where: { companyId },
    orderBy: { createdAt: "desc" },
  });
}

// Get job by id
export async function getJobById(id: string) {
  return prisma.job.findUnique({
    where: { id },
  });
}

// Create a new job
export async function createJob(data: {
  title: string;
  description: string;
  requirements: string;
  companyId: string;
  createdById: string;
  employmentType?: string;
  experienceLevel?: string;
  salaryRange?: string;
  location?: string;
  country?: string;
  status?: string;
}) {
  return prisma.job.create({
    data: {
      title: data.title,
      description: data.description,
      requirements: data.requirements,
      employmentType: data.employmentType || "full-time",
      experienceLevel: data.experienceLevel || "mid",
      salaryRange: data.salaryRange,
      location: data.location,
      country: data.country,
      status: data.status || "open",
      company: { connect: { id: data.companyId } },
      createdBy: { connect: { id: data.createdById } },
    },
  });
}

// Update a job by id
export async function updateJob(id: string, data: {
  title?: string;
  description?: string;
  requirements?: string;
  employmentType?: string;
  experienceLevel?: string;
  salaryRange?: string;
  status?: string;
}) {
  return prisma.job.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      requirements: data.requirements,
      employmentType: data.employmentType,
      experienceLevel: data.experienceLevel,
      salaryRange: data.salaryRange,
      status: data.status,
    },
  });
}

// Delete a job by id
export async function deleteJob(id: string) {
  return prisma.job.delete({
    where: { id },
  });
}