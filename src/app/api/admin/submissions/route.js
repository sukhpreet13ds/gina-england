import { NextResponse } from "next/server";
import {
  listSubmissions,
  setSubmissionRead,
  deleteSubmissionById,
} from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const submissions = await listSubmissions();
  return NextResponse.json({ submissions });
}

export async function PATCH(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, is_read } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Submission ID is required" }, { status: 400 });
  }

  await setSubmissionRead(id, is_read);
  return NextResponse.json({ success: true });
}

export async function DELETE(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Submission ID is required" }, { status: 400 });
  }

  await deleteSubmissionById(id);
  return NextResponse.json({ success: true });
}
