// POST /api/lead — sends pricing requests and newsletter signups to the team inbox via Resend.
// Needs RESEND_API_KEY in Vercel env vars. Optional: LEAD_TO (default team@hardtomarket.com), LEAD_FROM.
const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const email = String(body.email || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' });
  if (!process.env.RESEND_API_KEY) return res.status(500).json({ error: 'Email is not configured' });

  const type = body.type === 'newsletter' ? 'Newsletter signup' : 'Pricing request';
  const rows = ['name', 'email', 'store', 'budget', 'services', 'notes', 'page']
    .filter((k) => body[k] && String(body[k]).length)
    .map((k) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><b>${k}</b></td><td>${esc(Array.isArray(body[k]) ? body[k].join(', ') : body[k])}</td></tr>`)
    .join('');

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_FROM || 'Hard to Market <site@hardtomarket.com>',
      to: [process.env.LEAD_TO || 'team@hardtomarket.com'],
      reply_to: email,
      subject: `${type}: ${body.name || email}`,
      html: `<h2>${type}</h2><table>${rows}</table>`,
    }),
  });
  if (!r.ok) return res.status(502).json({ error: 'Send failed' });
  return res.status(200).json({ ok: true });
};
