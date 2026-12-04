import { useEffect, useRef, useState } from 'react';
import './take.css';

/* Floating "back to top" button (bottom right, every page). The blue ring fills as the page is read;
   it appears once the visitor has scrolled a little, and takes them smoothly back to the top. */
const R = 22;
const LEN = 2 * Math.PI * R;

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const ring = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (ring.current) ring.current.style.strokeDashoffset = String(LEN * (1 - p));
      setShow(y > 300);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
  };

  return (
    <button type="button" className={`tk-totop ${show ? 'is-on' : ''}`} onClick={toTop} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <svg className="tk-totop-ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r={R} className="tk-totop-track" />
        <circle cx="26" cy="26" r={R} className="tk-totop-bar" ref={ring} strokeDasharray={LEN} strokeDashoffset={LEN} />
      </svg>
      <svg className="tk-totop-arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
