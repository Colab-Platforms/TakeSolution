/* global process, Buffer */
/* Careers "Apply for a Position" form -> email (Vercel serverless function, POST /api/apply).
 *
 * Sends every application, with the résumé attached, through a Gmail account.
 * Set these in Vercel -> Project -> Settings -> Environment Variables:
 *   GMAIL_USER          the Gmail address that sends the email (e.g. businesscommon2025@gmail.com)
 *   GMAIL_APP_PASSWORD  a Google "App Password" for that account (16 letters, not the normal password)
 *   APPLY_TO            optional: where applications go (defaults to GMAIL_USER)
 */
import Busboy from 'busboy';
import nodemailer from 'nodemailer';

const MAX_BYTES = 4 * 1024 * 1024; // Vercel accepts request bodies up to about 4.5 MB
const OK_TYPES = /\.(pdf|docx?)$/i;
const REQUIRED = ['Full Name', 'Email', 'Mobile Number', 'Location', 'Position', 'Qualification'];
const ORDER = ['Full Name', 'Email', 'Country Code', 'Mobile Number', 'Location', 'Position', 'Job Type', 'Qualification', 'Portfolio'];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function readForm(req) {
  return new Promise((resolve, reject) => {
    const fields = {};
    let file = null;
    let tooBig = false;
    const bb = Busboy({ headers: req.headers, limits: { files: 1, fileSize: MAX_BYTES, fields: 30, fieldSize: 10000 } });
    bb.on('field', (name, value) => { fields[name] = String(value).trim(); });
    bb.on('file', (name, stream, info) => {
      const chunks = [];
      stream.on('data', (c) => chunks.push(c));
      stream.on('limit', () => { tooBig = true; });
      stream.on('end', () => { if (info.filename) file = { filename: info.filename, contentType: info.mimeType, content: Buffer.concat(chunks) }; });
    });
    bb.on('error', reject);
    bb.on('close', () => resolve({ fields, file, tooBig }));
    req.pipe(bb);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'Method not allowed' }); }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.APPLY_TO || user;
  if (!user || !pass) return res.status(500).json({ ok: false, error: 'The application email is not set up yet. Please try again later.' });

  let form;
  try { form = await readForm(req); } catch { return res.status(400).json({ ok: false, error: 'We could not read the form. Please try again.' }); }
  const { fields, file, tooBig } = form;

  if (fields._honey) return res.status(200).json({ ok: true }); // spam bot filled the hidden field: pretend it worked
  const missing = REQUIRED.filter((k) => !fields[k]);
  if (missing.length) return res.status(400).json({ ok: false, error: `Please fill in: ${missing.join(', ')}.` });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.Email)) return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  if (tooBig) return res.status(400).json({ ok: false, error: 'Your résumé must be smaller than 4 MB.' });
  if (!file || !file.content.length) return res.status(400).json({ ok: false, error: 'Please attach your résumé.' });
  if (!OK_TYPES.test(file.filename)) return res.status(400).json({ ok: false, error: 'Please attach your résumé as a PDF or Word file.' });

  const role = fields.Position + (fields['Job Type'] ? ` (${fields['Job Type']})` : '');
  const rows = ORDER.filter((k) => fields[k]).map((k) => `<tr><td style="padding:8px 14px;border:1px solid #e5e7eb;background:#f7f7f8;font-weight:600">${esc(k)}</td><td style="padding:8px 14px;border:1px solid #e5e7eb">${esc(fields[k])}</td></tr>`).join('');
  const text = ORDER.filter((k) => fields[k]).map((k) => `${k}: ${fields[k]}`).join('\n');

  try {
    const mail = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
    await mail.sendMail({
      from: `"TAKE Careers" <${user}>`,
      to,
      replyTo: `"${fields['Full Name'].replace(/"/g, '')}" <${fields.Email}>`,
      subject: `Job application: ${role} – ${fields['Full Name']}`,
      text: `New job application from the TAKE website\n\n${text}\n\nRésumé attached: ${file.filename}`,
      html: `<p style="font-family:Arial,sans-serif">New job application from the TAKE website</p><table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows}</table><p style="font-family:Arial,sans-serif;font-size:13px;color:#555">Résumé attached: ${esc(file.filename)}</p>`,
      attachments: [{ filename: file.filename, content: file.content, contentType: file.contentType }],
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('apply: send failed', e?.message);
    return res.status(502).json({ ok: false, error: 'We could not send your application right now. Please try again in a few minutes.' });
  }
}
