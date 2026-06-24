import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminCookieName, createSessionToken } from "@/lib/auth";

export async function POST(request: Request) {
  const { email, password } = (await request.json()) as { email?: string; password?: string };
  const configuredEmail = process.env.ADMIN_EMAIL;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredEmail || !configuredPassword) {
    return NextResponse.json({ ok: false, message: "Admin credentials are not configured." }, { status: 500 });
  }

  const passwordMatches = configuredPassword.startsWith("$2")
    ? await bcrypt.compare(password || "", configuredPassword)
    : password === configuredPassword;

  if (email !== configuredEmail || !passwordMatches) {
    return NextResponse.json({ ok: false, message: "Invalid admin credentials." }, { status: 401 });
  }

  const store = await cookies();
  store.set(adminCookieName, createSessionToken(configuredEmail), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });
  return NextResponse.json({ ok: true });
}
