import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "./prisma";

// ============================
// Signup / Register new user
// ============================

export async function signup(email: string, password: string, name?: string, role?: "recruiter" | "admin") {
  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  // Hash password
  const saltRounds = 12;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  // Create a company for the new user (slug = unique email prefix)
  const companyName = name ? `${name}'s Company` : `${email.split("@")[0]}'s Company`;
  const slugBase = email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, "");
  const slug = `${slugBase}-${Date.now()}`;

  const company = await prisma.company.create({
    data: {
      name: companyName,
      slug,
      plan: "free",
      aiCredits: 50,
    },
  });

  // Create user linked to the company
  const user = await prisma.user.create({
    data: {
      email,
      name,
      role: role || "recruiter",
      passwordHash,
      companyId: company.id,
    },
  });

  // Issue a token so the user is logged in right after signing up
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  };
  const secret = new TextEncoder().encode(process.env.JWT_SECRET || "hirenza-secret-key");
  const jwt = new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
  const token = await jwt;

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      companyId: company.id,
    },
    token,
  };
}

// ============================
// Login with email/password
// ============================

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || !user.passwordHash) {
    throw new Error("Invalid email or password");
  }

  // Compare password
  const passwordMatch = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatch) {
    throw new Error("Invalid email or password");
  }

  // Create JWT payload
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  };

  // Sign JWT token (valid for 7 days)
  const secret = new TextEncoder().encode(process.env.JWT_SECRET || "hirenza-secret-key");
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      companyId: user.companyId,
    },
    token,
  };
}

// ============================
// Verify JWT token from request
// ============================

export async function verifyToken(token: string) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || "hirenza-secret-key");
    const jwt = await jwtVerify(token, secret);
    const payload = jwt.payload;

    return {
      success: true,
      payload,
    };
  } catch (error) {
    return {
      success: false,
      error: "Invalid or expired token",
    };
  }
}

// ============================
// Get user from token payload
// ============================

export function getUserFromPayload(payload: any) {
  return {
    id: payload.sub,
    email: payload.email,
    name: payload.name,
    role: payload.role,
  };
}

// ============================
// Hash password (for use outside auth)
//
// export async function hashPassword(password: string): Promise<string> {
//   const saltRounds = 12;
//   return await bcrypt.hash(password, saltRounds);
// }