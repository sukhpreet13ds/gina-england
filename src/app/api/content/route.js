import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getSiteContent, saveSiteContent } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json({ content });
}

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { content } = await request.json();
  if (!content || typeof content !== "object") {
    return NextResponse.json({ error: "Invalid content payload." }, { status: 400 });
  }

  await saveSiteContent(content);
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
