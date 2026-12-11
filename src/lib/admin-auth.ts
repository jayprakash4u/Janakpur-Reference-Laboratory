import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const adminSessionCookie = "jrl_admin_session";

function safeEqual(first: string, second: string) {
  const firstBuffer = Buffer.from(first);
  const secondBuffer = Buffer.from(second);
  return (
    firstBuffer.length === secondBuffer.length &&
    timingSafeEqual(firstBuffer, secondBuffer)
  );
}

function sessionToken() {
  const username = process.env.ADMIN_USERNAME ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  const signature = createHmac("sha256", secret).update(username).digest("hex");
  return `${username}.${signature}`;
}

export function verifyAdminCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME ?? "";
  const [salt, expectedHash] = (process.env.ADMIN_PASSWORD_HASH ?? "").split(":");
  if (!expectedUsername || !salt || !expectedHash) return false;
  const actualHash = scryptSync(password, salt, 64).toString("hex");
  return safeEqual(username, expectedUsername) && safeEqual(actualHash, expectedHash);
}

export async function createAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(adminSessionCookie, sessionToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearAdminSession() {
  (await cookies()).delete(adminSessionCookie);
}

export async function hasAdminSession() {
  const value = (await cookies()).get(adminSessionCookie)?.value ?? "";
  return Boolean(value) && safeEqual(value, sessionToken());
}
