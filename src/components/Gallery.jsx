import { GALLERY } from '../data.js';

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Gallery</p>
          <h2>A look inside Grand Miami.</h2>
          <p>A few favourites from the chair.</p>
        </div>
        <div className="gallery-grid">
          {GALLERY.map(g => (
            <div className={g.cls} key={g.cls}>
              <img src={g.img} alt={g.alt} style={{ objectPosition: g.pos }} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
