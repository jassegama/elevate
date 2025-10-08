import React from 'react';
import '../styles/Footer.css';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';


import logoLight from '../assets/images/logo-white.png'; 

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={logoLight} alt="Elevate Homes Logo" className="footer-logo" />
        </div>
        <p>&copy; {new Date().getFullYear()} Elevate Homes. Todos os direitos reservados.</p>
        <div className="footer-links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        </div>
      </div>
    </footer>
  );
}