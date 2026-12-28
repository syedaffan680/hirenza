import { prisma } from "./prisma";

// Deduct credits for AI features
export async function trackUsage(companyId: string, action: string, cost: number = 1) {
  const company = await prisma.company.findUnique({
    where: { id: companyId },
  });

  if (!company || company.aiCredits < cost) {
    throw new Error("Insufficient AI credits. Please upgrade your plan.");
  }

  // Deduct credits and log usage
  const [updatedCompany] = await prisma.$transaction([
    prisma.company.update({
      where: { id: companyId },
      data: {
        aiCredits: {
          decrement: cost,
        },
      },
    }),
    prisma.usageLog.create({
      data: {
        companyId,
        action,
        tokens: cost,
      },
    }),
  ]);

  return updatedCompany.aiCredits;
}
