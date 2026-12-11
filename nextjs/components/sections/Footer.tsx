/** footer: footer: brand and address, a Studio column of five links, an Elsewhere column with Instagram, Pinterest and email, a caption strip with the copyright and Design: 8B */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__grid">
        <div className="footer__about">
          <p className="footer__brand">Pervenche</p>
          <p className="m-text">Interior colour studio. 1 Example Street, 69000 Lyon.</p>
        </div>
        <div className="footer__col">
          <h2 className="m-text-2">Studio</h2>
          {" "}
          <a className="m-link-2 m-text" href="#method">Method</a>
          {" "}
          <a className="m-link-2 m-text" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link-2 m-text" href="#paints">Paints</a>
          {" "}
          <a className="m-link-2 m-text" href="#prices">Prices</a>
          {" "}
          <a className="m-link-2 m-text" href="#faq">Questions</a>
        </div>
        <div className="footer__col">
          <h2 className="m-text-2">Elsewhere</h2>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2 m-text" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2 m-text" href="https://www.pinterest.com/">Pinterest</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2 m-text" href="mailto:bonjour@pervenche.example">bonjour@pervenche.example</a>
        </div>
      </div>
      <div className="footer__bottom">
        <span className="footer__line" aria-hidden="true" data-8b-motion="rail" />
        {" "}
        <ul className="footer__strip m-text-2">
          <li>Created with patience in Lyon</li>
          <li>Rooms, paints and light</li>
          <li>© 2026 Pervenche · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></li>
        </ul>
      </div>
    </footer>
  );
}
