import { yuzAnalizStub } from "@/lib/ai";
import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(yuzAnalizStub());
}
