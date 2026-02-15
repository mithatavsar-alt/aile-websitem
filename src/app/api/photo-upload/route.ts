import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    uploadUrl: "https://storage.example.com/signed-upload",
    fileUrl: "https://storage.example.com/files/dummy.jpg"
  });
}
