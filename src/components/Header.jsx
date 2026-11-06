import { NAV_LINKS } from '../data.js';

export default function Header({ open, setOpen, onBook }) {
  return (
    <header id="siteHeader">
      <div className="wrap nav-row">
        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {NAV_LINKS.map(l => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
        </ul>
        <div className="nav-cta">
          <a href="#visit" className="btn btn-ghost btn-animate">Book Now</a>
        </div>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
