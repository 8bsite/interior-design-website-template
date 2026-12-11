import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: a closing frame with a giant "Bonjour" word, caption strip, a form and the studio details (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__top">
        <span className="contact__line" aria-hidden="true" data-8b-motion="rail" />
        {" "}
        <ul className="contact__strip m-text-2">
          <li>Write, call or drop by</li>
          <li>Replies within two days</li>
          <li>Studio visits by appointment</li>
        </ul>
      </div>
      <div className="contact__stage">
        <h2 id="contact-title" className="contact__title m-text-4" style={{ '--len': "7" } as CSSProperties}>
          <span className="contact__l">
            <span className="contact__g">B</span>
          </span>
          <span className="contact__l">
            <span className="contact__g">o</span>
          </span>
          <span className="contact__l">
            <span className="contact__g">n</span>
          </span>
          <span className="contact__l contact__l--j">
            <span className="contact__g">j</span>
            <span className="contact__dot" aria-hidden="true" />
          </span>
          <span className="contact__l">
            <span className="contact__g">o</span>
          </span>
          <span className="contact__l">
            <span className="contact__g">u</span>
          </span>
          <span className="contact__l">
            <span className="contact__g">r</span>
          </span>
          <span className="contact__spark" aria-hidden="true">
            <span className="m-spark" data-8b-motion="twinkle">
              <svg viewBox="0 0 40 40">
                <path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" />
              </svg>
            </span>
          </span>
        </h2>
      </div>
      <div className="contact__grid">
        <ContactForm />
        <div className="contact__details">
          <p className="m-text-2">Studio</p>
          <p className="m-text">1 Example Street<br />69000 Lyon, France</p>
          <p className="m-text-2">Write</p>
          <p className="m-text">
            <a data-8b-placeholder="email" className="m-link" href="mailto:bonjour@pervenche.example">bonjour@pervenche.example</a>
          </p>
          <p className="m-text-2">Call</p>
          <p className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+33400000000">+33 4 00 00 00 00</a>
          </p>
          <p className="m-text-2">Hours</p>
          <p className="m-text">Tuesday to Saturday, 10 to 6</p>
        </div>
      </div>
    </section>
  );
}
