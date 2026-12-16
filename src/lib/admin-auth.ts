import { createHash, createHmac, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";

const scryptAsync = promisify(scrypt);
const SESSION_COOKIE = "sg_admin_session";
const PREVIEW_COOKIE = "sg_admin_preview";
const SESSION_TTL_SECONDS = 60 * 60 * 8;
const PASSWORD_HASH_BYTES = 64;

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return secret && Buffer.byteLength(secret) >= 32 ? secret : null;
}

function parsePasswordHash(value: string | undefined) {
  if (!value) return null;
  const [saltHex, hashHex, ...extra] = value.split(":");
  if (
    extra.length ||
    !saltHex ||
    !hashHex ||
    !/^[a-f\d]{32}$/i.test(saltHex) ||
    !/^[a-f\d]{128}$/i.test(hashHex)
  ) {
    return null;
  }
  return { salt: Buffer.from(saltHex, "hex"), hash: Buffer.from(hashHex, "hex") };
}

export function adminAuthConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
      parsePasswordHash(process.env.ADMIN_PASSWORD_HASH) &&
      sessionSecret()
  );
}

function constantTimeTextEqual(left: string, right: string) {
  const leftDigest = createHash("sha256").update(left).digest();
  const rightDigest = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export async function verifyAdminCredentials(email: string, password: string) {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = parsePasswordHash(process.env.ADMIN_PASSWORD_HASH);
  const secret = sessionSecret();
  if (!configuredEmail || !passwordHash || !secret) return false;

  const [candidateHash] = await Promise.all([
    scryptAsync(password, passwordHash.salt, PASSWORD_HASH_BYTES) as Promise<Buffer>,
  ]);

  const passwordMatches = timingSafeEqual(candidateHash, passwordHash.hash);
  const emailMatches = constantTimeTextEqual(email.trim().toLowerCase(), configuredEmail);
  return passwordMatches && emailMatches;
}

function signSessionExpiry(expiresAt: number, secret: string) {
  const identity = createHash("sha256")
    .update(`${process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? ""}\0${process.env.ADMIN_PASSWORD_HASH ?? ""}`)
    .digest("base64url");
  return createHmac("sha256", secret)
    .update(`admin-session:${identity}:${expiresAt}`)
    .digest("base64url");
}

export function createAdminSessionToken() {
  const secret = sessionSecret();
  if (!secret) throw new Error("Admin session secret is not configured.");
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  return `${expiresAt}.${signSessionExpiry(expiresAt, secret)}`;
}

export function verifyAdminSessionToken(token: string | undefined) {
  const secret = sessionSecret();
  if (!secret || !token) return false;

  const [expiryText, signature, ...extra] = token.split(".");
  if (extra.length || !expiryText || !signature || !/^\d+$/.test(expiryText)) return false;

  const expiresAt = Number(expiryText);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now || expiresAt > now + SESSION_TTL_SECONDS) {
    return false;
  }

  const expected = Buffer.from(signSessionExpiry(expiresAt, secret));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return verifyAdminSessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

export async function isAdminDashboardAllowed() {
  if (await isAdminAuthenticated()) return true;
  if (process.env.NODE_ENV !== "development" || adminAuthConfigured()) return false;
  const cookieStore = await cookies();
  return cookieStore.get(PREVIEW_COOKIE)?.value === "development-preview";
}

export async function setAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(PREVIEW_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 0,
  });
  cookieStore.set(SESSION_COOKIE, createAdminSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function setAdminPreviewSession() {
  if (process.env.NODE_ENV !== "development" || adminAuthConfigured()) {
    throw new Error("Development preview access is disabled.");
  }
  const cookieStore = await cookies();
  cookieStore.set(PREVIEW_COOKIE, "development-preview", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 0,
  });
  cookieStore.set(PREVIEW_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 0,
  });
}

export function isSameOriginRequest(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    const parsedOrigin = new URL(origin);
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const host = forwardedHost || request.headers.get("host") || new URL(request.url).host;
    const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const protocol = forwardedProtocol || new URL(request.url).protocol.slice(0, -1);
    return parsedOrigin.host === host && parsedOrigin.protocol === `${protocol}:`;
  } catch {
    return false;
  }
}
