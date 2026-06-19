import { NextResponse } from "next/server";
import { getDashboardStats } from "@/lib/mockDb";

export async function GET() {
  try {
    const data = getDashboardStats(1);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json({ stats: {}, activities: [] }, { status: 500 });
  }
}
