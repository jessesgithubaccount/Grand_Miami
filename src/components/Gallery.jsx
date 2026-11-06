import { GALLERY } from '../data.js';

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Gallery</p>
          <h2>A look inside Grand Miami.</h2>
          <p>A few favourites from the chair.</p>
        </div>
        <div className="gallery-grid">
          {GALLERY.map((g, i) => (
            <div className={g.cls} key={g.cls} data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
              <img src={g.img} alt={g.alt} style={{ objectPosition: g.pos }} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
