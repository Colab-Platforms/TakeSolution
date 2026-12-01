import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { jobs, teams } from './careersData';
import { rise, useRiseUp } from './riseUp';
import './take.css';
import './investor.css';
import './careers.css';

const ArrowUpRight = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Clock = () => <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
const Chevron = ({ up }) => <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" style={up ? { transform: 'rotate(180deg)' } : undefined}><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/* one open role: title, short summary and type; "Show More" opens the full description */
function Job({ job, open, onToggle, idx }) {
  return (
    <article className={`car-job ${open ? 'is-open' : ''}`} {...rise(idx)}>
      <header className="car-job-head">
        <h3>{job.title}</h3>
        <Link to={`/careers/apply?role=${job.id}`} className="car-apply">Apply Now <ArrowUpRight /></Link>
      </header>
      <p className="car-summary">{job.summary}</p>
      <span className="car-type"><Clock /><span>{job.type}</span></span>

      <div className="car-more" aria-hidden={!open}>
        <div className="car-more-in">
          <h4>Key Roles &amp; Responsibilities</h4>
          <ul>
            {job.roles.map(([t, d]) => <li key={t}>{t} – {d}</li>)}
          </ul>
          <h4>What We’re Looking For</h4>
          <ul>
            {job.lookingFor.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {job.bonus && <p className="car-bonus"><span>Bonus:</span> <b>{job.bonus}</b></p>}
        </div>
      </div>

      <button type="button" className="car-toggle" aria-expanded={open} onClick={onToggle}>
        {open ? 'Show Less' : 'Show More'} <Chevron up={open} />
      </button>
    </article>
  );
}

export default function TakeCareers() {
  const root = useRef(null);
  useRiseUp(root);
  const [team, setTeam] = useState('All');
  const [open, setOpen] = useState(() => new Set([jobs[0]?.id])); // the first role starts open, as in the design
  const shown = jobs.filter((j) => team === 'All' || j.team === team);
  const toggle = (id) => setOpen((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  return (
    <main className="tk tk-inv tk-careers" ref={root}>
      <section className="inv-hero">
        <div className="inv-hero-in">
          <span className="inv-listed car-hiring" {...rise(0)}><i />We’re hiring</span>
          <div className="inv-hero-row">
            <h1 {...rise(1)}>Join The<br />Good Side.</h1>
            <div className="inv-hero-side" {...rise(2)}>
              <p>We’re looking for passionate people to join us on our mission. We value flat hierarchies, clear communication, and full ownership and responsibility.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="inv-body car-body">
        <section className="inv-block">
          <div className="inv-title"><h2 {...rise(0)}>Be Part Of Our Mission</h2></div>

          <div className="car-filters" role="group" aria-label="Filter roles by team" {...rise(1)}>
            {['All', ...teams].map((t) => (
              <button key={t} type="button" className={team === t ? 'is-on' : ''} aria-pressed={team === t} onClick={() => setTeam(t)}>
                {t === 'All' ? 'View All' : t}
              </button>
            ))}
          </div>

          <div className="car-jobs">
            {shown.length
              ? shown.map((j, k) => <Job key={j.id} job={j} idx={k} open={open.has(j.id)} onToggle={() => toggle(j.id)} />)
              : <p className="car-empty">No open roles in {team} right now. Check back soon.</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
