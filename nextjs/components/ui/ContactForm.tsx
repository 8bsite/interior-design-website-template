'use client';

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';

/** contact: the form; a valid submit shows the thank-you line and clears the fields */
export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const el = form.current;
    if (!el || !el.reportValidity()) return;
    setSent(true);
    el.reset();
  };

  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" ref={form} onSubmit={onSubmit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__control" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">The room</span>
        <select className="m-field__control" name="room">
          <option>A home</option>
          <option>A shop</option>
          <option>A café or restaurant</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">Tell us about the light</span>
        <textarea className="m-field__control" name="message" rows={4} />
      </label>
      {" "}
      <div className="contact__send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send a note</span>
        </button>
        {" "}
        <p className="contact__status m-text" role="status" hidden={!sent}>Thank you. We will write back within two days.</p>
      </div>
    </form>
  );
}
