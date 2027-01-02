import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { rise, useRiseUp } from './riseUp';
import './take.css';
import './investor.css';
import './careers.css';

/* "Let's Talk" page (/contact). The form posts JSON to our own server code (api/contact.js on Vercel),
   which emails the query to the team inbox. The visitor stays on this page and sees the result here. */
const ENDPOINT = '/api/contact';

const CODES = [['IND', '+91'], ['UAE', '+971'], ['USA', '+1'], ['GBR', '+44'], ['SGP', '+65'], ['AUS', '+61']];

// left column links (the design's list), in order
const LINKS = [
  ['secretarial@takelimited.com', 'mailto:secretarial@takelimited.com'],
  ['partners@takelimited.com', 'mailto:partners@takelimited.com'],
  ['care@takelimited.com', 'mailto:care@takelimited.com'],
  ['LinkedIn', 'https://in.linkedin.com/company/take-ltd'],
  ['Instagram', 'https://www.instagram.com/takehealth_'],
];

const Arrow = () => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;

function Field({ label, children, wide, idx = 0 }) {
  return (
    <label className={`apl-field ${wide ? 'is-wide' : ''}`} {...rise(idx)}>
      <span className="apl-label">{label}*</span>
      {children}
    </label>
  );
}

export default function TakeContact() {
  const root = useRef(null);
  const { state } = useLocation(); // TAKE Labs bookings arrive with the brief already written
  useRiseUp(root);
  const form = useRef(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const f = form.current;
    setError('');
    if (!f.checkValidity()) { f.reportValidity(); return; }
    setSending(true);
    try {
      const body = JSON.stringify(Object.fromEntries(new FormData(f)));
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.ok) { setSent(true); return; }
      setError(data.error || 'We could not send your message right now. Please try again in a few minutes.');
    } catch {
      setError('We could not reach the server. Please check your internet connection and try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="tk tk-inv tk-apply tk-talk" ref={root}>
      <div className="apl-wrap">
        <div className="apl-card" {...rise(0)}>
          <div className="apl-intro">
            <h1>Let’s<br />Talk Ideas</h1>
            <p>Whether it’s a bold new idea, a problem you’re still figuring out, or something in between.</p>
            <ul className="talk-links">
              {LINKS.map(([name, href], k) => (
                <li key={name} {...rise(k + 1)}>
                  <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span>{name}</span><Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {sent ? (
            <div className="apl-done" role="status">
              <svg className="apl-tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-15" /></svg>
              <h2>Thank you!</h2>
              <p>Your message has been sent. Our team will get back to you soon.</p>
              <button type="button" className="apl-submit" onClick={() => { form.current?.reset(); setSent(false); }}>Send another message</button>
            </div>
          ) : (
            <form ref={form} className="apl-form" action={ENDPOINT} method="POST" onSubmit={onSubmit} noValidate>
              <input type="text" name="_honey" className="apl-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <h2 {...rise(0)}>Personal Information</h2>
              <div className="apl-grid">
                <Field idx={0} label="Full Name"><input name="Full Name" required maxLength={120} autoComplete="name" placeholder="Your full name" /></Field>
                <Field idx={1} label="Email"><input name="Email" type="email" required maxLength={160} autoComplete="email" placeholder="you@example.com" /></Field>
                <Field idx={2} label="Mobile Number" wide>
                  <span className="apl-phone">
                    <select name="Country Code" defaultValue="IND +91" aria-label="Country code">
                      {CODES.map(([c, n]) => <option key={c} value={`${c} ${n}`}>{c} {n}</option>)}
                    </select>
                    <input name="Mobile Number" type="tel" required inputMode="tel" pattern="[0-9 ]{7,15}" autoComplete="tel-national" placeholder="Mobile number" />
                  </span>
                </Field>
                <Field idx={3} label="Project Brief" wide>
                  <textarea name="Project Brief" defaultValue={state?.brief} required maxLength={5000} rows={6} placeholder="Tell us what’s on your mind." />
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
