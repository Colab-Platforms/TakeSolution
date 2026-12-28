import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import useScrollFx from './useScrollFx';
import { TakeIntelligence, TakeLoop } from './TakeStory';
import { TakeDetails, TakeEcosystem, TakeLabTiles, TakePillars, TakeScience } from './TakeHome2';
import { TakeHero, TakeWhatIf } from './TakeFirst';
import { SECTIONS, hasLeftHome, scrollToSection } from './scrollToSection';
import './take.css';

const img = (n) => `/assets/take/${n}`;
const markers = ['Cholesterol', 'Triglycerides', 'Non-HDL Cholesterol', 'Total Bilirubin', 'Globulin', 'Fasting Glucose', 'Free T4', 'Progesterone', 'Serum Iron', 'Fibrinogen', 'Vitamin D', 'HbA1c'];
// member stories (Trusted by leaders): poster on the card, the full video with sound opens on tap
// order on the strip: the newest story (member7) first
const videos = [7, 1, 2, 3, 4, 5, 6].map((n) => `members/member${n}`);
const news = [
  ['2015', 'Meta-analysis', 'Effect and safety of berberine in type 2 diabetes, hyperlipidaemia and hypertension', 'Lan J et al. · Journal of Ethnopharmacology', '27 RCTs. Berberine with lifestyle changes lowered glucose and lipid markers more than lifestyle changes alone. Trial quality varied.'],
  ['2012', 'Meta-analysis', 'Berberine in the treatment of type 2 diabetes: a systematic review', 'Dong H et al. · Evid-Based Complement Alternat Med', '14 RCTs. Meaningful reductions in fasting glucose and HbA1c, with few serious side effects.'],
  ['2008', 'Clinical trial', 'Efficacy of berberine in patients with type 2 diabetes mellitus', 'Yin J, Xing H, Ye J · Metabolism', "3-month trial. Berberine's effect on fasting glucose and HbA1c was comparable to metformin in newly diagnosed adults."],
  ['2016', 'Review', 'Research progress on berberine with a special focus on its oral bioavailability', 'Liu CS et al. · Fitoterapia', 'The delivery problem. Why oral berberine is poorly absorbed and how lipid-based carriers can improve it.'],
];
const investors = [
  ['Financial Results', 'Quarterly & Annual', '/investor#financial-results'],
  ['Annual Reports', 'Company Performance', '/investor#annual-reports'],
  ['Governance & Disclosures', 'Policies & Exchange Updates', '/investor#corporate-governance'],
];
const faqs = [
  ['Why did Take Solutions become Take Limited?', 'Our new name reflects a broader focus. Alongside life-sciences technology, we now build AI products for diagnostics and preventive health. Our listing and shareholders’ holdings are unchanged.'],
  ['How do you keep health data secure?', 'Your health data stays private and under your control. We collect only what’s needed, protect it at every step and handle it in line with India’s Digital Personal Data Protection Act.'],
  ['What does TAKE do?', 'TAKE is a longevity and health optimisation company. We combine personal health intelligence, biomarker insights and clinically studied nutrition into one ecosystem that helps people understand their biology, slow the drift of ageing and add more good years, not just more years.'],
  ['Where can I find financial results and filings?', <>Every quarterly result, annual report and stock exchange filing is on our <Link to="/investor">Investor page</Link>.</>],
  ['How can my organisation partner with TAKE?', <>Write to <a href="mailto:partnership@takelimited.com">partnership@takelimited.com</a> and our team will get back to you.</>],
];

/* Berberine capsules video behind "Health starts with what you take." (muted for iPhone autoplay, plays only while on screen) */
const CloseIcon = () => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
const ExpandIcon = () => <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/* Large view of a member story: centred over the page, carries on from the same moment.
   Closes on ×, Esc or a tap outside, and hands the time back to the card. */
function MemberBig({ src, start, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const close = () => onClose(ref.current?.currentTime || 0);
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); html.style.overflow = prev; };
  }, [onClose]);
  const close = () => onClose(ref.current?.currentTime || 0);
  return createPortal(
    <div className="tk-player" role="dialog" aria-modal="true" aria-label="Member story" onClick={close}>
      <div className="tk-player-box" onClick={(e) => e.stopPropagation()}>
        <video
          ref={ref}
          src={img(`${src}.mp4`)}
          poster={img(`${src}.jpg`)}
          controls
          playsInline
          onLoadedMetadata={(e) => { const v = e.currentTarget; try { v.currentTime = start; } catch { /* not seekable yet */ } v.play().catch(() => {}); }}
        />
        <button type="button" className="tk-player-close" onClick={close} aria-label="Close large video"><CloseIcon /></button>
      </div>
    </div>,
    document.body,
  );
}

/* One member story card. Tap: the video plays right there in the card, with sound and controls.
   The expand button opens it large; × (or the end of the video) puts the card back to its picture. */
