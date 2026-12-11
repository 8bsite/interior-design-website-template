/** method: first screen: a mosaic of colour tiles around the h1 "Every room is a specimen", a paragraph, a button, a photo and a See the rooms tile (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="method__grid">
        <div className="method__tile method__tile--petals" aria-hidden="true">
          <span className="method__petal" />
          <span className="method__petal" />
          <span className="method__petal" />
          <span className="method__petal" />
        </div>
        {" "}
        <a className="method__tile method__tile--arrow" href="#rooms">
          {" "}
          <svg className="method__arrow" viewBox="0 0 100 100" aria-hidden="true">
            <path className="method__arrow-line" d="M92 92 10 10" />
            <path className="method__arrow-head" d="M10 52V10h42" />
          </svg>
          {" "}
          <span className="m-text-2">See the rooms</span>
          {" "}
        </a>
        {" "}
        <div className="method__tile method__tile--socket">
          <div className="method__socket" aria-hidden="true">
            <svg className="method__ring" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="49" />
            </svg>
          </div>
          <p className="method__socket-cap m-text-2">One dot of colour per room</p>
        </div>
        <div className="method__tile method__tile--text">
          <span className="method__fill" aria-hidden="true" />
          {" "}
          <h1 id="method-title" className="method__title m-text-3">Every room is a specimen</h1>
          <p className="method__copy m-text">Before a wall is painted, we draw the room as a sheet of glyphs: an arch, a ring, a quarter circle, a plus. Each shape gets a colour and a job. Repeat them with care and a flat becomes a family.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a colour walk</span>
          </a>
        </div>
        <div className="method__tile method__tile--rings" aria-hidden="true">
          <svg className="method__rings" viewBox="0 0 330 100">
            <circle cx="50" cy="50" r="46" />
            <circle cx="126" cy="50" r="46" />
            <circle cx="202" cy="50" r="46" />
            <circle cx="278" cy="50" r="46" />
          </svg>
        </div>
        <figure className="method__tile method__tile--photo">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1783791213924-c310bb8f9002?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBhc3RlbCUyMGludGVyaW9yfGVufDF8MHx8fDE3OTEyMTA0MTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="A corridor painted in three flat planes: white, a pale blue band and an acid yellow return" width="1600" height="1067" loading="lazy" data-8b-motion="drift" />
        </figure>
        <div className="method__tile method__tile--plus" aria-hidden="true">
          <svg className="method__plus" viewBox="0 0 40 40">
            <path d="M20 6v28M6 20h28" />
          </svg>
          <svg className="method__plus" viewBox="0 0 40 40">
            <path d="M20 6v28M6 20h28" />
          </svg>
          <svg className="method__plus" viewBox="0 0 40 40">
            <path d="M20 6v28M6 20h28" />
          </svg>
          {" "}
          <svg className="method__plus" viewBox="0 0 40 40">
            <path d="M20 6v28M6 20h28" />
          </svg>
          <svg className="method__plus" viewBox="0 0 40 40">
            <path d="M20 6v28M6 20h28" />
          </svg>
          <svg className="method__plus" viewBox="0 0 40 40">
            <path d="M20 6v28M6 20h28" />
          </svg>
        </div>
        <div className="method__tile method__tile--halves" aria-hidden="true">
          <span className="method__half" />
          <span className="method__half" />
        </div>
        <div className="method__tile method__tile--stars" aria-hidden="true">
          <span className="m-spark">
            <svg viewBox="0 0 40 40">
              <path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" />
            </svg>
          </span>
          {" "}
          <span className="m-spark">
            <svg viewBox="0 0 40 40">
              <path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" />
            </svg>
          </span>
          {" "}
          <span className="m-spark">
            <svg viewBox="0 0 40 40">
              <path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" />
            </svg>
          </span>
          {" "}
          <span className="m-spark">
            <svg viewBox="0 0 40 40">
              <path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
