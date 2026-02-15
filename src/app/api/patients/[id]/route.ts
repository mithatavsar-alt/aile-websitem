import { hastalar } from "@/lib/mock-data";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const hasta = hastalar.find((h) => h.id === params.id);
  if (!hasta) return NextResponse.json({ error: "Hasta bulunamadı" }, { status: 404 });
  return NextResponse.json({ data: hasta });
}
