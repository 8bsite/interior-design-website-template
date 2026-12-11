/** sittings: four rings that roll into one chain above four numbered meeting steps (demo: Walk, Draw, Sample, Paint) (animation: scene:sittings) */
export default function Sittings() {
  return (
    <section id="sittings" data-8b-section="sittings" aria-labelledby="sittings-title">
      <div className="sittings__head">
        <h2 id="sittings-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Four sittings</h2>
        <p className="m-text">Every commission takes four meetings, never more. Between them, we draw.</p>
      </div>
      {" "}
      <svg className="sittings__chain" viewBox="0 0 1000 310" aria-hidden="true">
        {" "}
        <g className="sittings__slide">
          <g className="sittings__ring">
            <circle className="sittings__line" cx="150" cy="155" r="140" />
            <circle className="sittings__pip" cx="150" cy="15" r="13" />
          </g>
        </g>
        {" "}
        <g className="sittings__slide">
          <g className="sittings__ring">
            <circle className="sittings__line" cx="383" cy="155" r="140" />
            <circle className="sittings__pip" cx="383" cy="15" r="13" />
          </g>
        </g>
        {" "}
        <g className="sittings__slide">
          <g className="sittings__ring">
            <circle className="sittings__line" cx="617" cy="155" r="140" />
            <circle className="sittings__pip" cx="617" cy="15" r="13" />
          </g>
        </g>
        {" "}
        <g className="sittings__slide">
          <g className="sittings__ring">
            <circle className="sittings__line" cx="850" cy="155" r="140" />
            <circle className="sittings__pip" cx="850" cy="15" r="13" />
          </g>
        </g>
        {" "}
      </svg>
      {" "}
      <ol className="sittings__steps" data-8b-items=":scope > .sittings__step" data-8b-fixed="4">
        <li className="sittings__step">
          <span className="m-text-2">Sitting 1</span>
          <h3 className="m-text-6">Walk</h3>
          <p className="m-text">We walk your rooms at two hours of the day with paint cards and a notebook. You talk, we listen.</p>
        </li>
        <li className="sittings__step">
          <span className="m-text-2">Sitting 2</span>
          <h3 className="m-text-6">Draw</h3>
          <p className="m-text">A specimen sheet: plan, palette, shapes and lamps on one page, with a sample of every finish.</p>
        </li>
        <li className="sittings__step">
          <span className="m-text-2">Sitting 3</span>
          <h3 className="m-text-6">Sample</h3>
          <p className="m-text">Swatches a metre square on your own walls, seen in the morning and again at night.</p>
        </li>
        <li className="sittings__step">
          <span className="m-text-2">Sitting 4</span>
          <h3 className="m-text-6">Paint</h3>
          <p className="m-text">We stay with the painters until the last line of tape comes off, then leave a tin of each shade.</p>
        </li>
      </ol>
    </section>
  );
}
