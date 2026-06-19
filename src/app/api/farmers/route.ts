import { NextResponse } from "next/server";
import { getFarmers, insertFarmer } from "@/lib/mockDb";

export async function GET() {
  try {
    const rows = getFarmers(1);
    return NextResponse.json({ farmers: rows });
  } catch (error) {
    console.error("Farmers error:", error);
    return NextResponse.json({ farmers: [] }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const inserted = insertFarmer({
      name: body.name,
      village: body.village,
      phone: body.phone,
      landSizeAcres: body.landSizeAcres,
      cropTypes: body.cropTypes || [],
      kycStatus: "Pending",
      bankAccount: body.bankAccount || null,
      photoUrl: body.photoUrl || null,
    });
    return NextResponse.json({ farmer: inserted });
  } catch (error) {
    console.error("Create farmer error:", error);
    return NextResponse.json({ error: "Failed to create farmer" }, { status: 500 });
  }
}
