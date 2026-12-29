import { cookies } from "next/headers";
import { verifyToken, getUserFromPayload } from "./auth";
import prisma from "./prisma";

const COOKIE_NAME = "auth_token";

// Get the current signed-in user (or null) from the auth cookie
export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  const result = await verifyToken(token);
  if (!result.success || !result.payload) return null;

  const user = getUserFromPayload(result.payload);

  // Re-fetch from DB so we have fresh role/company
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
  });

  if (!dbUser) return null;

  return {
    id: dbUser.id,
    email: dbUser.email,
    name: dbUser.name || undefined,
    role: dbUser.role,
    companyId: dbUser.companyId || "",
  };
}