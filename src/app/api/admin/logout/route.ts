import { NextResponse } from "next/server";
import { clearAdminSession, isSameOriginRequest } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
  }

  await clearAdminSession();
  return NextResponse.redirect(new URL("/admin/login?loggedOut=1", request.url), 303);
}
