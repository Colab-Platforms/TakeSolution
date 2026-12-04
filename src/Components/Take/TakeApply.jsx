import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { APPLY_SHEET_URL, jobs } from './careersData';
import { rise, useRiseUp } from './riseUp';
import './take.css';
import './investor.css';
import './careers.css';

/* Applications are sent to our own server code (api/apply.js on Vercel), which emails them with the
   résumé attached to the careers inbox. The visitor stays on this page and sees the result here. */
const ENDPOINT = '/api/apply';
const MAX_MB = 4;

// read the chosen résumé as base64 (for the Google Sheet route)
const toBase64 = (file) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(',')[1] || '');
  r.onerror = reject;
  r.readAsDataURL(file);
});

/* send one application: to the Google Sheet when its address is set, otherwise to the email sender */
async function sendApplication(form, file) {
  if (APPLY_SHEET_URL) {
    const fields = {};
    new FormData(form).forEach((v, k) => { if (k !== 'attachment') fields[k] = String(v); });
    const body = JSON.stringify({ ...fields, resume: { name: file.name, type: file.type, data: await toBase64(file) } });
    // text/plain keeps this a "simple" request, which Google Apps Script accepts from any website
    const r = await fetch(APPLY_SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    return r.json().catch(() => ({ ok: false }));
  }
  const r = await fetch(ENDPOINT, { method: 'POST', body: new FormData(form) });
  const data = await r.json().catch(() => ({}));
  return r.ok ? data : { ...data, ok: false };
}
const CODES = [['IND', '+91'], ['UAE', '+971'], ['USA', '+1'], ['GBR', '+44'], ['SGP', '+65'], ['AUS', '+61']];

function Field({ label, required, children, wide, idx = 0 }) {
  return (
    <label className={`apl-field ${wide ? 'is-wide' : ''}`} {...rise(idx)}>
      <span className="apl-label">{label}{required && '*'}</span>
      {children}
    </label>
  );
}

export default function TakeApply() {
  const root = useRef(null);
  useRiseUp(root);
  const [params] = useSearchParams();
  const job = jobs.find((j) => j.id === params.get('role'));
  const [sent, setSent] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const form = useRef(null);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [sent]);

  // check everything here, then send the form (with the résumé) in the background and show the result on this page
  const onSubmit = async (e) => {
    e.preventDefault();
    const f = form.current;
    setError('');
    if (!f.checkValidity()) { f.reportValidity(); return; }
    if (!file) { setError('Please attach your résumé.'); return; }
    if (file.size > MAX_MB * 1024 * 1024) { setError(`Your résumé must be smaller than ${MAX_MB} MB.`); return; }
    setSending(true);
    try {
      const data = await sendApplication(f, file);
      if (data.ok) { setSent(true); return; }
      setError(data.error || 'We could not send your application right now. Please try again in a few minutes.');
    } catch {
      setError('We could not reach the server. Please check your internet connection and try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="tk tk-inv tk-apply" ref={root}>
      <div className="apl-wrap">
        <div className="apl-card" {...rise(0)}>
          <div className="apl-intro">
            <h1>Apply for a<br />Position</h1>
            <p>Tell us a little about yourself and attach your résumé. Our team reads every application.</p>
          </div>

          {sent ? (
            <div className="apl-done" role="status">
              <svg className="apl-tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-15" /></svg>
              <h2>Thank you!</h2>
              <p>Your application has been sent. We’ll be in touch if your profile is a match.</p>
              <Link to="/careers" className="apl-submit">Back to Careers</Link>
            </div>
          ) : (
            <form ref={form} className="apl-form" action={ENDPOINT} method="POST" encType="multipart/form-data" onSubmit={onSubmit} noValidate>
              {job && <input type="hidden" name="Job Type" value={job.type} />}
              <input type="text" name="_honey" className="apl-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <h2 {...rise(0)}>Personal Information</h2>
              <div className="apl-grid">
                <Field idx={0} label="Full Name" required><input name="Full Name" required autoComplete="name" placeholder="Your full name" /></Field>
                <Field idx={1} label="Email" required><input name="Email" type="email" required autoComplete="email" placeholder="you@example.com" /></Field>
                <Field idx={2} label="Mobile Number" required wide>
                  <span className="apl-phone">
                    <select name="Country Code" defaultValue="IND +91" aria-label="Country code">
                      {CODES.map(([c, n]) => <option key={c} value={`${c} ${n}`}>{c} {n}</option>)}
                    </select>
                    <input name="Mobile Number" type="tel" required inputMode="tel" pattern="[0-9 ]{7,15}" autoComplete="tel-national" placeholder="Mobile number" />
                  </span>
                </Field>
                <Field idx={3} label="Location" required wide><input name="Location" required autoComplete="address-level2" placeholder="City" /></Field>
              </div>

              <h2 {...rise(0)}>Profile information</h2>
              <div className="apl-grid">
                <Field idx={0} label="Position Applying for" required><input name="Position" required defaultValue={job?.title || ''} placeholder="Role you are applying for" /></Field>
                <Field idx={1} label="Qualification" required><input name="Qualification" required placeholder="Highest qualification" /></Field>
                <Field idx={2} label="Portfolio" wide><input name="Portfolio" type="url" placeholder="Add a link to your portfolio" /></Field>
                <Field idx={3} label="Resume" required wide>
                  <span className={`apl-file ${file ? 'has-file' : ''}`}>
                    <input name="attachment" type="file" accept=".pdf,.doc,.docx" onChange={(e) => { setFile(e.target.files?.[0] || null); setError(''); }} />
                    <span>{file ? file.name : 'Attach your Resume'}</span>
                  </span>
                  <small className="apl-hint">PDF or Word, up to {MAX_MB} MB</small>
                </Field>
              </div>

              {error && <p className="apl-error" role="alert">{error}</p>}
              <button type="submit" className={`apl-submit ${sending ? 'is-sending' : ''}`} disabled={sending} {...rise(1)}>
                {sending && <i className="apl-spin" aria-hidden="true" />}<span className="apl-btn-text">{sending ? 'Sending…' : 'Submit'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
