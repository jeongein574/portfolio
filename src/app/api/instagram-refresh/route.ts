// Called by a Vercel cron job once a week (see vercel.json) to keep the
// Instagram token from expiring. Tokens last 60 days and each refresh resets that.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const token = process.env.INSTAGRAM_TOKEN;
  if (!token) return Response.json({ ok: false, reason: "INSTAGRAM_TOKEN not set" });
  const res = await fetch(
    `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`,
    { cache: "no-store" },
  );
  const json = (await res.json()) as { expires_in?: number };
  return Response.json({ ok: res.ok, expiresInDays: json.expires_in ? Math.round(json.expires_in / 86400) : null });
}
