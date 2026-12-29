import { NextResponse } from "next/server";
import { signup } from "@/lib/auth";
import { cookies } from "next/headers";

const COOKIE_NAME = "auth_token";

export async function POST(request: Request) {
  const { email, password, name, role } = await request.json();

  try {
    const result = await signup(email, password, name, role);

    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, result.token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return NextResponse.json({ success: true, user: result.user });
  } catch (err) {
    return NextResponse.json({ success: false, message: (err as Error).message }, {
      status: 400,
    });
  }
}