function MemberCard({ src, on, onPlay, onStop, hidden }) {
  const vid = useRef(null);
  const [big, setBig] = useState(null); // start time of the large view, or null
  if (on) {
    const expand = () => { const v = vid.current; setBig(v ? v.currentTime : 0); v?.pause(); };
    const shrink = (t) => {
      setBig(null);
      const v = vid.current;
      if (v) { try { v.currentTime = t; } catch { /* ignore */ } v.play().catch(() => {}); }
    };
    return (
      <div className="tk-video is-playing">
        <video ref={vid} src={img(`${src}.mp4`)} poster={img(`${src}.jpg`)} controls autoPlay playsInline onEnded={onStop} />
        <div className="tk-video-tools">
          <button type="button" className="tk-video-tool" onClick={expand} aria-label="View large"><ExpandIcon /></button>
          <button type="button" className="tk-video-tool" onClick={onStop} aria-label="Stop video"><CloseIcon /></button>
        </div>
        {big !== null && <MemberBig src={src} start={big} onClose={shrink} />}
      </div>
    );
  }
  return (
    <button type="button" className="tk-video" aria-label="Play member story" tabIndex={hidden ? -1 : 0} onClick={onPlay}>
      <img src={img(`${src}.jpg`)} alt="" loading="lazy" draggable="false" />
      <span className="tk-video-play"><i className="bi bi-play-fill" /></span>
    </button>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="tk-faq-list">
      {faqs.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className={`tk-faq-item ${on ? 'open' : ''}`}>
            <button type="button" className="tk-faq-q" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <span>{q}</span>
              <i className="tk-faq-icon" aria-hidden="true" />
            </button>
            <div className="tk-faq-a"><div><p>{a}</p></div></div>
          </div>
        );
      })}
    </div>
  );
}

export default function TakeHome() {
  const root = useRef(null);
  useScrollFx(root);
  const [playing, setPlaying] = useState(-1); // which member card is playing (-1: none)
  const { hash } = useLocation();
  // opening or refreshing the home page always starts on the landing page, step 01
  useEffect(() => {
    if (window.location.hash) return;
    // back from another page (Investors, Contact...): skip the "What If" intro and open on the video hero
    if (hasLeftHome()) window.dispatchEvent(new Event('tk:skip-whatif'));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  // opened as /#investors or /#faq (header link from another page): go straight to that section
  useEffect(() => {
    const id = hash.slice(1);
    if (!SECTIONS.includes(id)) return undefined;
    const t = setTimeout(() => scrollToSection(id), 150);
    return () => clearTimeout(t);
  }, [hash]);
  return (
    <main className="tk" ref={root}>
      <TakeWhatIf />
      <TakeHero />

      {/* new home design (Figma "TAKE Limited - Home") from here down */}
      <TakeEcosystem />
      <TakeIntelligence />
      <TakeLoop />
      <TakeDetails />
      <TakePillars />
      <TakeScience />



      <section className="tk-feature tk-feature-light tk-feature-flush" style={{ '--bg': `url(${img('blood.jpg')})` }}>
        <div className="tk-feature-bg" data-parallax aria-hidden="true" />
        <div className="tk-feature-copy tk-blood-copy" data-reveal="blood">
          <h2><span><span>Beneath the Surface.</span></span><span><span>Beyond the Numbers.</span></span></h2>
          <p>One blood draw that reads your heart, metabolism, hormones and nutrients, with a clear next step for each result.</p>
          <Link to="/contact" className="tk-btn tk-btn-dark">Join the waitlist</Link>
        </div>
      </section>
      <div className="tk-ticker tk-ticker-markers">
        <div className="tk-ticker-track">
          {[...markers, ...markers].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <TakeLabTiles />

      <section className="tk-trust">
        <div className="tk-trust-head">
          <h2 data-reveal="up"><span>Real People</span>Personal Progress</h2>
          <p data-reveal="up" style={{ '--i': 1 }}>Discover how people are making sense of their health, building everyday routines and making more informed decisions with TAKE.</p>
        </div>
        <div className="tk-videos" data-reveal="fade">
          <div className={`tk-videos-track ${playing >= 0 ? 'is-paused' : ''}`}>
            {[...videos, ...videos].map((v, i) => (
              <MemberCard key={i} src={v} on={playing === i} hidden={i >= videos.length} onPlay={() => setPlaying(i)} onStop={() => setPlaying(-1)} />
            ))}
          </div>
        </div>
      </section>

      <section className="tk-section tk-news" id="news">
        <div className="tk-head"><h2 data-reveal="up">Latest News.</h2></div>
        <div className="tk-news-list">
          {news.map(([y, tag, t, src, d], k) => (
            <article key={t} className="tk-news-row" data-reveal="up" style={{ '--i': k }}>
              <span className="tk-news-year">{y}</span>
              <div className="tk-news-main"><em className="tk-tag">{tag}</em><h4>{t}</h4><small>{src}</small></div>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tk-section tk-investors" id="investors">
        <div className="tk-head"><h2 data-reveal="up">Investors.</h2></div>
        <div className="tk-inv-list">
          {investors.map(([t, s, to], k) => (
            <Link key={t} to={to} className="tk-inv-row" data-reveal="up" style={{ '--i': k }}>
              <span><b>{t}</b><small>{s}</small></span><i aria-hidden="true">→</i>
            </Link>
          ))}
        </div>
      </section>

      <section className="tk-section tk-faq" id="faq">
        <h2>Common<br />Questions.</h2>
        <Faq />
      </section>
    </main>
  );
}
