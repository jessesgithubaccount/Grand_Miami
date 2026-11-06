import { DUO } from '../data.js';

export default function Duo() {
  return (
    <section className="duo" id="known">
      <div className="wrap duo-grid">
        {DUO.map((d, i) => (
          <article className="duo-panel" key={d.title} data-reveal style={{ '--d': `${i * 120}ms` }}>
            <div className="duo-body">
              <p className="eyebrow">{d.eyebrow}</p>
              <h2>{d.title}</h2>
              <p className="duo-text duo-justify">{d.text}</p>
              <a href="#visit" className="btn btn-dark-ghost btn-animate">{d.cta}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
