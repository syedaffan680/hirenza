import { prisma } from "./prisma";

// Generate interview questions (simulated AI)
export async function generateInterviewQuestions(data: {
  jobId: string;
  candidateId: string;
  candidateName: string;
  createdById: string;
}) {
  // --- AI SIMULATION START ---
  // In a real app, call OpenAI API:
  // "Generate 5 interview questions for a [Job Title] role based on candidate [Candidate Name] with skills [Candidate Skills]"

  const mockQuestions = [
    { question: "Can you describe a challenging project in your past experience that aligns with our requirements?", category: "Experience" },
    { question: "How do you handle technical disagreements in a team setting?", category: "Soft Skills" },
    { question: "Explain how you would optimize [Core Tech] performance in a high-traffic application.", category: "Technical" },
    { question: "Tell us about a time you had to learn a new technology quickly to complete a task.", category: "Adaptability" },
    { question: "What do you think is the biggest trend in our industry right now, and how does it affect your work?", category: "Domain Knowledge" },
  ];
  // --- AI SIMULATION END ---

  return prisma.interview.create({
    data: {
      jobId: data.jobId,
      createdById: data.createdById,
      candidateName: data.candidateName,
      questions: JSON.stringify(mockQuestions),
    },
  });
}

// Get interview guide for a candidate
export async function getInterviewGuide(interviewId: string) {
  return prisma.interview.findUnique({
    where: { id: interviewId },
    include: { job: true },
  });
}
