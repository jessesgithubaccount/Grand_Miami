import { PHONE, PHONE_DISPLAY } from '../data.js';

export default function Visit({ onBook, message }) {
  return (
    <section className="visit visit-solo" id="visit">
      <div className="visit-info" data-reveal>
        <p className="eyebrow">Visit Us</p>
        <h2>For your next appointment</h2>
        <div className="visit-detail">
          <div className="label">Location</div>
          <div className="val">Ongata Rongai, Kenya<br /><span className="val-note">Opposite the police station</span></div>
        </div>
        <div className="visit-detail">
          <div className="label">Phone</div>
          <div className="val"><a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a></div>
        </div>
        <div className="visit-detail">
          <div className="label">Hours</div>
          <div className="val">Mon–Sat, 9am–7pm</div>
        </div>
        <a href={`tel:${PHONE}`} className="btn btn-solid btn-animate btn-rose" onClick={onBook}>Book an Appointment</a>
        <p className="book-msg" role="status" aria-live="polite">
          {message && <>Call <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a> to book your appointment{message.copied ? '. Number copied!' : '.'}</>}
        </p>
      </div>
    </section>
  );
}
