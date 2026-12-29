import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  const sessionUser = await getSessionUser();

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { role } = body;

  const targetRole = role === "CEO" ? "CEO" : "recruiter";

  // Promote the user to the target role
  const updatedUser = await prisma.user.update({
    where: { id: sessionUser.id },
    data: { role: targetRole },
  });

  return NextResponse.json({
    success: true,
    user: {
      id: updatedUser.id,
      email: updatedUser.email,
      role: updatedUser.role,
    },
  });
}
