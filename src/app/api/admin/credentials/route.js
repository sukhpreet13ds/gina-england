import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { findAdminById, updateAdminCredentials } from "@/lib/db";
import { createSessionToken, getAdminSession, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { currentPassword, newEmail, newPassword } = await request.json();
  if (!currentPassword) {
    return NextResponse.json(
      { error: "Current password is required to update credentials." },
      { status: 400 }
    );
  }

  const admin = await findAdminById(session.id);
  if (!admin) {
    return NextResponse.json({ error: "Admin account not found." }, { status: 404 });
  }

  const valid = await bcrypt.compare(currentPassword, admin.password_hash);
  if (!valid) {
    return NextResponse.json({ error: "Current password is incorrect." }, { status: 403 });
  }

  const updatedEmail = newEmail ? String(newEmail).trim().toLowerCase() : admin.email;
  const updatedHash = newPassword
    ? await bcrypt.hash(newPassword, 12)
    : admin.password_hash;

  await updateAdminCredentials(admin.id, updatedEmail, updatedHash);

  const token = createSessionToken({ id: admin.id, email: updatedEmail });
  const response = NextResponse.json({ success: true, email: updatedEmail });
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
