import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BackToTop from './BackToTop';
import { rise, useRiseUp } from './riseUp';
import { markLeftHome } from './scrollToSection';
import { TAKE_LOGO_PATH, TAKE_LOGO_VIEWBOX } from './takeLogoPath';
import { AREAS, CLOSER, COMPARE, FEATURES, FOOTER, GENES, HANDLERS, PILLS, PILLS_PHONE, PRICE_NOTE, QUESTIONS, STATEMENT, STEPS, TESTS, TICKER } from './labsData';
import './take.css';
import './labs.css';

/* TAKE Labs (/take-labs): home blood and DNA tests. Opened from "TAKE.Labs" in the site menu.
   It has its own header and footer, so its route sits outside the shared layout (see Routes.jsx). */
const A = '/assets/take/labs/';

const Logo = ({ className }) => <svg className={className} viewBox={TAKE_LOGO_VIEWBOX} aria-label="TAKE" role="img"><path d={TAKE_LOGO_PATH} /></svg>;
const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Tick = () => <svg viewBox="0 0 24 24" role="img" aria-label="Yes"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Dash = () => <svg viewBox="0 0 24 24" role="img" aria-label="No"><path d="M1 12h22" fill="none" stroke="currentColor" strokeWidth="2" /></svg>;

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'instant' : 'smooth', block: 'start' });

// true on phones, where the design uses a different layout
const PHONE = '(max-width: 767px)';
function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const m = window.matchMedia(PHONE);
    const on = () => setPhone(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return phone;
}

// runs paint() once per frame while the page scrolls or resizes
function onScrollFrame(paint) {
  let raf = 0;
  const on = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; paint(); }); };
  paint();
  window.addEventListener('scroll', on, { passive: true });
  window.addEventListener('resize', on);
  return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
}

// heading lines that slide up from below, one after another (see "text" in labs.css)
const textUp = { 'data-reveal': 'text' };
const Lines = ({ lines }) => lines.map((l, k) => <span key={l} className="lb-line" style={{ '--l': k }}><span>{l}</span></span>);

const BookButton = ({ big, onClick }) => (
  <button type="button" className={`lb-book ${big ? 'is-big' : ''}`} onClick={onClick}>
    <span>Book a home test</span><i><Arrow /></i>
  </button>
);

// phoneLines: where the heading breaks on phones, when that differs
function Head({ kicker, lines, phoneLines, children, plain }) {
  const phone = usePhone();
  return (
    <div className="lb-head" {...textUp}>
      <p className={`lb-kicker ${plain ? 'is-plain' : ''}`}>{kicker}</p>
      <h2 className="lb-h2"><Lines lines={(phone && phoneLines) || lines} /></h2>
      {children}
    </div>
  );
}

// endless row: the list is drawn twice, so sliding by half loops without a jump
const Loop = ({ items, className }) => (
  <div className={`lb-loop ${className}`}>
    {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 || undefined}>{[...items, ...items].map((t, k) => <li key={k} aria-hidden={k >= items.length || undefined}>{t}</li>)}</ul>)}
  </div>
);

/* The sentence stays pinned in the middle of the screen while the page scrolls, and its words light up
   one after another (scrolling back dims them again). */
const WORDS = STATEMENT.split(' ');
function Statement() {
  const box = useRef(null);
  useEffect(() => {
    const words = box.current.querySelectorAll('p span');
    if (calm()) { words.forEach((w) => w.classList.add('is-lit')); return undefined; }
    return onScrollFrame(() => {
      const { top, height } = box.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 just before the section pins, 1 a little before it lets go
      const p = (vh * 0.1 - top) / ((height - vh) * 0.88 + vh * 0.1);
      words.forEach((w, k) => w.classList.toggle('is-lit', p * words.length > k));
    });
  }, []);
  return (
    <section className="lb-say" ref={box}>
      <div className="lb-say-pin">
        <Logo className="lb-say-mark" />
        <p>{WORDS.map((w, k) => <span key={k}>{w} </span>)}</p>
      </div>
    </section>
  );
}

