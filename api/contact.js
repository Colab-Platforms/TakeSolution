/* global process, Buffer */
/* "Let's Talk" contact form -> email (Vercel serverless function).
 *
 * POST /api/contact   (JSON, sent by the form on /contact)
 *   body:  { "Full Name"*, "Email"*, "Country Code", "Mobile Number"*, "Project Brief"*, "_honey" }
 *   reply: { ok: true }  or  { ok: false, error: "message to show the visitor" }
 *
 * Every query is emailed to CONTACT_TO (default: the same inbox as careers applications).
 * It uses the same sending service as api/apply.js, set in Vercel -> Settings -> Environment Variables:
 *   RESEND_API_KEY, or GMAIL_USER + GMAIL_APP_PASSWORD
 *   CONTACT_TO   optional: a different inbox for queries
 */
import nodemailer from 'nodemailer';

const REQUIRED = ['Full Name', 'Email', 'Mobile Number', 'Project Brief'];
const ORDER = ['Full Name', 'Email', 'Country Code', 'Mobile Number', 'Project Brief'];
const MAX_LEN = { 'Full Name': 120, Email: 160, 'Country Code': 20, 'Mobile Number': 20, 'Project Brief': 5000 };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Vercel parses JSON bodies itself; the local dev server hands over the raw stream
async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = [];
  let size = 0;
  for await (const c of req) { size += c.length; if (size > 64 * 1024) throw new Error('too big'); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'Method not allowed' }); }

  const resendKey = process.env.RESEND_API_KEY;
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO || process.env.APPLY_TO || 'businesscommon2025@gmail.com';
  if (!resendKey && !(user && pass)) return res.status(500).json({ ok: false, error: 'The contact form is not set up yet. Please try again later.' });

  let raw;
  try { raw = await readBody(req); } catch { return res.status(400).json({ ok: false, error: 'We could not read the form. Please try again.' }); }

  const fields = {};
  for (const k of [...ORDER, '_honey']) fields[k] = String(raw?.[k] ?? '').trim().slice(0, MAX_LEN[k] || 200);

  if (fields._honey) return res.status(200).json({ ok: true }); // spam bot filled the hidden field: pretend it worked
  const missing = REQUIRED.filter((k) => !fields[k]);
  if (missing.length) return res.status(400).json({ ok: false, error: `Please fill in: ${missing.join(', ')}.` });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.Email)) return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  if (!/^[0-9 ]{7,15}$/.test(fields['Mobile Number'])) return res.status(400).json({ ok: false, error: 'Please enter a valid mobile number.' });

  const shown = ORDER.filter((k) => fields[k]);
  const rows = shown.map((k) => `<tr><td style="padding:8px 14px;border:1px solid #e5e7eb;background:#f7f7f8;font-weight:600;vertical-align:top">${esc(k)}</td><td style="padding:8px 14px;border:1px solid #e5e7eb;white-space:pre-wrap">${esc(fields[k])}</td></tr>`).join('');
  const subject = `New query from the website – ${fields['Full Name']}`;
  const text = `New "Let's Talk" query from the TAKE website\n\n${shown.map((k) => `${k}: ${fields[k]}`).join('\n')}`;
  const html = `<p style="font-family:Arial,sans-serif">New "Let's Talk" query from the TAKE website</p><table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows}</table>`;

  try {
    if (resendKey) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: process.env.CONTACT_FROM || 'TAKE Website <onboarding@resend.dev>', to: [to], reply_to: fields.Email, subject, text, html }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
    } else {
      const mail = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
      await mail.sendMail({ from: `"TAKE Website" <${user}>`, to, replyTo: `"${fields['Full Name'].replace(/"/g, '')}" <${fields.Email}>`, subject, text, html });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('contact: send failed', e?.message);
    return res.status(502).json({ ok: false, error: 'We could not send your message right now. Please try again in a few minutes.' });
  }
}
