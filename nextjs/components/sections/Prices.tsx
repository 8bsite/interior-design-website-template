import type { CSSProperties } from 'react';

/** prices: a price sheet of four rows with a name, a line, Fixed or From and a price in a lime pill (demo: colour walk to whole-home) (animation: scene:prices) */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="prices__head">
        <h2 id="prices-title" className="m-text-3">Commissions</h2>
        <p className="m-text">Fixed prices, written down before we start. Paint and furniture are bought at cost and never marked up.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a colour walk</span>
        </a>
      </div>
      <ol className="prices__list" data-8b-items=":scope > .prices__row" data-8b-fixed="4">
        <li className="prices__row" style={{ '--prices-p-prices-pill-translate-from': "45vw" } as CSSProperties}>
          <div className="prices__name">
            <h3 className="m-text-6">Colour walk</h3>
            <p className="m-text">Two hours in your rooms with paint cards, a notebook and the light you have. You keep a written palette.</p>
          </div>
          <p className="prices__tag m-text-2">Fixed</p>
          <p className="prices__pill m-badge">€280</p>
          {" "}
          <span className="m-rule" aria-hidden="true" />
        </li>
        <li className="prices__row" style={{ '--prices-p-prices-pill-translate-from': "576px" } as CSSProperties}>
          <div className="prices__name">
            <h3 className="m-text-6">One-room drawing</h3>
            <p className="m-text">Plan, palette, shapes and lighting for one room on a single specimen sheet, with a shopping list.</p>
          </div>
          <p className="prices__tag m-text-2">Fixed</p>
          <p className="prices__pill m-badge">€1,900</p>
          {" "}
          <span className="m-rule" aria-hidden="true" />
        </li>
        <li className="prices__row" style={{ '--prices-p-prices-pill-translate-from': "45vw" } as CSSProperties}>
          <div className="prices__name">
            <h3 className="m-text-6">Light score</h3>
            <p className="m-text">A lighting plan for the whole home: lamps, colour temperatures, dimmers and where the switches go.</p>
          </div>
          <p className="prices__tag m-text-2">Fixed</p>
          <p className="prices__pill m-badge">€850</p>
          {" "}
          <span className="m-rule" aria-hidden="true" />
        </li>
        <li className="prices__row" style={{ '--prices-p-prices-pill-translate-from': "45vw" } as CSSProperties}>
          <div className="prices__name">
            <h3 className="m-text-6">Whole-home specimen</h3>
            <p className="m-text">Every room drawn as one family, four sittings, site visits and a place in our painters' calendar.</p>
          </div>
          <p className="prices__tag m-text-2">From</p>
          <p className="prices__pill m-badge">€7,400</p>
          {" "}
          <span className="m-rule" aria-hidden="true" />
        </li>
      </ol>
    </section>
  );
}
