import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css";

import logoLight from "../assets/images/logo-white.png";
import logoDark from "../assets/images/logo-black.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="main-header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img src={logoDark} alt="Elevate Homes Logo" />
          </Link>
        </div>
        
        <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={toggleMenu}>Home</Link>
          <Link to="/services" onClick={toggleMenu}>Serviços</Link>
          <Link to="/projects" onClick={toggleMenu}>Projetos</Link>
          <Link to="/faq" onClick={toggleMenu}>FAQ</Link>
          <Link to="/contact" onClick={toggleMenu}>Contacto</Link>
        </nav>

        <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}