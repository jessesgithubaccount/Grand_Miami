import { PHONE } from '../data.js';

export default function Hero({ onBook }) {
  return (
    <section className="hero" id="home">
      <div className="hero-media"></div>
      <div className="hero-inner wrap">
        <h1>Grand Miami<br />Nail &amp; Beauty Spot</h1>
        <p>Manicures, pedicures and nail artistry, finished with the kind of care that makes an appointment feel like a pause in your day.</p>
        <div className="hero-ctas">
          <a href={`tel:${PHONE}`} className="btn btn-solid btn-animate btn-rose" onClick={onBook}>Book an Appointment</a>
          <a href="#services" className="btn btn-ghost btn-animate">View Services</a>
        </div>
      </div>
    </section>
  );
}
