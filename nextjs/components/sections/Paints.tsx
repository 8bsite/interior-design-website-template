/** paints: six tall paint cards in a sticky deck, each leaving its rotated name as a spine (demo: Pervenche, Bonbon, Citron, Lilas, Craie, Encre) (animation: scene:paints) */
export default function Paints() {
  return (
    <section id="paints" data-8b-section="paints" aria-labelledby="paints-title">
      <div className="paints__head">
        <h2 id="paints-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Six house paints</h2>
        <p className="m-text">Mixed in Lyon from three pigments and a great deal of white. Every commission ends with a tin of each shade we used, for the touch-ups.</p>
      </div>
      <div className="paints__track">
        <ul className="paints__deck" data-8b-items=":scope > .paints__card" data-8b-fixed="6">
          <li className="paints__card paints__card--pervenche">
            <div className="paints__spine">
              <h3 className="paints__name m-text-6">Pervenche</h3>
            </div>
            <div className="paints__body">
              <svg className="paints__mark" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="50" fill="currentColor" />
              </svg>
              {" "}
              <p className="m-text">Our blue, cool and clear. For north rooms, hallways and any wall that needs to breathe.</p>
              <p className="m-text-2">Pairs with Citron</p>
            </div>
          </li>
          <li className="paints__card paints__card--bonbon">
            <div className="paints__spine">
              <h3 className="paints__name m-text-6">Bonbon</h3>
            </div>
            <div className="paints__body">
              <svg className="paints__mark" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M0 100V0a100 100 0 0 1 100 100Z" fill="currentColor" />
              </svg>
              {" "}
              <p className="m-text">A pink with a little grey in it, so it never turns sugary. For bedrooms and salons.</p>
              <p className="m-text-2">Pairs with Encre</p>
            </div>
          </li>
          <li className="paints__card paints__card--citron">
            <div className="paints__spine">
              <h3 className="paints__name m-text-6">Citron</h3>
            </div>
            <div className="paints__body">
              <svg className="paints__mark" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="10" />
              </svg>
              {" "}
              <p className="m-text">A sharp lime for one door, one shelf or one niche. Use it the way you use salt.</p>
              <p className="m-text-2">Pairs with Pervenche</p>
            </div>
          </li>
          <li className="paints__card paints__card--lilas">
            <div className="paints__spine">
              <h3 className="paints__name m-text-6">Lilas</h3>
            </div>
            <div className="paints__body">
              <svg className="paints__mark" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M50 8v84M8 50h84" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
              </svg>
              {" "}
              <p className="m-text">Half Pervenche, half Bonbon: dusk in a tin. Best on all four walls and the ceiling.</p>
              <p className="m-text-2">Pairs with Craie</p>
            </div>
          </li>
          <li className="paints__card paints__card--craie">
            <div className="paints__spine">
              <h3 className="paints__name m-text-6">Craie</h3>
            </div>
            <div className="paints__body">
              <svg className="paints__mark" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M0 50a50 50 0 0 1 100 0Z" fill="currentColor" />
                <path d="M0 50h100a50 50 0 0 1-100 0Z" fill="currentColor" opacity=".45" />
              </svg>
              {" "}
              <p className="m-text">Our white, with a drop of blue so it stays fresh at night instead of turning yellow.</p>
              <p className="m-text-2">Pairs with everything</p>
            </div>
          </li>
          <li className="paints__card paints__card--encre">
            <div className="paints__spine">
              <h3 className="paints__name m-text-6">Encre</h3>
            </div>
            <div className="paints__body">
              <svg className="paints__mark" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" fill="currentColor" />
              </svg>
              {" "}
              <p className="m-text">Deep ink for ceilings, skirting and back doors. It makes the other five glow.</p>
              <p className="m-text-2">Pairs with Bonbon</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