function BodyVideo() {
  const video = useRef(null);
  useEffect(() => {
    const v = video.current;
    v.muted = true;
    v.setAttribute('muted', ''); // iPhone only autoplays videos that carry this attribute
    if (calm()) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={video} src={`${A}body.mp4`} poster={`${A}body.jpg`} muted loop playsInline preload="metadata" />;
}

const REPORT = 'Sample TAKE Labs report: 42 of 48 markers in range, 4 worth watching, 2 need attention.';

function PhoneReport() {
  return (
    <div className="lb-phone" role="img" aria-label={REPORT} {...rise(1)}>
      <div className="lb-phone-in" aria-hidden="true">
        <div className="lb-phone-body"><b>Sample report</b><small>12 Dec 2026</small><BodyVideo /></div>
        <div className="lb-phone-score">
          <svg viewBox="0 0 100 100">
            {Array.from({ length: 48 }, (_, k) => <path key={k} d="M50 2v7" transform={`rotate(${k * 7.5} 50 50)`} className={k < 42 ? 'is-ok' : k < 46 ? 'is-watch' : 'is-low'} />)}
          </svg>
          <span><strong>42</strong>of 48 in range</span>
        </div>
      </div>
    </div>
  );
}

function Report() {
  return (
    <div className="lb-laptop" {...rise(1)}>
      <div className="lb-screen" role="img" aria-label={REPORT}>
        <div className="lb-rep" aria-hidden="true">
          <div className="lb-rep-top">
            <div><p className="lb-mono">Your report</p><h3>Your whole body,<br />in one view</h3></div>
            <p>One blood draw, sorted by the part of you it describes. See what is fine and what needs a closer look.</p>
          </div>
          <div className="lb-rep-cols">
            <div className="lb-rep-body">
              <p className="lb-mono"><span>Sample report</span><span>Baseline</span></p>
              <BodyVideo />
              <div className="lb-rep-note"><b>Your vitamin D is low.<i className="is-low" /></b>Ask your doctor about a supplement, then test again in 12 weeks.</div>
            </div>
            <div className="lb-rep-card">
              <b>Markers in range</b>
              <div className="lb-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="47" pathLength="48" className="is-ok" strokeDasharray="41.4 48" />
                  <circle cx="50" cy="50" r="47" pathLength="48" className="is-watch" strokeDasharray="3.4 48" strokeDashoffset="-42" />
                  <circle cx="50" cy="50" r="47" pathLength="48" className="is-low" strokeDasharray="1.4 48" strokeDashoffset="-46" />
                </svg>
                <span><strong>42</strong>of 48</span>
              </div>
              <p className="lb-mono">By area</p>
              <ul className="lb-areas">{AREAS.map(([n, a, b, s]) => <li key={n}>{n}<em className={`is-${s}`}>{a} of {b}</em></li>)}</ul>
            </div>
            <div className="lb-rep-card">
              <b>Markers tested</b>
              <dl className="lb-counts">
                <div><dt>Total</dt><dd>48</dd></div><div><dt><i className="is-ok" />In range</dt><dd>42</dd></div>
                <div><dt><i className="is-watch" />Worth watching</dt><dd>4</dd></div><div><dt><i className="is-low" />Needs attention</dt><dd>2</dd></div>
              </dl>
              <div className="lb-dots">{Array.from({ length: 48 }, (_, k) => <i key={k} className={k < 42 ? 'is-ok' : k < 46 ? 'is-watch' : 'is-low'} />)}</div>
              <p className="lb-mono">Take a closer look</p>
              <ul className="lb-closer">{CLOSER.map(([n, t, v, u, s]) => <li key={n}><span>{n}<small>{t}</small></span><em><i className={`is-${s}`} /><strong>{v}</strong>{u}</em></li>)}</ul>
            </div>
          </div>
        </div>
      </div>
      <img src={`${A}laptop.webp`} alt="" width="1600" height="974" />
    </div>
  );
}

/* "From number to next step". The row stays pinned while the page scrolls: the texts glide up on the left and
   the next picture sweeps up over the last one as each text reaches the middle; the blue line grows as the
   section arrives. The texts follow an eased copy of the scroll position, so mouse-wheel steps do not show.
   On phones nothing is pinned and each text has its picture under it. */
const GLIDE_MS = 150; // higher = softer, slower to settle
function Features() {
  const box = useRef(null);
  const row = useRef(null);
  const text = useRef(null);
  const [on, setOn] = useState(0);
  useEffect(() => {
    const items = [...text.current.querySelectorAll('article')];
    const still = calm();
    const phone = window.matchMedia(PHONE);
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const soft = (v) => { const t = clamp(v, 0, 1); return t * t * (3 - 2 * t); };
    let at = null; // how far the texts have moved up, in px (eased)
    let last = 0;
    let raf = 0;
    const paint = (now) => {
      raf = 0;
      if (phone.matches) { text.current.style.transform = ''; at = null; return; }
      const vh = window.innerHeight;
      const top = box.current.getBoundingClientRect().top;
      const goal = clamp(parseFloat(getComputedStyle(row.current).top) - top, 0, box.current.offsetHeight - row.current.offsetHeight);
      const dt = last ? Math.min(50, now - last) : 16;
      if (still || at === null || Math.abs(goal - at) > vh) at = goal; // a jump to another section does not glide
      else at += (goal - at) * (1 - Math.exp(-dt / GLIDE_MS));
      if (Math.abs(goal - at) < 0.2) at = goal;
      text.current.style.transform = `translate3d(0, ${(-at).toFixed(2)}px, 0)`;
      box.current.style.setProperty('--grow', still ? 1 : soft((vh * 0.85 - top) / (vh * 0.75)).toFixed(3));
      let best = 0;
      let near = Infinity;
      items.forEach((a, k) => {
        const r = a.getBoundingClientRect();
        const off = Math.abs(r.top + r.height / 2 - vh / 2) / vh; // 0 = middle of the screen
        if (off < near) { near = off; best = k; }
        a.style.setProperty('--show', still ? 1 : soft((0.52 - off) / 0.3).toFixed(3));
      });
      setOn(best);
      last = now;
      if (at !== goal) raf = requestAnimationFrame(paint); // keep going until the text has settled
      else last = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(paint); };
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => { window.removeEventListener('scroll', wake); window.removeEventListener('resize', wake); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="lb-story" ref={box}>
      <div className="lb-story-row" ref={row}>
        <div className="lb-story-text" ref={text}>
          {FEATURES.map((f) => (
            <article key={f.img}>
              <div {...rise(0)}><h3>{f.title[0]} <br />{f.title[1]}</h3><p>{f.text}</p></div>
              <img src={`${A}${f.img}.webp`} alt={f.alt} width="1494" height="1601" loading="lazy" {...rise(1)} />
            </article>
          ))}
        </div>
        <i className="lb-story-line" aria-hidden="true" />
        <div className="lb-story-pin">
          {FEATURES.map((f, k) => <img key={f.img} className={k <= on ? 'is-on' : ''} src={`${A}${f.img}.webp`} alt={f.alt} aria-hidden={k !== on} width="1494" height="1601" loading="lazy" />)}
        </div>
      </div>
    </div>
  );
}

/* three cards side by side; on phones a row to swipe, with dots under it */
function Tests({ onBook }) {
  const phone = usePhone();
  const row = useRef(null);
  const [at, setAt] = useState(0);
  const last = TESTS.length - 1;
  const room = () => row.current.scrollWidth - row.current.clientWidth;
  const onScroll = () => { if (room() > 0) setAt(Math.round((row.current.scrollLeft / room()) * last)); };
  const go = (k) => row.current.scrollTo({ left: (room() * k) / last, behavior: calm() ? 'instant' : 'smooth' });
  return (
    <>
      <div className="lb-cards" ref={row} onScroll={onScroll}>
        {TESTS.map((t, k) => (
          <article key={t.name} {...rise(phone ? 0 : k)}>
            <img src={`${A}${t.img}.webp`} alt="" loading="lazy" />
            <p className="lb-card-top"><span>{t.count}</span><b>{t.price}</b></p>
            <div>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
              <div className="lb-card-act"><button type="button" className={t.main ? 'is-main' : ''} onClick={() => onBook(t.name)}>Book {t.name}</button></div>
            </div>
          </article>
        ))}
      </div>
      <div className="lb-slides">
        {TESTS.map((t, k) => <button type="button" key={t.name} aria-label={`Show ${t.name}`} aria-current={at === k} onClick={() => go(k)} />)}
      </div>
    </>
  );
}

function Genes() {
  const [on, setOn] = useState(0);
  return (
    <div className="lb-genes" {...rise(1)}>
      <div>
        <ul className="lb-gene-tabs">
          {GENES.map((g, k) => (
            <li key={g.name}>
              <button type="button" aria-pressed={on === k} onClick={() => setOn(k)} onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)}>
                <span>{g.name}</span><em>{g.genes.length}</em>
              </button>
            </li>
          ))}
        </ul>
        <p className="lb-gene-small">A gene result is a tendency, not a diagnosis.</p>
      </div>
      <div>
        <p className="lb-gene-wall">
          {GENES.map((g, k) => g.genes.map((n) => <span key={n} className={on === k ? 'is-on' : ''}>{n} </span>))}
        </p>
        <p className="lb-gene-text" aria-live="polite">{GENES[on].text}</p>
      </div>
    </div>
  );
}

function Handlers() {
  const [on, setOn] = useState(0);
  return (
    <div className="lb-who" {...rise(1)}>
      {HANDLERS.map((h, k) => (
        <button type="button" key={h.label} className={on === k ? 'is-on' : ''} aria-expanded={on === k} onClick={() => setOn(k)} onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)}>
          <img className="lb-who-slim" src={`${A}${h.img}-slim.webp`} alt="" loading="lazy" />
          <img className="lb-who-wide" src={`${A}${h.img}.webp`} alt="" loading="lazy" />
          <span className="lb-who-text">
            <span className="lb-mono">{h.label}</span>
            <span className="lb-who-more"><strong>{h.name}</strong><small>{h.text}</small></span>
          </span>
        </button>
      ))}
    </div>
  );
}

