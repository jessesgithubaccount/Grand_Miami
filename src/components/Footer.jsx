export default function Footer() {
  return (
    <footer>
      <div className="wrap" data-reveal="fade">
        <div className="foot-grid">
          <div>
            <div className="foot-logo">Grand Miami</div>
            <p>Ongata Rongai's nail &amp; beauty spot: manicures, pedicures, nail artistry, lashes and waxing.</p>
          </div>
          <div className="foot-col">
            <h4>Services</h4>
            {['Nails & Manicures', 'Pedicures', 'Nail Art & Extensions', 'Lash & Brow', 'Waxing'].map(t => (
              <a href="#services" key={t}>{t}</a>
            ))}
          </div>
          <div className="foot-col">
            <h4>Salon</h4>
            <a href="#about">About</a>
            <a href="#gallery">Gallery</a>
            <a href="#visit">Visit &amp; Hours</a>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href="tel:+254">[Add phone number]</a>
            <a href="mailto:hello@grandmiami.co.ke">[Add email address]</a>
            <p>Ongata Rongai, Kenya</p>
          </div>
          <div className="foot-col">
            <h4>Social Media</h4>
            <a href="#">Instagram</a>
            <a href="#">TikTok</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
          <div className="foot-col">
            <h4>Legal Documents</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 Grand Miami Nail &amp; Beauty Spot.</p>
        </div>
      </div>
    </footer>
  );
}
