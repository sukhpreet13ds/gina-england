export async function sendMailgunNotification({ name, email, subject, message }) {
  const apiKey = process.env.MAILGUN_API_KEY;
  const domain = process.env.MAILGUN_DOMAIN;
  const fromEmail = process.env.MAILGUN_FROM_EMAIL || `noreply@${domain || "ginaengland.com"}`;
  const toEmail = process.env.MAILGUN_TO_EMAIL || "gina@ginaengland.com";

  if (!apiKey || !domain) {
    return { sent: false, reason: "Mailgun credentials not configured" };
  }

  const form = new URLSearchParams();
  form.append("from", `Gina England Website <${fromEmail}>`);
  form.append("to", toEmail);
  form.append("h:Reply-To", email);
  form.append("subject", `[Website Inquiry] ${subject}`);
  form.append(
    "text",
    `New contact form submission:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
  );
  form.append(
    "html",
    `
      <div style="font-family: Arial, sans-serif; max-width: 600px; color: #171717;">
        <h2 style="color: #10517E; margin-bottom: 16px;">New Website Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `
  );

  const auth = Buffer.from(`api:${apiKey}`).toString("base64");
  const res = await fetch(`https://api.mailgun.net/v3/${domain}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form.toString(),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Mailgun error (${res.status}): ${errText}`);
  }

  return { sent: true };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
