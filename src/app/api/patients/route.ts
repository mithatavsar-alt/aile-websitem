import { hastalar } from "@/lib/mock-data";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("query")?.toLowerCase();
  const data = query ? hastalar.filter((h) => h.adSoyad.toLowerCase().includes(query)) : hastalar;
  return NextResponse.json({ data });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  return NextResponse.json({ message: "Hasta oluşturuldu", data: body }, { status: 201 });
}
