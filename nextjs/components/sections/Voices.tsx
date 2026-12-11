import type { CSSProperties } from 'react';

/** voices: a periwinkle band with three client quotes on cards, a badge and a giant COLOUR FIRST word pair (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <div className="voices__top">
        <h2 id="voices-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Said in our rooms</h2>
        <div className="voices__badges">
          <svg className="voices__rings" viewBox="0 0 150 80" aria-hidden="true">
            <circle cx="48" cy="40" r="36" />
            <circle cx="102" cy="40" r="36" />
          </svg>
          {" "}
          <p className="voices__badge m-badge-2">
            <span>Clients in their own words</span>
          </p>
        </div>
      </div>
      <div className="voices__cards" data-8b-items=":scope > .voices__card" data-8b-fixed="3">
        <figure className="voices__card m-surface">
          <svg className="voices__shape" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 22a18 18 0 0 1 28 28 18 18 0 0 1-28 28 18 18 0 0 1-28-28 18 18 0 0 1 28-28Z" />
          </svg>
          {" "}
          <blockquote>
            <p className="voices__quote m-text-6">We asked for a calm bedroom and got a blue we now plan our holidays around.</p>
          </blockquote>
          <figcaption className="voices__who">
            <span className="m-text-2">Inès and Paul</span>
            <span className="m-text">Lilac attic, Annecy</span>
          </figcaption>
        </figure>
        <figure className="voices__card m-surface">
          <blockquote>
            <p className="voices__quote m-text-6">Customers photograph the counter before they order. That never happened in our old shop.</p>
          </blockquote>
          <figcaption className="voices__who">
            <span className="m-text-2">Clara Morel</span>
            <span className="m-text">Pâtisserie Mauve, Grenoble</span>
          </figcaption>
        </figure>
        <figure className="voices__card m-surface">
          <svg className="voices__shape" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 22a18 18 0 0 1 28 28 18 18 0 0 1-28 28 18 18 0 0 1-28-28 18 18 0 0 1 28-28Z" />
          </svg>
          {" "}
          <blockquote>
            <p className="voices__quote m-text-6">They drew the whole salon on one sheet of paper. Every chair, lamp and tile we own is on it.</p>
          </blockquote>
          <figcaption className="voices__who">
            <span className="m-text-2">Salomé Roux</span>
            <span className="m-text">Salon Grenadine, Lyon</span>
          </figcaption>
        </figure>
      </div>
      <p className="voices__word m-text-5" style={{ '--len': "12" } as CSSProperties}><span className="voices__w1">Colour</span> <span className="voices__w2">first</span></p>
    </section>
  );
}
