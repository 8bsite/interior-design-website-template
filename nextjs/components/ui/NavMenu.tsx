'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

const OVERLAY_LINKS = [
  { href: '#rooms', label: 'Rooms' },
  { href: '#alphabet', label: 'Alphabet' },
  { href: '#paints', label: 'Paints' },
  { href: '#prices', label: 'Prices' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: top bar, hide on scroll down, full-screen menu overlay */
export default function NavMenu() {
  const [open, setOpenState] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openRef = useRef(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  // Hide the bar while scrolling down, show it again on a short scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      if (y < 120 || openRef.current) { setHiddenBar(false); travel = 0; return; }
      if (delta === 0) return;
      if ((delta > 0) !== (travel > 0)) travel = 0;
      travel += delta;
      if (travel > 40) setHiddenBar(true);
      else if (travel < -12) setHiddenBar(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setOpen = (value: boolean) => {
    openRef.current = value;
    setOpenState(value);
    if (value) { window.motionKit?.wheel?.stop(); }
    else { window.motionKit?.wheel?.start(); }
  };

  // Move focus once the overlay is shown or hidden (the original does it right after the change).
  const focusAfter = (target: React.RefObject<HTMLButtonElement | null>) => {
    // The overlay is not focusable while hidden, so focus after React has committed.
    requestAnimationFrame(() => target.current?.focus());
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') { setOpen(false); focusAfter(button); return; }
    if (event.key !== 'Tab' || !overlay.current) return;
    const stops = [...overlay.current.querySelectorAll<HTMLElement>('a, button')];
    const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
    if (document.activeElement === edge) {
      event.preventDefault();
      (event.shiftKey ? stops[stops.length - 1] : stops[0])?.focus();
    }
  };

  return (
    <header id="nav" className={hiddenBar ? 'nav is-hidden' : 'nav'} data-8b-section="navigation" onFocus={() => setHiddenBar(false)}>
      <nav className="nav__bar" aria-label="Main">
        <ul className="nav__links">
          <li>
            <a className="m-link-2 m-text-2" href="#rooms">Rooms</a>
          </li>
          <li>
            <a className="m-link-2 m-text-2" href="#paints">Paints</a>
          </li>
          <li>
            <a className="m-link-2 m-text-2" href="#prices">Prices</a>
          </li>
          <li>
            <a className="m-link-2 m-text-2" href="#contact">Contact</a>
          </li>
        </ul>
        <p className="nav__tag m-text-2">Interior colour studio, Lyon</p>
        {" "}
        <a className="nav__brand" href="#method">Pervenche</a>
        {" "}
        <button className="nav__menu m-btn-2" type="button" aria-expanded={open} aria-controls="menu" ref={button} onClick={() => { setOpen(true); focusAfter(close); }}>
          <span className="m-btn-2__label">Menu</span>
        </button>
      </nav>
      <div id="menu" className="nav__overlay" hidden={!open} ref={overlay} onKeyDown={onKeyDown}>
        <div className="nav__overlay-top">
          <p className="m-text-2">Interior colour studio, Lyon</p>
          {" "}
          <button className="nav__close m-btn-2" type="button" ref={close} onClick={() => { setOpen(false); focusAfter(button); }}>
            <span className="m-btn-2__label">Close</span>
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          {OVERLAY_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? ' ' : null}
              <a className="m-link-2" href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <p className="m-text-2">Studio visits by appointment</p>
      </div>
    </header>
  );
}
