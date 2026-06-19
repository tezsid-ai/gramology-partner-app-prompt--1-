import { NextResponse } from "next/server";
import { getShipments } from "@/lib/mockDb";

export async function GET() {
  try {
    const rows = getShipments(1);
    return NextResponse.json({ shipments: rows });
  } catch (error) {
    console.error("Shipments error:", error);
    return NextResponse.json({ shipments: [] }, { status: 500 });
  }
}
