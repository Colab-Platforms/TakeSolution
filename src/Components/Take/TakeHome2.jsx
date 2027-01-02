import { useEffect, useRef, useState } from 'react';
import TakeHeader from './TakeHeader';
import './home2.css';

/* New home page sections (Figma "TAKE Limited - Home", from the Engineering section down) */
const v2 = (n) => `/assets/take/v2/${n}`;
const SHOP = 'https://shop.take.health/';

const ArrowUp = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Check = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M7.8 12.2l2.8 2.8 5.6-5.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* ---------------------------------------------------------------- Engineering The Future Of Human Health */
/* First page after the "What If" intro, so it carries the site header. overlay: the copy that grows out
   of the "What If" pill (see TakeFirst.jsx), with the pill's picture on top until it has faded. */
export function TakeEcosystem({ overlay = false, layerRef = null }) {
  return (
    <section className={`h2-eco ${overlay ? 'h2-eco-overlay' : 'tk-home-top'}`} ref={layerRef}>
      <TakeHeader embedded />
      {overlay && <img className="h2-eco-pill" src="/assets/take/whatif-pill-phone.webp" alt="" />}
      <div className="h2-eco-copy">
        <h1 data-reveal="up">Engineering The Future<br />Of Human Health.</h1>
        <p data-reveal="up" style={{ '--i': 1 }}>Bringing together artificial intelligence, nutritional science and preventive healthcare to build a connected health ecosystem.</p>
        <a className="h2-btn-line" href="https://www.take.health/" target="_blank" rel="noopener noreferrer" data-reveal="up" style={{ '--i': 2 }}>
          <span>Explore Our Ecosystem</span><i><ArrowUp /></i>
        </a>
      </div>
      <div className="h2-eco-art">
        <div className="h2-eco-stage">
          <img className="h2-eco-tank" src={v2('eco-tank.jpg')} alt="Man in a blue TAKE vest" data-reveal="up" style={{ '--i': 1 }} />
          <img className="h2-eco-cap" src={v2('eco-cap.jpg')} alt="Person in a TAKE cap" data-reveal="up" style={{ '--i': 2 }} />
          {/* the health report drawn behind the photos */}
          <div className="h2-eco-doc" aria-hidden="true">
            <div className="h2-eco-sec" style={{ '--y': 0 }}>
              <em>Profile</em>
              <span className="h2-eco-l" style={{ '--y': 1.65 }}>P</span>
              <span className="h2-eco-r" style={{ '--y': 0 }}>Name: VED</span>
              <span className="h2-eco-r h2-eco-r2" style={{ '--y': 0 }}>Plan: Take+</span>
              <span className="h2-eco-r" style={{ '--y': .95 }}>Report: Blood &amp; urine</span>
              <span className="h2-eco-r h2-eco-r2" style={{ '--y': .95 }}>Date: 12 Feb 2026</span>
              <span className="h2-eco-r" style={{ '--y': 1.95 }}>Score: 86 · Excellent</span>
              <span className="h2-eco-r" style={{ '--y': 2.95 }}>Weight: 68 kg</span>
              <i className="h2-eco-rule h2-eco-rule-r" style={{ '--y': .43 }} />
            </div>
            <div className="h2-eco-sec" style={{ '--y': 4.5 }}>
              <em>HealthVault</em>
              <span className="h2-eco-l" style={{ '--y': 1.1 }}>H</span>
              <span className="h2-eco-r" style={{ '--y': 0 }}>Jan 2026 · CBC</span>
              <span className="h2-eco-r" style={{ '--y': .74 }}>Kidney panel</span>
              <span className="h2-eco-r" style={{ '--y': 1.5 }}>Blood sugar</span>
            </div>
            <div className="h2-eco-sec" style={{ '--y': 7.8 }}>
              <em>Markers</em>
              <span className="h2-eco-l" style={{ '--y': 2.6 }}>M</span>
              {['Magnesium', 'B12', 'Kidney', 'Lipids', 'Thyroid', 'Sugar', 'Nutrients'].map((t, k) => (
                <span key={t} className="h2-eco-r" style={{ '--y': k * .68 }}>{t}</span>
              ))}
            </div>
            <i className="h2-eco-col" />
          </div>
          <div className="h2-eco-doc h2-eco-doc-plan" aria-hidden="true">
            <div className="h2-eco-sec" style={{ '--y': 0 }}>
              <em>Action Plan</em>
              <span className="h2-eco-l" style={{ '--y': 1.15 }}>A</span>
              <span className="h2-eco-r" style={{ '--y': 0 }}>Go for a walk</span>
              <span className="h2-eco-r" style={{ '--y': .66 }}>Fibre with meals</span>
              <span className="h2-eco-r" style={{ '--y': 1.5 }}>Upload next report</span>
            </div>
          </div>
          <img className="h2-eco-phone" src={v2('eco-phone.webp')} alt="Woman holding the TAKE app showing a health score of 86" data-reveal="up" style={{ '--i': 3 }} />
          <div className="h2-eco-find" aria-hidden="true">
            <em>Key Findings</em>
            <table>
              <thead><tr><th>Marker</th><th>Normal</th><th>You</th></tr></thead>
              <tbody>
                <tr><td>Urine glu</td><td>Negative</td><td>1+</td></tr>
                <tr><td>Urine pH</td><td>6.0-8.0</td><td>5.5</td></tr>
                <tr><td>RDW-CV %</td><td>11.5-14.5</td><td>16.2</td></tr>
                <tr><td>MCHC g/dL</td><td>31.5-34.5</td><td>30.1</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Your Health. One Intelligence. (4 glass cards) */
const DETAILS = [
  { n: '01', t: ['Health', 'Score'], d: 'One daily score built from your sleep, nutrition, activity and recovery.', art: <span className="h2-art-scorebox"><img src={v2('card-score.webp')} alt="" className="h2-art-score" /><b>86</b></span> },
  { n: '02', t: ['Biomarker', 'Analysis'], d: 'Upload a blood report and see what each marker means in plain words.', art: <img src={v2('card-cells.webp')} alt="" className="h2-art-cells" /> },
  { n: '03', t: ['AI', 'Coach'], d: 'Ask about your data and get guidance shaped around your day.', art: <img src={v2('card-coach.webp')} alt="" className="h2-art-coach" /> },
  { n: '04', t: ['Nutrition', 'Insights'], d: 'Snap your plate and see how every meal fits your markers and goals.', art: <span className="h2-art-fruit" aria-hidden="true"><i /></span> },
];


/* Row the user scrolls: mouse wheel / trackpad while the cursor is on it, click-and-drag, swipe on touch.
   A vertical wheel turns the row until it reaches an end, then the page scrolls on as normal. */
function useDragScroll() {
  const ref = useRef(null);
  const drag = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // sideways trackpad swipe: the browser handles it
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = el.scrollLeft >= max - 1 && e.deltaY > 0;
      if (atStart || atEnd) return; // let the page carry on
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);
  const end = () => { drag.current = null; ref.current?.classList.remove('is-drag'); };
  return {
    ref,
    onPointerDown: (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false }; },
    onPointerMove: (e) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) > 4) { d.moved = true; ref.current.classList.add('is-drag'); }
      if (d.moved) ref.current.scrollLeft = d.left - dx;
    },
    onPointerUp: end,
    onPointerLeave: end,
    onDragStart: (e) => e.preventDefault(),
  };
}

