import manicures from './assets/service-manicures.webp';
import pedicures from './assets/service-pedicures.webp';
import nailArt from './assets/service-nail-art.webp';
import lashBrow from './assets/service-lash-brow.webp';
import waxing from './assets/service-waxing.webp';
import g1 from './assets/gallery-1.webp';
import g2 from './assets/gallery-2.webp';
import g3 from './assets/gallery-3.webp';
import g4 from './assets/gallery-4.webp';
import g5 from './assets/gallery-5.webp';

export const PHONE = '+254743574313';
export const PHONE_DISPLAY = '+254 743 574313';

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
];

export const SERVICES = [
  {
    num: 'Signature', title: 'Nails & Manicures', wide: true, img: manicures,
    alt: 'Manicure in progress', pos: '50% 50%',
    text: 'Gel, builder overlay and classic polish, shaped and finished with proper prep so your set still looks sharp three weeks in.',
    tags: ['Gel', 'BIAB / Overlay', 'Classic Manicure'],
  },
  {
    num: 'Unhurried', title: 'Pedicures', img: pedicures,
    alt: 'Pedicure treatment', pos: '50% 40%',
    text: 'A proper soak and a finish that lasts. Our pedicures treat your feet rather than rush them, so you leave feeling looked after.',
    tags: ['Classic', 'Spa', 'Gel Toes'],
  },
  {
    num: 'Artistry', title: 'Nail Art & Extensions', img: nailArt,
    alt: 'Nail art detail', pos: '50% 60%',
    text: 'Acrylics, sculpted extensions and hand-painted detail, built around the shape and length you actually want to live with.',
    tags: ['Acrylics', 'Sculpted Extensions', 'Hand-painted Art'],
  },
  {
    num: 'Finishing Touch', title: 'Lash & Brow', img: lashBrow,
    alt: 'Lash and brow treatment', pos: '50% 60%',
    text: 'Lash lifts, tints and brow shaping to round out the look. Quick appointments that make a quiet difference.',
    tags: ['Lash Lift', 'Lash Tint', 'Brow Shaping'],
  },
  {
    num: 'Smooth Finish', title: 'Waxing', img: waxing,
    alt: 'Waxing treatment', pos: '50% 35%',
    text: 'Clean, considerate waxing for face and body, done with fresh tools and an eye for your comfort throughout.',
    tags: ['Facial Waxing', 'Body Waxing'],
  },
];

export const DUO = [
  {
    eyebrow: "What We're Known For", title: 'Nails, done properly.',
    text: 'Shaped, cared for and built to last. We take the time most salons skip: correct prep, clean cuticle work and a finish that holds its shape, not just its shine.',
    cta: 'Book a Nail Appointment',
  },
  {
    eyebrow: 'Care From The Ground Up', title: 'Expert pedicure care.',
    text: 'Soften, refresh, rejuvenate. A proper soak, unhurried attention and a finish that lasts: you leave feeling looked after, not processed.',
    cta: 'Book a Pedicure',
  },
];

export const ABOUT = [
  { title: 'Unhurried by design', text: 'We pace our bookings so your technician has the time your service actually needs, with no rushing through the last ten minutes.' },
  { title: 'Hygiene first', text: 'Sanitised tools, fresh liners and careful prep for every client, every visit. The basics, done without exception.' },
  { title: 'Personalised attention', text: 'We ask what you actually want before we start, so your shape, length and finish are chosen together, not assumed.' },
];

export const GALLERY = [
  { cls: 'g1', img: g1, alt: "Stylist finishing a client's curls at Grand Miami", pos: 'center 40%' },
  { cls: 'g2', img: g2, alt: 'Grand Miami salon interior with reception and styling stations', pos: 'center' },
  { cls: 'g3', img: g3, alt: 'Styling stations with illuminated mirrors at Grand Miami', pos: 'center 45%' },
  { cls: 'g4', img: g4, alt: 'Grand Miami stylist standing in the salon holding scissors', pos: 'center 30%' },
  { cls: 'g5', img: g5, alt: 'Grand Miami team member welcoming a client at the reception desk', pos: 'center 35%' },
];
