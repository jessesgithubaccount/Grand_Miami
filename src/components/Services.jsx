import { SERVICES } from '../data.js';

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Our Services</p>
          <h2>Professional nail and beauty services.</h2>
          <p className="services-intro">Every service at Grand Miami starts the same way: a proper consultation, clean tools and enough time to do the work right. Here's what we're known for.</p>
        </div>
      </div>
      <div className="svc-list">
        {SERVICES.map((s, i) => (
          <article key={s.title} className={`svc-tile${s.wide ? ' t-wide' : ''}`} data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
            <img src={s.img} alt={s.alt} style={{ objectPosition: s.pos }} loading="lazy" />
            <div className="svc-cap">
              <span className="svc-num">{s.num}</span>
              <h3>{s.title}</h3>
              <div className="svc-more">
                <p>{s.text}</p>
                <div className="tag-row">{s.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
