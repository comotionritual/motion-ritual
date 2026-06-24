import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
import { adminCookieName } from "@/lib/auth-constants";

export { adminCookieName };

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) {
    throw new Error("AUTH_SECRET must be at least 32 characters.");
  }
  return value;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

export function createSessionToken(email: string) {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + 1000 * 60 * 60 * 8 })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string) {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return false;
  const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
    exp: number;
  };
  return parsed.exp > Date.now();
}

export async function requireAdmin() {
  const store = await cookies();
  if (!verifySessionToken(store.get(adminCookieName)?.value)) {
    return false;
  }
  return true;
}
