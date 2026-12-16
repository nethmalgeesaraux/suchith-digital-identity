import { NextResponse } from "next/server";
import {
  adminAuthConfigured,
  isSameOriginRequest,
  setAdminSession,
  setAdminPreviewSession,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 8_192;

async function readLimitedBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";

  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
  }

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: "A JSON request is required." }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }

  if (!adminAuthConfigured()) {
    if (process.env.NODE_ENV === "development") {
      await setAdminPreviewSession();
      return NextResponse.json(
        { ok: true, preview: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }
    return NextResponse.json(
      { error: "Admin access has not been configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: unknown;
  try {
    const rawBody = await readLimitedBody(request);
    if (rawBody === null) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("email" in body) ||
    !("password" in body) ||
    typeof body.email !== "string" ||
    typeof body.password !== "string" ||
    body.email.length > 254 ||
    body.password.length > 1024
  ) {
    return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
  }

  let valid = false;
  try {
    valid = await verifyAdminCredentials(body.email, body.password);
  } catch {
    return NextResponse.json(
      { error: "Admin sign-in is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!valid) {
    return NextResponse.json(
      { error: "The email or password is incorrect." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  await setAdminSession();
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
