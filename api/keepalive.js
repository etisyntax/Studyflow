/* global process */
// Vercel calls this once a day (see vercel.json) so the Supabase project
// never goes a week without activity, which is when free projects get paused.
export default async function handler(req, res) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_KEY;

  if (!url || !key) {
    return res.status(500).json({ ok: false, error: "Supabase settings are missing" });
  }

  try {
    const response = await fetch(`${url}/rest/v1/rpc/landing_stats`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: "{}",
    });
    return res.status(response.ok ? 200 : 502).json({ ok: response.ok, status: response.status });
  } catch {
    return res.status(502).json({ ok: false, error: "Could not reach Supabase" });
  }
}
