// Receives form posts from the website and forwards them by email via the Resend API.
const FIELDS = [
  ['ad', 'Ad Soyad'], ['firma', 'Firma'], ['eposta', 'E-posta'], ['tel', 'Telefon'],
  ['hizmet', 'İlgilenilen Hizmet'], ['mesaj', 'Mesaj'],
];
const MAX = { ad: 120, firma: 160, eposta: 200, tel: 40, hizmet: 120, mesaj: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function cors(origin, env) {
  const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
  return allowed.includes(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Accept, Content-Type', Vary: 'Origin' }
    : null;
}

const json = (body, status, headers) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = cors(origin, env);
    if (!headers) return json({ ok: false, error: 'origin' }, 403, {});
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405, headers);

    let form;
    try { form = await request.formData(); } catch { return json({ ok: false, error: 'body' }, 400, headers); }

    // Honeypot: bots fill the hidden field. Pretend success so they do not retry.
    if ((form.get('_honey') || '').toString().trim()) return json({ ok: true }, 200, headers);

    const data = {};
    for (const [key] of FIELDS) data[key] = (form.get(key) || '').toString().trim().slice(0, MAX[key]);
    if (!data.ad || !data.firma || !EMAIL_RE.test(data.eposta) || !form.get('kvkk')) {
      return json({ ok: false, error: 'invalid' }, 422, headers);
    }

    const subject = `${(form.get('_subject') || 'Web sitesi talebi').toString().slice(0, 120)}: ${data.firma}`;
    const rows = FIELDS.filter(([k]) => data[k]).map(([k, label]) => `<tr><th align="left" style="padding:6px 12px;background:#f3f6fa">${label}</th><td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(data[k])}</td></tr>`).join('');
    const text = FIELDS.filter(([k]) => data[k]).map(([k, label]) => `${label}: ${data[k]}`).join('\n');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: env.TO_EMAIL.split(',').map((s) => s.trim()),
        reply_to: data.eposta,
        subject,
        html: `<table style="border-collapse:collapse;font:14px Arial,sans-serif">${rows}</table><p style="font:12px Arial;color:#667">${escapeHtml(origin)} formundan gönderildi.</p>`,
        text,
      }),
    });
    if (!res.ok) {
      console.log('resend error', res.status, await res.text());
      return json({ ok: false, error: 'send' }, 502, headers);
    }
    return json({ ok: true }, 200, headers);
  },
};
