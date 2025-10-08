import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Mais do que casas. Construímos lares e realizamos sonhos.
        </h1>
        <p className="hero-subtitle">
          Na Elevate Homes, acreditamos que cada projeto é único. Mais do que erguer paredes, entregamos um lugar para viver histórias, criar memórias e valorizar o futuro.
        </p>
        <div className="cta-box">
          <h2>Deseja construir a sua casa de sonho?</h2>
          <p>Deixe-nos o seu contacto.</p>
          <form className="cta-form">
            <input type="text" placeholder="O seu nome" />
            <input type="email" placeholder="O seu email" />
            <input type="tel" placeholder="O seu telefone" />
            <button type="submit" className="cta-button">
              Enviar
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;