import { ABOUT } from '../data.js';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="section-head center" data-reveal>
          <p className="eyebrow">Welcome To Grand Miami</p>
          <h2>Experience the difference.</h2>
          <p className="about-intro">Your appointment should feel like time set aside for you, not something squeezed into a busy day.</p>
        </div>
        <div className="about-grid">
          {ABOUT.map((a, i) => (
            <div className="about-item" key={a.title} data-reveal style={{ '--d': `${i * 120}ms` }}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