function Help() {
  const [on, setOn] = useState(0);
  const phone = usePhone();
  const answer = (x) => <><strong className={x.tbc ? 'is-tbc' : ''}>{x.big}</strong><p>{x.text}</p></>;
  return (
    <div className="lb-faq" {...rise(1)}>
      <ul>
        {QUESTIONS.map((x, k) => (
          <li key={x.q} className={on === k ? 'is-on' : ''}>
            {/* on phones the answer opens under its question, and a second tap closes it */}
            <button type="button" aria-expanded={on === k} onClick={() => setOn(phone && on === k ? -1 : k)}>{x.q}</button>
            <div className="lb-faq-in"><div><div>{answer(x)}</div></div></div>
          </li>
        ))}
      </ul>
      <div className="lb-faq-card" aria-live="polite"><div key={on}>{answer(QUESTIONS[Math.max(on, 0)])}</div></div>
    </div>
  );
}

/* There is no live appointment calendar yet, so "See times" opens the Let's Talk form with the
   test and pincode already written in: the team replies with the morning slots. */
function Booking({ test }) {
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  useEffect(() => setError(''), [test]); // a newly picked test clears an old message
  const submit = (e) => {
    e.preventDefault();
    if (!/^[1-9]\d{5}$/.test(pin)) { setError('Please enter a valid 6-digit pincode.'); return; }
    navigate('/contact', { state: { brief: `I would like to book a TAKE Labs ${test ? `${test} ` : ''}home test.\nPincode: ${pin}\nPlease share the morning times available.` } });
  };
  return (
    <section className="lb-morning" id="book">
      <img src={`${A}morning.webp`} alt="" loading="lazy" />
      <div className="lb-morning-in" {...textUp}>
        <h2 className="lb-h2"><Lines lines={['Find a morning', 'that works']} /></h2>
        <form onSubmit={submit} noValidate>
          <input value={pin} onChange={(e) => { setPin(e.target.value.replace(/\D/g, '').slice(0, 6)); setError(''); }} inputMode="numeric" autoComplete="postal-code" placeholder="6-digit pincode" aria-label="6-digit pincode" aria-invalid={!!error} aria-describedby="lb-pin-note" />
          <button type="submit">See times</button>
        </form>
        <p id="lb-pin-note" role={error ? 'alert' : undefined} className={error ? 'is-error' : ''}>{error || `${test ? `Booking ${test}. ` : ''}${PRICE_NOTE}`}</p>
      </div>
    </section>
  );
}

