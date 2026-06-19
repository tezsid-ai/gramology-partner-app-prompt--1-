import { NextResponse } from "next/server";
import { getWalletData } from "@/lib/mockDb";

export async function GET() {
  try {
    const data = getWalletData(1);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Wallet error:", error);
    return NextResponse.json({ disbursements: [], earnings: {} }, { status: 500 });
  }
}
