interface ApiRequest { method?: string; body?: unknown }
interface ApiResponse {
  setHeader(name: string, value: string): unknown;
  status(code: number): ApiResponse;
  json(data: unknown): unknown;
}

const RECIPIENT = "rvc@godhouse.org";
const MIN_FILL_MS = 4000;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const json = (data: unknown, status = 200) => res.status(status).json(data);
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json({ message: "Method not allowed." }, 405);
  }

  let body: Record<string, unknown>;
  try {
    const raw = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error();
    body = raw as Record<string, unknown>;
  } catch {
    return json({ message: "Please complete the form." }, 400);
  }

  // Bot traps: filled honeypot or impossibly fast submissions are silently accepted and dropped.
  const startedAt = Number(body.startedAt);
  if (str(body.website, 200) || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const fullName = str(body.fullName, 100);
  const email = str(body.email, 254);
  const phone = str(body.phone, 20);
  const testimony = str(body.testimony, 5000);
  const mediaLink = str(body.mediaLink, 500);
  const anonymous = body.anonymous === true;
  if (!fullName || !isEmail(email) || testimony.length < 20 || body.permission !== true) {
    return json({ message: "Please complete all required fields." }, 400);
  }
  if (mediaLink && !/^https:\/\/\S+$/i.test(mediaLink)) {
    return json({ message: "Supporting link must start with https://" }, 400);
  }

  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px 12px;font-weight:bold;color:#0b3b35;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:8px 12px;color:#222">${value}</td></tr>`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;background:#fbf8f1;border:1px solid #e6d9b8;border-radius:12px;overflow:hidden">
<div style="background:#0b3b35;color:#d4af37;padding:20px;text-align:center;font-size:20px;font-weight:bold">New RVC Testimony</div>
<table style="width:100%;border-collapse:collapse;font-size:14px">
${row("Name", esc(fullName))}
${row("Share as anonymous", anonymous ? "<b style='color:#b45309'>YES — do not mention name</b>" : "No")}
${row("Email", esc(email))}
${row("Phone", phone ? esc(phone) : "—")}
${row("Supporting link", mediaLink ? `<a href="${esc(mediaLink)}">${esc(mediaLink)}</a>` : "—")}
${row("Sharing permission", "Granted")}
</table>
<div style="padding:16px 20px;border-top:1px solid #e6d9b8;white-space:pre-wrap;line-height:1.6;color:#222">${esc(testimony)}</div>
<p style="padding:0 20px 16px;font-size:12px;color:#777">Reply to this email to respond to the sender directly.</p></div>`;

  try {
    const token = process.env.SENDER_API_TOKEN;
    if (!token) throw new Error("missing token");
    const sent = await fetch("https://api.sender.net/v2/message/send", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        from: { email: "info@godhouse.org", name: "RVC Testimonies" },
        to: { email: RECIPIENT, name: "RVC Team" },
        reply_to: email,
        subject: `New RVC Testimony — ${anonymous ? "Anonymous" : fullName}`,
        html,
      }),
    });
    const result = (await sent.json().catch(() => null)) as { success?: boolean } | null;
    if (!sent.ok || result?.success !== true) throw new Error(`sender ${sent.status}`);
    return json({ ok: true });
  } catch (error) {
    console.error("testimony send failed", error instanceof Error ? error.message : error);
    return json({ message: "We could not send your testimony right now. Please try again shortly." }, 502);
  }
}
