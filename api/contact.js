/**
 * Vercel Serverless Function — POST /api/contact
 * Sends email via Resend (https://resend.com). Configure env vars in Vercel project settings.
 */

const MAX_LEN = {
  name: 120,
  email: 254,
  company: 200,
  message: 8000,
};

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw.trim()) return {};
  return JSON.parse(raw);
}

function validatePayload(body) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors = {};
  if (!name) errors.name = "Name is required.";
  else if (name.length > MAX_LEN.name) errors.name = "Name is too long.";
  if (!email) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email.";
  else if (email.length > MAX_LEN.email) errors.email = "Email is too long.";
  if (company.length > MAX_LEN.company) errors.company = "Company is too long.";
  if (!message) errors.message = "Message is required.";
  else if (message.length < 20) errors.message = "Message should be at least 20 characters.";
  else if (message.length > MAX_LEN.message) errors.message = "Message is too long.";

  return { ok: Object.keys(errors).length === 0, errors, data: { name, email, company, message } };
}

function setCors(res, origin) {
  const allowed = process.env.ALLOWED_ORIGIN;
  if (allowed) {
    if (origin === allowed) {
      res.setHeader("Access-Control-Allow-Origin", origin);
    }
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

export default async function handler(req, res) {
  const origin = req.headers.origin || "";

  setCors(res, origin);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return res.status(503).json({
      error: "Contact form is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL.",
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return res.status(400).json({ error: "Invalid JSON body." });
  }

  const result = validatePayload(body);
  if (!result.ok) {
    return res.status(400).json({ errors: result.errors });
  }

  const { name, email, company, message } = result.data;
  const subject = `Gangstech contact: ${name}`;
  const html = `
    <h2>New contact form submission</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company || "—")}</p>
    <p><strong>Message:</strong></p>
    <pre style="white-space:pre-wrap;font-family:inherit;">${escapeHtml(message)}</pre>
  `;

  try {
    const sendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        html,
      }),
    });

    const text = await sendRes.text();
    if (!sendRes.ok) {
      console.error("Resend error:", sendRes.status, text);
      return res.status(502).json({ error: "Could not send email. Try again later." });
    }

    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Could not send email. Try again later." });
  }
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
