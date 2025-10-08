import React from "react";
import "../styles/Portfolio.css";
import projeto1 from "../assets/images/projeto1.jpg";
import projeto2 from "../assets/images/projeto2.jpg";
import projeto3 from "../assets/images/projeto3.jpg";

const Portfolio = () => {
  const projects = [
    {
      img: projeto1,
      title: "Residencial Leiria",
      desc: "Casa moderna construída em LSF.",
    },
    {
      img: projeto2,
      title: "Residencial Lisboa",
      desc: "Design contemporâneo com eficiência energética.",
    },
    {
      img: projeto3,
      title: "Residencial Porto",
      desc: "Arquitetura minimalista com estrutura sustentável.",
    },
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2>Portfólio</h2>
        <p className="portfolio-intro">
          Veja alguns dos nossos projetos concluídos e em andamento.
        </p>
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="portfolio-item">
              <div className="portfolio-image">
                <img src={project.img} alt={project.title} />
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
