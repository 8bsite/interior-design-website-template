/** alphabet: a sticky A to Z wall of letters beside a glossary of ten entries (demo: room terms such as Arch, Colour drench, Limewash) (animation: scene:alphabet) */
export default function Alphabet() {
  return (
    <section id="alphabet" data-8b-section="alphabet" aria-labelledby="alphabet-title">
      <div className="alphabet__head">
        <h2 id="alphabet-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">A room alphabet</h2>
        <p className="m-text">Twenty-six letters on the studio wall. Ten of them come up in almost every commission; ask us about any of them on a colour walk.</p>
      </div>
      <div className="alphabet__body">
        <div className="alphabet__wall m-text-3" aria-hidden="true">
          <span className="alphabet__g">A</span>
          <span className="alphabet__g">B</span>
          <span className="alphabet__g">C</span>
          <span className="alphabet__g">D</span>
          <span className="alphabet__g">E</span>
          <span className="alphabet__g">F</span>
          <span className="alphabet__g">G</span>
          <span className="alphabet__g">H</span>
          <span className="alphabet__g">I</span>
          <span className="alphabet__g">J</span>
          <span className="alphabet__g">K</span>
          <span className="alphabet__g">L</span>
          <span className="alphabet__g">M</span>
          <span className="alphabet__g">N</span>
          <span className="alphabet__g">O</span>
          <span className="alphabet__g">P</span>
          <span className="alphabet__g">Q</span>
          <span className="alphabet__g">R</span>
          <span className="alphabet__g">S</span>
          <span className="alphabet__g">T</span>
          <span className="alphabet__g">U</span>
          <span className="alphabet__g">V</span>
          <span className="alphabet__g">W</span>
          <span className="alphabet__g">X</span>
          <span className="alphabet__g">Y</span>
          <span className="alphabet__g">Z</span>
        </div>
        <dl className="alphabet__list" data-8b-items=":scope > .alphabet__entry">
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">A</span>
              <span className="m-text-6">Arch</span>
            </dt>
            <dd className="m-text">We round one doorway or niche in every home. It is where the eye rests.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">B</span>
              <span className="m-text-6">Bouclé</span>
            </dt>
            <dd className="m-text">A knotted, chalky fabric for the one chair nobody wants to leave.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">C</span>
              <span className="m-text-6">Colour drench</span>
            </dt>
            <dd className="m-text">Walls, skirting and ceiling in one shade, so the room reads as a single block.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">D</span>
              <span className="m-text-6">Daylight</span>
            </dt>
            <dd className="m-text">We map the sun across each room at two hours of the day before choosing a paint.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">G</span>
              <span className="m-text-6">Gloss ceiling</span>
            </dt>
            <dd className="m-text">A lacquered ceiling doubles the light of a low room and makes it taller.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">L</span>
              <span className="m-text-6">Limewash</span>
            </dt>
            <dd className="m-text">Cloudy, mineral walls that change with the hour and age without peeling.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">N</span>
              <span className="m-text-6">Niche</span>
            </dt>
            <dd className="m-text">A recess with its own colour for the one object you love most.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">P</span>
              <span className="m-text-6">Pervenche</span>
            </dt>
            <dd className="m-text">Our blue, and our name. Calm in north light, bright and clear under lamps.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">T</span>
              <span className="m-text-6">Terrazzo</span>
            </dt>
            <dd className="m-text">A floor flecked with every colour of the scheme, so it ties the rooms together.</dd>
          </div>
          <div className="alphabet__entry">
            <dt>
              <span className="alphabet__letter" aria-hidden="true">W</span>
              <span className="m-text-6">Wainscot</span>
            </dt>
            <dd className="m-text">Panelling to hip height, painted one shade deeper than the wall above it.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
