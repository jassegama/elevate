import React from 'react';
import '../styles/CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <h2>O futuro da sua família começa hoje.</h2>
        <p>
          Construir uma casa é uma das decisões mais importantes da vida. E merece ser feita com quem entende que cada detalhe importa, que cada prazo conta e que cada euro investido deve trazer retorno em qualidade e tranquilidade.
        </p>
        <p>
          Na Elevate Homes, transformamos sonhos em moradias sólidas e investimentos seguros. Estamos prontos para começar o seu projeto.
        </p>
        <a href="#contact" className="cta-button">
          Peça já o seu orçamento gratuito
        </a>
      </div>
    </section>
  );
};

export default CTA;