export default function TakeLabs() {
  const root = useRef(null);
  useRiseUp(root, { phones: true });
  const phone = usePhone();
  const [test, setTest] = useState('');
  // the top section's text rises only when the page has settled and its fonts are in, so it is always seen
  const [play, setPlay] = useState(false);
  useEffect(() => {
    let raf = 0;
    let off = false;
    const start = () => { if (!off) raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => setPlay(true)); }); };
    const wait = setTimeout(start, 1500); // never wait longer than this for a slow font
    document.fonts.ready.then(() => { clearTimeout(wait); start(); });
    return () => { off = true; clearTimeout(wait); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    markLeftHome(); // going back to the home page opens on the video hero, as with the other pages
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    const title = document.title;
    document.title = 'TAKE Labs | Take Limited';
    return () => { document.title = title; };
  }, []);

  const book = (name = '') => { setTest(name); jump('book'); };

  /* "How it works": the photo of a step follows the mouse along its row, without leaving the list */
  const followMouse = (e) => {
    const list = e.currentTarget;
    const box = list.getBoundingClientRect();
    const half = list.querySelector('img').offsetWidth / 2;
    list.style.setProperty('--x', `${Math.min(Math.max(e.clientX - box.left, half), box.width - half)}px`);
  };

  return (
    <div className="lb fx-ready" ref={root}>
      <section className={`lb-hero ${play ? 'is-play' : ''}`} style={{ backgroundImage: `url(${A}hero.webp)` }}>
        <header className="lb-top">
          <Link to="/" aria-label="TAKE home"><Logo /></Link>
          <BookButton onClick={() => book()} />
        </header>
        <h1><small className="lb-line"><span>Introducing</span></small><span className="lb-name"><Lines lines={['TAKE', 'Labs']} /></span></h1>
        <div className="lb-hero-foot">
          <dl>
            <div><dt>home visit</dt><dd>10 min</dd></div>
            <div><dt>to results</dt><dd>48 h</dd></div>
            <div><dt>health areas</dt><dd>7</dd></div>
          </dl>
          <p>48 markers from one draw. Every result explained, with what to do next.</p>
          <BookButton big onClick={() => book()} />
        </div>
      </section>

      <main>
        <Loop items={TICKER} className="lb-ticker" />

        <Statement />

        <section className="lb-markers" id="report">
          <Head kicker="What we test" plain lines={['74 markers.', 'One clear picture.']} phoneLines={['74 markers.', 'One clear', 'picture.']} />
          <div className="lb-stage">
            <div className="lb-pills" aria-hidden="true">{(phone ? PILLS_PHONE : PILLS).map((r, k) => <Loop key={k} items={r} className={k === 1 ? 'is-back' : ''} />)}</div>
            {phone ? <PhoneReport /> : <Report />}
          </div>
        </section>

        <section className="lb-sample" style={{ backgroundImage: `url(${A}sample.webp)` }}>
          <h2 className="lb-h2" {...textUp}><Lines lines={['One sample.', 'Ten minutes.']} /></h2>
        </section>

        <section className="lb-features">
          <Head kicker="Your report" lines={['From number', 'to next step']}><p className="lb-sub">Four things a lab PDF leaves for you to work out.</p></Head>
          <Features />
        </section>

        <section className="lb-compare">
          <Head kicker="What is different" lines={['More than a PDF']} phoneLines={['More than', 'a PDF']} />
          <table {...rise(1)}>
            <thead><tr><td><span>You get</span></td><th scope="col">TAKE</th><th scope="col">Lab PDF</th></tr></thead>
            <tbody>
              {COMPARE.map(([n, ...cells]) => (
                <tr key={n}><th scope="row">{n}</th>{cells.map((c, k) => <td key={k}>{c === true ? <Tick /> : c === false ? <Dash /> : c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="lb-tests" id="tests">
          <Head kicker="Prices" lines={['Pick your test']}><p className="lb-sub">Start with Baseline. Choose Longevity to go deeper. Add DNA once, because it never changes.</p></Head>
          <Tests onBook={book} />
        </section>

        <section className="lb-dna" id="dna">
          <div className="lb-split">
            <Head kicker="TAKE DNA" lines={['Blood changes.', 'DNA does not.']} phoneLines={['Blood', 'changes.', 'DNA does not.']} />
            <p {...rise(1)}>27 genes show what you may be prone to. A genetic counsellor explains them one to one.</p>
          </div>
          <Genes />
        </section>

        <section className="lb-steps">
          <Head kicker="How it works" lines={['Book today.', 'Read it this', 'week.']} />
          <ol onPointerMove={followMouse}>{STEPS.map(([n, t, img], k) => <li key={n} {...rise(0)}><span className="lb-mono">0{k + 1}</span><h3>{n}</h3><p>{t}</p><img src={`${A}${img}.webp`} alt="" width="720" height="900" loading="lazy" /></li>)}</ol>
        </section>

        <section className="lb-handle">
          <Head kicker="Your sample" lines={['Know who', 'handles it']} />
          <Handlers />
        </section>

        <section className="lb-help" id="help">
          <Head kicker="Help" lines={['Before', 'you book']} />
          <Help />
        </section>

        <Booking test={test} />
      </main>

      <footer className="lb-foot">
        <div className="lb-foot-main" {...rise(0)}>
          <div><Link to="/" aria-label="TAKE home"><Logo /></Link><p>Home blood tests you can read.</p></div>
          {FOOTER.map(([h, items]) => (
            <nav key={h} aria-label={h}>
              <h4>{h}</h4>
              {items.map(([n, to]) => {
                if (to.startsWith('#')) return <a key={n} href={to} onClick={(e) => { e.preventDefault(); jump(to.slice(1)); }}>{n}</a>;
                if (to.startsWith('http')) return <a key={n} href={to} target="_blank" rel="noopener noreferrer">{n}</a>;
                return <Link key={n} to={to}>{n}</Link>;
              })}
            </nav>
          ))}
        </div>
        <p className="lb-foot-legal">TAKE Labs results are not a diagnosis. Talk to a doctor before you change medicine or treatment. In an emergency, call your local emergency number.</p>
      </footer>
      <BackToTop />
    </div>
  );
}
