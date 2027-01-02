import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { TAKE_LOGO_PATH, TAKE_LOGO_VIEWBOX } from './takeLogoPath';
import { TakeEcosystem } from './TakeHome2';

const img = (n) => `/assets/take/${n}`;

const steps = [
  ['Instant', 'What once took months, now happens in moments.'],
  ['Predictive', 'Seeing what is coming, long before symptoms do.'],
  ['Accessible', 'No longer limited by geography, cost or complexity.'],
  ['Intelligent', 'Where your data tells your story, and changes the ending.'],
];
const STEP_DEG = 30; // gap between numbers on the arc (measured from the design)
const INTRO_MS = 1500; // how long the picture in the pill takes to grow into the full first page
const TICKS = Array.from({ length: 60 }, (_, i) => i * 6);

export function TakeWhatIf() {
  const [idx, setIdx] = useState(0);

  const pillBox = useRef(null);
  const layer = useRef(null);
  const [intro, setIntro] = useState(false);
  const sec = useRef(null);
  const opening = useRef(false); // the video-open animation has started (plays once)


  /* Opening: the small picture in the pill grows into the full-screen "Engineering The Future" page,
     then the page rests there. */
  /* Once the visitor has gone past "What If", the white numbers page is removed, so scrolling back up
     stops at "Engineering The Future" instead of returning to the dial. */
  const hideWhatIf = useCallback(() => {
    const el = sec.current;
    if (!el || el.style.display === 'none') return;
    const h = el.offsetHeight;
    const past = el.getBoundingClientRect().bottom <= 1; // already scrolled below it
    el.style.display = 'none';
    if (past) window.scrollTo({ top: Math.max(0, window.scrollY - h), behavior: 'instant' });
  }, []);

  useEffect(() => {
    const skip = () => { opening.current = true; hideWhatIf(); };
    window.addEventListener('tk:skip-whatif', skip);
    return () => window.removeEventListener('tk:skip-whatif', skip);
  }, [hideWhatIf]);

  const playIntro = useCallback(() => {
    const hero = document.querySelector('.tk-home-top');
    if (!hero || opening.current) return;
    opening.current = true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { hero.scrollIntoView(); return; }
    setIntro(true);
  }, []);


  useEffect(() => {
    if (!intro) return undefined;
    const el = layer.current;
    const box = pillBox.current;
    const hero = document.querySelector('.tk-home-top');
    if (!el || !box || !hero) { setIntro(false); hero?.scrollIntoView(); return undefined; }
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    const r = box.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const s = r.width / vw; // whole page shrunk to the pill's width ...
    const cut = Math.max(0, (vh - r.height / s) / 2); // ... and trimmed to the pill's height
    const rad = r.height / 2 / s;
    // ease-in-out (close to cubic-bezier(.76,0,.18,1))
    const ease = (p) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);
    const lerp = (a, b, k) => a + (b - a) * k;
    const photo = el.querySelector('.h2-eco-pill');
    const paint = (k) => {
      const sc = lerp(s, 1, k);
      const c = lerp(cut, 0, k);
      el.style.transform = `translate(${lerp(r.left, 0, k)}px, ${lerp(r.top - cut * s, 0, k)}px) scale(${sc})`;
      el.style.clipPath = `inset(${c}px 0px ${c}px 0px round ${lerp(rad, 0, k)}px)`;
      // the pill's own picture fills the opening first, then fades into the page behind it
      photo.style.top = `${c}px`;
      photo.style.height = `${vh - 2 * c}px`;
      photo.style.opacity = Math.max(0, 1 - k / 0.7);
    };
    paint(0);
    let raf = 0;
    let start = 0;
    let done = false;
    const step = (now) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / INTRO_MS);
      paint(ease(p));
      if (p < 1) raf = requestAnimationFrame(step); else finish();
    };
    const finish = () => {
      if (done) return;
      done = true;
      // hand over to the real page: its photos are already in place, its text rises in
      hero.querySelectorAll('.h2-eco-art [data-reveal]').forEach((x) => { x.style.transition = 'none'; x.classList.add('is-in'); });
      html.style.overflow = '';
      hideWhatIf(); // the white numbers page is done: the page now starts on "Engineering The Future"
      window.scrollTo({ top: hero.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
      setIntro(false);
    };
    raf = requestAnimationFrame(step);
    const safety = setTimeout(finish, INTRO_MS + 600); // never leave the page locked
    return () => { cancelAnimationFrame(raf); clearTimeout(safety); html.style.overflow = ''; };
  }, [intro, hideWhatIf]);
  const ring = useRef(null);
  const last = steps.length - 1;

  /* Scroll-driven dial: the section stays pinned while the page scrolls through it.
     The arc turns with the scroll, and the step at the top becomes the active one. */
  useEffect(() => {
    const el = sec.current;
    if (!el) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (el.style.display === 'none') return;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      /* Moved past step 04 without the wheel handler catching it: a trackpad swipe whose
         events the browser will not let us cancel, a touch swipe, keys or the scrollbar.
         Park on step 04 and play the same video-open animation. */
      if (!opening.current && span > 0 && r.top < -span - 2) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + span, behavior: 'instant' });
        playIntro();
        return;
      }
      if (r.bottom <= 1) { hideWhatIf(); return; }
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      const pos = p * last; // 0 .. 3, continuous
      ring.current?.style.setProperty('--rot', `${-pos * STEP_DEG}deg`);
      setIdx(Math.round(pos));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [last, hideWhatIf, playIntro]);

  // clicking a number (or the arrow keys) scrolls the page to that step
  const go = useCallback((i) => {
    const el = sec.current;
    if (!el) return;
    const k = Math.min(last, Math.max(0, i));
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (span * k) / last;
    window.scrollTo({ top: top + 1, behavior: 'smooth' });
  }, [last]);
  const rot = -idx * STEP_DEG;

  /* One swipe (or one wheel notch) = exactly one step while the dial is pinned.
     A Mac trackpad keeps firing wheel events for 1-2 s after the fingers lift (momentum), so
     steps are counted per GESTURE, not per time window: a new gesture starts only after a short
     pause in the events, or when the swipe clearly speeds up again (a fresh swipe during the
     glide). Everything else in the same gesture is swallowed. The page only scrolls normally
     before step 01 (upwards) and after step 04 (downwards). */
  useEffect(() => {
    const el = sec.current;
    if (!el) return undefined;
    const GAP_MS = 180; // silence that ends a gesture (momentum events come every ~16 ms)
    let lastEvt = 0; // time of the previous wheel event
    let prevMag = 0; // size of the previous wheel event
    let lastStep = 0; // time of the last step / video open
    let stepAt = -1; // step we last moved to (the scroll may still be animating towards it)
    let native = false; // this gesture was handed to the browser (scrolling out of the section)
    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 1) return; // pinch-zoom / sideways nudges
      const now = Date.now();
      const mag = Math.abs(e.deltaY);
      const fresh = now - lastEvt > GAP_MS
        || (now - lastStep > 450 && mag > prevMag * 1.8 && mag > 14); // new swipe during the glide
      lastEvt = now;
      prevMag = mag;
      if (fresh) native = false;
      if (native) return; // keep the browser's own scroll for the rest of this gesture

      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      if (span <= 0 || r.top > 2 || r.top < -span - 2) return; // not pinned: normal scrolling

      if (!fresh) { e.preventDefault(); return; } // momentum / rest of the same swipe

      const p = Math.min(1, Math.max(0, -r.top / span));
      const cur = now - lastStep < 1200 && stepAt >= 0 ? stepAt : Math.round(p * last);
      const dir = e.deltaY > 0 ? 1 : -1;
      const target = cur + dir;
      if (target > last) { // step 04 + a new swipe down: the girl video opens out of the pill
        e.preventDefault();
        lastStep = now;
        playIntro();
        return;
      }
      if (target < 0) { native = true; return; } // above step 01: let the page move on
      e.preventDefault();
      lastStep = now;
      stepAt = target;
      go(target);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [go, last, playIntro]);

  /* Phones and tablets: one finger swipe = exactly one step while the dial is pinned.
     Without this the page scrolls natively and a flick (plus the phone's glide) runs
     through several steps at once. While pinned, the page's own scroll is held still and
     the swipe direction picks the next step; a swipe up on step 04 opens the video. */
  useEffect(() => {
    const el = sec.current;
    if (!el) return undefined;
    let startY = 0;
    let startX = 0;
    let active = false; // this touch started while the dial was pinned
    let lastStep = 0;
    let stepAt = -1;
    const pinned = () => {
      if (el.style.display === 'none') return false;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      return span > 0 && r.top <= 2 && r.top >= -span - 2;
    };
    const onStart = (e) => {
      if (e.touches.length !== 1) { active = false; return; } // pinch-zoom
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      active = pinned();
    };
    const onMove = (e) => {
      if (active && e.cancelable) e.preventDefault(); // hold the page still while the dial is pinned
    };
    const onEnd = (e) => {
      if (!active) return;
      active = false;
      const t = e.changedTouches[0];
      const dy = startY - t.clientY; // > 0: finger moved up = go forward
      if (Math.abs(dy) < 28 || Math.abs(dy) < Math.abs(t.clientX - startX)) return; // a tap or a sideways swipe
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const now = Date.now();
      const cur = now - lastStep < 1000 && stepAt >= 0 ? stepAt : Math.round(Math.min(1, Math.max(0, -r.top / span)) * last);
      const target = cur + (dy > 0 ? 1 : -1);
      if (target > last) { lastStep = now; playIntro(); return; } // step 04 + swipe up: open the video
      if (target < 0) return; // already on step 01 at the top of the page
      lastStep = now;
      stepAt = target;
      go(target);
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd, { passive: true });
    window.addEventListener('touchcancel', onEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
      window.removeEventListener('touchcancel', onEnd);
    };
  }, [go, last, playIntro]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
  };

  return (
    <section className="tk-whatif tk-whatif-scroll" ref={sec} aria-label="What if health was">
      <div className="tk-whatif-pin">
      <Link to="/" className="tk-whatif-logo" aria-label="TAKE home">
        <svg viewBox={TAKE_LOGO_VIEWBOX} role="img" aria-label="TAKE"><path d={TAKE_LOGO_PATH} /></svg>
      </Link>
      <h2 className="tk-whatif-title" data-reveal="up">
        What If <span
          className="tk-whatif-pill"
          ref={pillBox}
          role="button"
          tabIndex={0}
          aria-label="Open the TAKE story"
          onClick={playIntro}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playIntro(); } }}
        ><img src={img('whatif-pill-phone.webp')} alt="" draggable="false" /></span><br />
        Health Was...
      </h2>

      <div className="tk-dial" tabIndex={0} onKeyDown={onKey}>
        <div className="tk-dial-ring" ref={ring} style={{ '--rot': '0deg' }}>
          <span className="tk-dial-arc" />
          {TICKS.map((a) => <i key={a} className="tk-dial-tick" style={{ '--a': `${a}deg` }} />)}
          {steps.map(([name], i) => {
            const a = i * STEP_DEG;
            const off = Math.abs(a + rot);
            return (
              <div key={name} className={`tk-dial-pt ${i === idx ? 'is-on' : ''} ${off > 75 ? 'is-far' : ''}`} style={{ '--a': `${a}deg` }}>
                <span className="tk-dial-dot" />
                <button type="button" className="tk-dial-num" onClick={() => go(i)} aria-label={`${String(i + 1).padStart(2, '0')} ${name}`} aria-current={i === idx}>
                  {String(i + 1).padStart(2, '0')}
                </button>
              </div>
            );
          })}
        </div>

        <span className="tk-dial-line" aria-hidden="true" />
        <div className="tk-dial-copy" aria-live="polite">
          <div key={idx} className="tk-dial-swap">
            <small>{String(idx + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</small>
            <h3>{steps[idx][0]}</h3>
            <p>{steps[idx][1]}</p>
          </div>
        </div>
      </div>
      <span className="tk-dial-hint">
        <svg className="tk-dial-mouse" viewBox="0 0 18 28" aria-hidden="true">
          <rect x="1" y="1" width="16" height="26" rx="8" />
          <circle className="tk-dial-wheel" cx="9" cy="8" r="1.3" />
        </svg>
        Click a number or Scroll Down
      </span>
      </div>

      {intro && createPortal(<div className="tk tk-intro"><TakeEcosystem overlay layerRef={layer} /></div>, document.body)}
    </section>
  );
}
