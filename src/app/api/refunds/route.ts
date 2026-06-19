import { NextResponse } from "next/server";
import { getRefunds, insertRefund } from "@/lib/mockDb";

export async function GET() {
  try {
    const rows = getRefunds(1);
    return NextResponse.json({ refunds: rows });
  } catch (error) {
    console.error("Refunds error:", error);
    return NextResponse.json({ refunds: [] }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const inserted = insertRefund({
      purchaseId: body.purchaseId,
      amount: body.amount,
      reason: body.reason,
      evidenceUrl: body.evidenceUrl || null,
    });
    return NextResponse.json({ refund: inserted });
  } catch (error) {
    console.error("Create refund error:", error);
    return NextResponse.json({ error: "Failed to create refund" }, { status: 500 });
  }
}
