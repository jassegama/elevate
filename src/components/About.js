import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        
        <h2>Sobre a Elevate Homes</h2>
        <p className="about-intro">
          Elevate Homes nasceu do sonho de elevar o padrão da construção
          imobiliária em Portugal, entregando qualidade, confiança e segurança
          em cada projeto.
        </p>
        <div className="values">
          <div className="value-card">
            <strong>Missão</strong>
            <p>Construir mais do que casas, entregar lares sólidos.</p>
          </div>
          <div className="value-card">
            <strong>Visão</strong>
            <p>Ser referência pela transparência e seriedade.</p>
          </div>
          <div className="value-card">
            <strong>Valores</strong>
            <p>Respeito, qualidade, confiança e seriedade.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
