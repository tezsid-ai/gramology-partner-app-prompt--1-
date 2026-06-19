import { NextResponse } from "next/server";
import { getRefunds } from "@/lib/mockDb";

export async function GET() {
  try {
    const rows = getRefunds(1);
    return NextResponse.json({ refunds: rows });
  } catch (error) {
    console.error("Refunds error:", error);
    return NextResponse.json({ refunds: [] }, { status: 500 });
  }
}
