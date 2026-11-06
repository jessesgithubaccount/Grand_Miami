import { PHONE, PHONE_DISPLAY } from '../data.js';

export default function CallToast({ message }) {
  return (
    <div className={`call-toast${message ? ' show' : ''}`} role="status" aria-live="polite">
      {message && <>Call <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a> to book your appointment{message.copied ? ' (number copied)' : ''}</>}
    </div>
  );
}
