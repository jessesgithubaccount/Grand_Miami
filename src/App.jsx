import { useCallback, useEffect, useRef, useState } from 'react';
import { PHONE_DISPLAY } from './data.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Duo from './components/Duo.jsx';
import About from './components/About.jsx';
import Gallery from './components/Gallery.jsx';
import Testimonial from './components/Testimonial.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import ToTop from './components/ToTop.jsx';
import CallToast from './components/CallToast.jsx';
import useScrollReveal from './useScrollReveal.js';

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [message, setMessage] = useState(null); // { copied: boolean } | null
  const timer = useRef();
  useScrollReveal();

  const show = useCallback(copied => {
    setMessage({ copied });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 7000);
  }, []);

  // Book an Appointment: phones open the dialer; computers (no dialer) show the number to copy.
  const onBook = useCallback(e => {
    if (window.matchMedia('(pointer: coarse)').matches) { show(false); return; }
    e.preventDefault();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PHONE_DISPLAY).then(() => show(true), () => show(false));
    } else show(false);
  }, [show]);

  // Dismiss the messages on any click elsewhere
  useEffect(() => {
    const onDoc = e => {
      if (e.target.closest('a.btn[href^="tel:"]')) return;
      clearTimeout(timer.current);
      setMessage(null);
    };
    document.addEventListener('click', onDoc);
    return () => { document.removeEventListener('click', onDoc); clearTimeout(timer.current); };
  }, []);

  return (
    <>
      <Header open={navOpen} setOpen={setNavOpen} />
      <Hero onBook={onBook} />
      <Services />
      <Duo />
      <About />
      <Gallery />
      <Testimonial />
      <Visit onBook={onBook} message={message} />
      <Footer />
      <ToTop />
      <CallToast message={message} />
    </>
  );
}
