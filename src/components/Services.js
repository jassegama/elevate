import React from "react";
import "../styles/Services.css";
import { Fade } from 'react-awesome-reveal'; // Apenas o Fade
import { FaHome, FaTools, FaPaintRoller, FaLeaf, FaClipboardList, FaCheckCircle } from "react-icons/fa";

const services = [
  {
    icon: <FaHome />,
    title: 'Casas para viver e investir',
    description: 'Projetamos e construímos moradias modernas, funcionais e sustentáveis. Pensadas para famílias que procuram conforto e para investidores que querem valorização a longo prazo.'
  },
  {
    icon: <FaClipboardList />,
    title: 'Gestão de obras',
    description: 'Se já tem o terreno ou projeto em mãos, fazemos o acompanhamento completo. Garantimos clareza nos custos e cumprimento rigoroso de prazos, para que a sua obra avance sem surpresas.'
  },
  {
    icon: <FaTools />,
    title: 'Execução de obras completas',
    description: 'Do papel às chaves na mão. A nossa equipa especializada constrói o seu imóvel com profissionalismo, eficiência e uma experiência descomplicada.'
  },
  {
    icon: <FaPaintRoller />,
    title: 'Pinturas e remodelações',
    description: 'Se deseja renovar o seu lar, contamos com profissionais experientes para transformar o espaço com agilidade, limpeza e mínimo transtorno.'
  },
  {
    icon: <FaLeaf />,
    title: 'Light Steel Frame (LSF)',
    description: 'A nossa maior especialidade. Um sistema moderno, sustentável e eficiente que reduz prazos, minimiza desperdícios, garante eficiência energética e entrega obras sólidas e duradouras.'
  },
];

const Services = () => {
  return (
    <>
      <div className="services-page-top container">
          <section className="services-section">
            <h2>Nossos serviços</h2>
        <Fade duration={2000} cascade damping={1.1} triggerOnce>
            <div className="services-grid">
              {services.map((service, index) => (
                <div className="service-card" key={index}>
                  <div className="service-icon-wrapper">
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
        </Fade>
          </section>
      </div>

      <div className="services-page-bottom">
          <section className="why-choose-section container">
            <h2>Por que escolher a Elevate Homes</h2>
            <p className="why-choose-intro">
              Construir ou reformar uma casa é, para muitos, o maior investimento da vida. É também a realização de um sonho. E escolher a empresa certa faz toda a diferença.
            </p>
        <Fade duration={2000} cascade damping={0.1} triggerOnce>
            <ul className="why-choose-list">
              <li><FaCheckCircle className="check-icon" />O orçamento é transparente, sem custos ocultos.</li>
              <li><FaCheckCircle className="check-icon" />O acompanhamento é próximo, em todas as fases.</li>
              <li><FaCheckCircle className="check-icon" />Os prazos são reais e cumpridos.</li>
              <li><FaCheckCircle className="check-icon" />Os acabamentos têm qualidade e durabilidade.</li>
              <li><FaCheckCircle className="check-icon" />A comunicação é clara, aberta e honesta.</li>
            </ul>
        </Fade>
            <p className="why-choose-outro">
              Aqui, não vendemos ilusões. Construímos realidades sólidas e honestas.
            </p>
          </section>
      </div>
    </>
  );
};

export default Services;