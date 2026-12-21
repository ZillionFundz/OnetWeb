import { useState } from "react";
import { Home, Info, Layers3, Mail, Menu, X, ArrowUpRight } from "lucide-react";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">
      <header className="navbar">
        <div className="logo-box">
          <img className="logo-img" src="/images/onet-cean-logo.png" />
          <h2 className="logo">ONET</h2>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav
          id="main-navigation"
          className={menuOpen ? "nav-links active" : "nav-links"}
        >
          <a href="#home" onClick={closeMenu}>
            <Home size={17} />
            <span>Home</span>
          </a>

          <a href="#about" onClick={closeMenu}>
            <Info size={17} />
            <span>About</span>
          </a>

          <a href="#ecosystem" onClick={closeMenu}>
            <Layers3 size={17} />
            <span>Ecosystem</span>
          </a>

          <a href="#contact" onClick={closeMenu}>
            <Mail size={17} />
            <span>Contact</span>
          </a>
        </nav>

        <a
          href="https://chat.whatsapp.com/EjaMN8Rx5b661fkTzcSrDu"
          className="join-button"
        >
          Join ONET
          {/* <ArrowUpRight size={16} /> */}
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="eyebrow">BUILD • CONNECT • EMPOWER</p>

          <h1>
            Building the Future
            <br />
            to Empower Communities through Technologies!
          </h1>

          <p className="hero-description">
            ONET is building a connected digital ecosystem through technology,
            Web3 innovation, entertainment and community.
          </p>

          <div className="hero-buttons">
            <a href="#ecosystem" className="primary-button">
              Products {/*<ArrowUpRight size={17} /> */}
            </a>

            <a href="#about" className="secondary-button">
              Services
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