export function TakeDetails() {
  const [on, setOn] = useState(-1); // the hovered card opens (fill, text, moving art); card 01 stays open as the lead
  const rowProps = useDragScroll();
  return (
    <section className="h2-detail">
      <h2 data-reveal="up">Your Health.<br />One Intelligence.</h2>
      <div className="h2-detail-track" {...rowProps}
        onPointerLeave={(e) => { setOn(-1); rowProps.onPointerLeave(e); }}>
        {DETAILS.map((c, k) => {
          return (
            <article key={k} className={`h2-card h2-card-${k + 1}`} data-on={on === k || k === 0 ? '' : undefined}
              tabIndex={0} data-reveal="up" style={{ '--i': k }}
              onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)} onClick={() => setOn(k)}>
              <span className="h2-card-grid" aria-hidden="true" />
              <b className="h2-card-n">{c.n}</b>
              <div className="h2-card-art">{c.art}</div>
              <div className="h2-card-text">
                <h3>{c.t[0]}<br />{c.t[1]}</h3>
                <p>{c.d}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Know Your Body · Understand Your Data · Support Your Day */
const PILLARS = ['Know Your Body', 'Understand Your Data', 'Support Your Day'];
export function TakePillars() {
  const row = [...PILLARS, ...PILLARS, ...PILLARS, ...PILLARS];
  return (
    <div className="h2-strip" aria-label={PILLARS.join(', ')}>
      <div className="h2-strip-track" aria-hidden="true">
        {[...row, ...row].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- The Science of What You TAKE (product slides) */
const PRODUCTS = [
  {
    id: 'magnesium', eyebrow: 'Quad Magnesium Complex', name: 'Quad Magnesium Complex', bottle: '/assets/take/magnesium.webp',
    points: ['Clinically studied dose', 'Third-party tested', 'Sustained release'],
  },
  {
    id: 'berberine', eyebrow: 'Liposomal Berberine HCL', name: 'Liposomal Berberine', bottle: v2('berberine-bottle.webp'),
    points: ['Research-led formulations', 'Carefully selected ingredients', 'Quality-tested products'],
  },
];
const SLIDE_MS = 5000; // each product stays 5 s, then a slow, gentle cross-fade

export function TakeScience() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => setAt((a) => (a + 1) % PRODUCTS.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [at]);
  return (
    <section className={`h2-sci is-${PRODUCTS[at].id}`}>
      {PRODUCTS.map((p, k) => <div key={p.id} className={`h2-sci-bg h2-sci-bg-${p.id} ${k === at ? 'is-on' : ''}`} aria-hidden="true" />)}
      <div className="h2-sci-in">
        <div className="h2-sci-copy">
          <small key={`e${at}`} className="h2-sci-fade">{PRODUCTS[at].eyebrow}</small>
          <h2 data-reveal="up">The Science of<br />What You TAKE.</h2>
          <p data-reveal="up" style={{ '--i': 1 }}>Purposefully selected ingredients and thoughtfully developed formulations for your everyday health and long-term wellbeing.</p>
          <a className="h2-btn-glass" href={SHOP} target="_blank" rel="noopener noreferrer" data-reveal="up" style={{ '--i': 2 }}>
            <span>Explore Our Range</span><i><ArrowUp /></i>
          </a>
          <p className="h2-sci-rate" data-reveal="up" style={{ '--i': 3 }}><span aria-hidden="true">★★★★★</span> 4.8 · Loved by 20,000+ customers</p>
          <div className="h2-sci-dots" role="tablist" aria-label="Products">
            {PRODUCTS.map((p, k) => (
              <button key={p.id} type="button" role="tab" aria-selected={k === at} aria-label={p.name} className={k === at ? 'is-on' : ''} onClick={() => setAt(k)} />
            ))}
          </div>
        </div>

        <div className="h2-sci-stage">
          {PRODUCTS.map((p, k) => (
            <div key={p.id} className={`h2-sci-slide ${k === at ? 'is-on' : ''}`} aria-hidden={k !== at}>
              <img className={`h2-sci-bottle h2-sci-bottle-${p.id}`} src={p.bottle} alt={p.name} loading="lazy" />
              <ul className="h2-sci-points">
                {p.points.map((t) => <li key={t}><Check />{t}</li>)}
              </ul>
              <div className="h2-sci-card">
                <div className="h2-sci-card-top">
                  <small>Daily Protocol</small>
                  <span className="h2-sci-pure"><Check />99% Pure</span>
                </div>
                <h3>{p.name}</h3>
                <span className="h2-sci-active"><i />Active</span>
                <dl>
                  <div><dt>Dosage</dt><dd>1 capsule · twice daily with meals</dd></div>
                  <div><dt>Program</dt><dd>12-week metabolic cycle</dd></div>
                </dl>
                <div className="h2-sci-bar"><i /></div>
                <ol className="h2-sci-steps">
                  <li><span>Start</span>Week 1</li>
                  <li><span>Current</span>Week 4</li>
                  <li><span>Check-in</span>Week 12</li>
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Biomarkers And Labs (4 picture tiles) */
const LAB_TILES = [
  ['lab-sleep', 'Sleep over the last 7 nights: 7 hours 12 minutes on average', 0.8],
  ['lab-one', 'One app for your whole health picture: labs and food', 1.4],
  ['lab-protein', "28% of today's calories from protein", 0.8],
  ['lab-ldl', 'LDL cholesterol across 4 reports, now 112 mg/dL', 1.4],
];
const LAB_SPEED = 45; // px per second

/* A row that glides sideways on its own and loops forever. The row holds several copies of the same items;
   `count` is how many items one copy has. Swipe on touch, use the wheel, or drag with a mouse to move it yourself;
   it picks up again a moment later. It also waits while `paused.current` is true (e.g. the cursor is on a card). */
function useAutoScroll(count, speed, paused) {
  const row = useRef(null);
  const drag = useRef(null);
  const hold = useRef(0); // auto-scroll waits until this time (ms)

  useEffect(() => {
    const el = row.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let pos = el.scrollLeft, got = el.scrollLeft, last = 0, raf = 0, seen = true;
    const period = () => {
      const k = el.children;
      return k.length > count ? k[count].offsetLeft - k[0].offsetLeft : 0;
    };
    const tick = (t) => {
      const dt = last ? Math.min(t - last, 64) : 0;
      last = t;
      const p = period();
      if (p > 0) {
        if (Math.abs(el.scrollLeft - got) > 1) pos = el.scrollLeft; // the visitor moved it (the browser rounds, so compare with what it kept)
        if (seen && !drag.current && !paused?.current && t > hold.current) pos += (speed * dt) / 1000;
        if (pos >= p) pos -= p;
        if (pos < 0) pos += p;
        el.scrollLeft = pos;
        got = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(el);
    const wait = () => { hold.current = performance.now() + 1500; };
    el.addEventListener('touchstart', wait, { passive: true });
    el.addEventListener('touchmove', wait, { passive: true });
    el.addEventListener('wheel', wait, { passive: true });
    el.querySelectorAll('video').forEach((v) => { v.muted = true; v.play()?.catch(() => {}); });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      el.removeEventListener('touchstart', wait); el.removeEventListener('touchmove', wait); el.removeEventListener('wheel', wait);
    };
  }, [count, speed, paused]);

  const down = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: row.current.scrollLeft, moved: false };
    row.current.classList.add('is-drag');
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    if (Math.abs(e.clientX - d.x) > 3) d.moved = true;
    row.current.scrollLeft = d.left - (e.clientX - d.x);
  };
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    hold.current = performance.now() + 1200;
    row.current?.classList.remove('is-drag');
  };
  return { ref: row, onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerLeave: up, onDragStart: (e) => e.preventDefault() };
}

export function TakeLabTiles() {
  const rowProps = useAutoScroll(LAB_TILES.length, LAB_SPEED);
  const tiles = [...LAB_TILES, ...LAB_TILES, ...LAB_TILES]; // three copies so the loop never shows an end, even on very wide screens
  return (
    <section className="h2-labs">
      <h2 data-reveal="up">Biomarkers And Labs.</h2>
      <div className="h2-labs-row" {...rowProps}>
        {tiles.map(([src, alt, r], k) => (
          <figure key={k} style={{ '--r': r }} aria-hidden={k >= LAB_TILES.length || undefined}>
            {/* short looping clip; the poster is its finished frame, so the tile is never blank */}
            <video src={v2(`${src}.mp4`)} poster={v2(`${src}.jpg`)} autoPlay muted loop playsInline preload="metadata" draggable="false"
              aria-label={k >= LAB_TILES.length ? undefined : alt} />
          </figure>
        ))}
      </div>
    </section>
  );
}
