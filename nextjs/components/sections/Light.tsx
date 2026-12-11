/** light: a text column with four hours of the day beside a painted wall where a patch of sunlight crosses and night falls (demo: Morning, Noon, Evening, Night) (animation: scene:light) */
export default function Light() {
  return (
    <section id="light" data-8b-section="light" aria-labelledby="light-title">
      <div className="light__text">
        <h2 id="light-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">We paint for the light you have</h2>
        <p className="m-text">A colour is only half paint; the other half is the window. Before we choose anything, we watch your walls at four hours of the day.</p>
        <ol className="light__hours" data-8b-items=":scope > .light__hour">
          <li className="light__hour">
            <span className="light__when m-text-6">Morning</span>
            <span className="m-text">Cool and clear. Blues look their bluest.</span>
          </li>
          <li className="light__hour">
            <span className="light__when m-text-6">Noon</span>
            <span className="m-text">Flat and honest. The hour to judge a white.</span>
          </li>
          <li className="light__hour">
            <span className="light__when m-text-6">Evening</span>
            <span className="m-text">Low and warm. Pinks blush and greys turn to sand.</span>
          </li>
          <li className="light__hour">
            <span className="light__when m-text-6">Night</span>
            <span className="m-text">Lamps only. Now the ceiling sets the mood.</span>
          </li>
        </ol>
      </div>
      <div className="light__wall" aria-hidden="true">
        <span className="light__window" />
        {" "}
        <span className="light__sun" />
        {" "}
        <span className="light__floor" />
        {" "}
        <span className="light__lamp" />
      </div>
    </section>
  );
}
