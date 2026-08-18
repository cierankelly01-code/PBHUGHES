import { NextResponse } from "next/server";

/** Coolify health check target. */
export function GET() {
  return NextResponse.json({ ok: true });
}
