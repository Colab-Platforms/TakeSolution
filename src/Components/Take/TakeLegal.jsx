import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { rise, useRiseUp } from './riseUp';
import { CONTACT, privacy, terms } from './legalData';
import './take.css';
import './investor.css';
import './legal.css';

const DOCS = { privacy, terms };
const Mail = () => <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
const Phone = () => <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>;

function Block({ b }) {
  if (typeof b === 'string') return <p>{b}</p>;
  if (b.list) return <ul>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>;
  if (b.lead) return <p><strong>{b.lead}</strong> {b.text}</p>;
  if (b.privacyLink) return <p>Any personal information you send us is handled under our <Link to="/privacy-policy">Privacy Policy</Link>. If you send us unsolicited ideas or suggestions, we are under no obligation to keep them confidential or to compensate you for them.</p>;
  if (b.contactLine) return <p>For any questions about these Terms, write to us at <Mail /> or call <Phone />.</p>;
  return null;
}

/* Privacy Policy (/privacy-policy) and Terms of Use (/terms-of-use): dark title band, then the text on white */
export default function TakeLegal({ doc }) {
  const root = useRef(null);
  useRiseUp(root);
  const d = DOCS[doc];
  const { hash } = useLocation();
  // links such as /privacy-policy#cookies open at that section
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, [hash, doc]);
  return (
    <main className="tk tk-inv tk-legal" ref={root}>
      <section className="inv-hero">
        <div className="inv-hero-in">
          <p className="inv-crumb" {...rise(0)}>Legal <span>/</span> {d.title}</p>
          <h1 {...rise(1)}>{d.title}</h1>
          <p className="lg-sub" {...rise(2)}><strong>TAKE Limited</strong> (formerly TAKE Solutions Limited)</p>
        </div>
      </section>

      <article className="lg-body">
        <div className="lg-intro" {...rise(0)}>{d.intro.map((p) => <p key={p}>{p}</p>)}</div>
        {d.sections.map((s) => (
          <section key={s.id} id={s.id} className="lg-sec" {...rise(0)}>
            <h2>{s.heading}</h2>
            {s.officer && (
              <address className="lg-officer">
                <p><strong>{CONTACT.officer}</strong>, {CONTACT.role}</p>
                <p>TAKE Limited</p>
                <p>{CONTACT.address}</p>
                <p>Email: <Mail /></p>
                <p>Phone: <Phone /></p>
              </address>
            )}
            {s.body.map((b, k) => <Block key={k} b={b} />)}
          </section>
        ))}
        <p className="lg-other" {...rise(0)}>
          {doc === 'privacy' ? <>See also our <Link to="/terms-of-use">Terms of Use</Link>.</> : <>See also our <Link to="/privacy-policy">Privacy Policy</Link>.</>}
        </p>
      </article>
    </main>
  );
}
