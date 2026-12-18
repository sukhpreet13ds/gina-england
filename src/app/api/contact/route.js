import { NextResponse } from "next/server";
import { createSubmission } from "@/lib/db";
import { sendMailgunNotification } from "@/lib/mailgun";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields (Name, Email, Subject, Message) are required." },
        { status: 400 }
      );
    }

    await createSubmission({ name, email, subject, message });

    let mailStatus = { sent: false };
    try {
      mailStatus = await sendMailgunNotification({ name, email, subject, message });
    } catch (mailErr) {
      console.error("Mailgun notification failed:", mailErr);
    }

    return NextResponse.json({ success: true, mailSent: mailStatus.sent });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Unable to submit your message right now. Please try again." },
      { status: 500 }
    );
  }
}
