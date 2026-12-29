import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    await db.query("SELECT 1");
    return NextResponse.json({ status: "ok", database: "connected" });
  } catch (error) {
    return NextResponse.json(
      { status: "degraded", database: "unavailable", error: error instanceof Error ? error.message : "Unknown error" },
      { status: 503 },
    );
  }
}
