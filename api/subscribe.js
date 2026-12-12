// THRONED subscribe: server-side insert into Supabase throned_subscribers.
// RLS allows INSERT only for anon/publishable key; no public reads of the list.
// No email/SMS is sent from here — sends need Brad's approval.
const hits = new Map();
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ error: 'method' }); return; }
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60000);
  if (recent.length >= 5) { res.status(429).json({ error: 'slow down' }); return; }
  recent.push(now); hits.set(ip, recent);

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};
  if (body.website) { res.status(200).json({ ok: true }); return; } // honeypot
  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().toLowerCase().slice(0, 254);
  const phone = String(body.phone || '').trim().slice(0, 32);
  const lang = body.lang === 'es' ? 'es' : 'en';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { res.status(400).json({ error: 'email' }); return; }
  if (body.consent !== true) { res.status(400).json({ error: 'consent' }); return; }
  if (phone && !/^[+()\-.\s\d]{7,32}$/.test(phone)) { res.status(400).json({ error: 'phone' }); return; }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) { res.status(500).json({ error: 'config' }); return; }
  try {
    const r = await fetch(`${url}/rest/v1/throned_subscribers`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ name: name || null, email, phone: phone || null, lang, consent: true, source: 'throned' }),
    });
    if (r.status === 409) { res.status(200).json({ ok: true, already: true }); return; }
    if (!r.ok) { res.status(502).json({ error: 'store' }); return; }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ error: 'store' });
  }
};
