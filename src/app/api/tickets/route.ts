import { NextResponse } from "next/server";
import { getTickets, insertTicket } from "@/lib/mockDb";

export async function GET() {
  try {
    const rows = getTickets(1);
    return NextResponse.json({ tickets: rows });
  } catch (error) {
    console.error("Tickets error:", error);
    return NextResponse.json({ tickets: [] }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const inserted = insertTicket({
      category: body.category,
      title: body.title,
      description: body.description || null,
      farmerId: body.farmerId || null,
      slaHours: body.slaHours || 48,
    });
    return NextResponse.json({ ticket: inserted });
  } catch (error) {
    console.error("Create ticket error:", error);
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}
