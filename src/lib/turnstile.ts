/** Verifies a Cloudflare Turnstile token. If TURNSTILE_SECRET is not set verification is skipped (honeypot + rate limit still apply) and a warning is logged. */
export async function verifyTurnstile(token: string | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") console.warn("[quote] TURNSTILE_SECRET is not set — spam check skipped");
    return { ok: true, skipped: true };
  }
  if (!token) return { ok: false, skipped: false };
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip !== "unknown") body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const j = (await r.json()) as { success?: boolean };
    return { ok: !!j.success, skipped: false };
  } catch {
    return { ok: false, skipped: false };
  }
}
