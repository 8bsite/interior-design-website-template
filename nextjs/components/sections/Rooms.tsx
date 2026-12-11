/** rooms: six projects as photos with a name and a type, place and year (demo: a hair salon, an attic bedroom, a pâtisserie counter, a café front) (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rooms__stage">
        <div className="rooms__head">
          <h2 id="rooms-title" className="m-text-3">Rooms we have drawn<span className="m-spark" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M20 0C21.6 11.2 28.8 18.4 40 20 28.8 21.6 21.6 28.8 20 40 18.4 28.8 11.2 21.6 0 20 11.2 18.4 18.4 11.2 20 0Z" /></svg></span></h2>
          <p className="m-text">Six recent commissions, from a pâtisserie counter to an attic bedroom. Each one began as a single sheet of shapes and colours.</p>
        </div>
        <ul className="rooms__sheet" data-8b-items=":scope > .rooms__item">
          <li className="rooms__item">
            <div className="rooms__frame">
              <div className="rooms__photo">
                <img src="https://images.unsplash.com/photo-1590564310616-4984760edb51?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGluayUyMGNhZmUlMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxMjEwNDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A blush-pink salon with a round mirror, a slim vanity and red velvet chairs" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
            <h3 className="rooms__name m-text-6">Salon Grenadine</h3>
            <p className="rooms__meta m-text-2">Hair salon, Lyon, 2025</p>
          </li>
          <li className="rooms__item">
            <div className="rooms__frame">
              <div className="rooms__photo">
                <img src="https://images.unsplash.com/photo-1743867840110-ee532b7c6fb9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29sb3JmdWwlMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTIxMDQxMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="A lilac attic bedroom with a round porthole window, a daybed and plants on the wall" width="1600" height="1200" loading="lazy" />
              </div>
            </div>
            <h3 className="rooms__name m-text-6">Lilac attic</h3>
            <p className="rooms__meta m-text-2">Bedroom, Annecy, 2025</p>
          </li>
          <li className="rooms__item">
            <div className="rooms__frame">
              <div className="rooms__photo">
                <img src="https://images.unsplash.com/photo-1790049687819-9dd37662276e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBhc3RlbCUyMGludGVyaW9yfGVufDF8MHx8fDE3OTEyMTA0MTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A shop counter lit from below, in front of walls tiled in pink, mauve and grey" width="1600" height="1125" loading="lazy" />
              </div>
            </div>
            <h3 className="rooms__name m-text-6">Pâtisserie Mauve</h3>
            <p className="rooms__meta m-text-2">Shop counter, Grenoble, 2024</p>
          </li>
          <li className="rooms__item">
            <div className="rooms__frame">
              <div className="rooms__photo">
                <img src="https://images.unsplash.com/photo-1687941544146-351d41b57cbd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29sb3JmdWwlMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTIxMDQxMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A guest bedroom with a teal panelled wall, arched mirrors and black lamps" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
            <h3 className="rooms__name m-text-6">Teal guest room</h3>
            <p className="rooms__meta m-text-2">Guest room, Lyon, 2024</p>
          </li>
          <li className="rooms__item">
            <div className="rooms__frame">
              <div className="rooms__photo">
                <img src="https://images.unsplash.com/photo-1693165074486-91c440396298?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGFyY2hlZCUyMGRvb3J3YXklMjBwYXN0ZWx8ZW58MXwwfHx8MTc5MTIxMDQ2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="A white café front with a lilac door, an arched window and a mint chair" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
            <h3 className="rooms__name m-text-6">Café Lilas</h3>
            <p className="rooms__meta m-text-2">Café front, Valence, 2023</p>
          </li>
          <li className="rooms__item">
            <div className="rooms__frame">
              <div className="rooms__photo">
                <img src="https://images.unsplash.com/photo-1780777659443-f67ec3398d41?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGVyaXdpbmtsZSUyMGludGVyaW9yfGVufDF8MHx8fDE3OTEyMTA0Njl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A double-height living room with a navy velvet sofa, a hanging chair and a stair" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
            <h3 className="rooms__name m-text-6">Velvet duplex</h3>
            <p className="rooms__meta m-text-2">Living room, Geneva, 2023</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
