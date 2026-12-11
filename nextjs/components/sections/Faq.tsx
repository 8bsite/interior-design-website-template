/** faq: five questions and answers as native <details> items with a plus that turns into a cross */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__head">
        <span className="m-spark" aria-hidden="true" data-8b-motion="twinkle">
          <svg viewBox="0 0 40 40">
            <path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" />
          </svg>
        </span>
        {" "}
        <h2 id="faq-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Questions people ask</h2>
        <p className="m-text">Anything else, ask us on a colour walk or write a note below.</p>
      </div>
      <div className="faq__list" data-8b-items=":scope > .faq__item">
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-6">Do you work outside Lyon?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rail" />
          </summary>
          <div className="faq__a">
            <p className="m-text">Yes. Colour walks are within two hours of Lyon by train. Drawings and light scores can be made anywhere from your photos, plans and a video call.</p>
          </div>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-6">Can we keep our furniture?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rail" />
          </summary>
          <div className="faq__a">
            <p className="m-text">Almost always. We draw around the pieces you love and tell you honestly which one is fighting the room.</p>
          </div>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-6">How long does a one-room drawing take?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rail" />
          </summary>
          <div className="faq__a">
            <p className="m-text">Three weeks from the first sitting to the specimen sheet, then usually two more until the painters have packed up.</p>
          </div>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-6">Do you sell the paints?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rail" />
          </summary>
          <div className="faq__a">
            <p className="m-text">Only within a commission, mixed to order in Lyon. Each project ends with a tin of every shade we used.</p>
          </div>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-6">What if we hate the colour?</span>
            <span className="faq__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 3v14M3 10h14" />
              </svg>
            </span>
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rail" />
          </summary>
          <div className="faq__a">
            <p className="m-text">That is what the third sitting is for. We paint swatches a metre square on your own walls and change them until you stop frowning.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
