import React, { useState } from 'react';
import { Fade } from 'react-awesome-reveal'; // Importamos o novo componente
import '../styles/FAQ.css';
import { FaChevronDown } from 'react-icons/fa';

const faqItems = [
  {
    question: 'Quanto tempo demora a construção de uma casa?',
    answer: 'O prazo depende do tamanho e da complexidade. Mas com métodos modernos como o LSF conseguimos reduzir até 40% do tempo comparado à construção tradicional.'
  },
  {
    question: 'Posso escolher os acabamentos e detalhes da casa?',
    answer: 'Sim. Trabalhamos lado a lado consigo para personalizar cada espaço de acordo com as suas necessidades e estilo de vida.'
  },
  {
    question: 'O preço apresentado inclui tudo?',
    answer: 'Os nossos orçamentos são detalhados e transparentes. Mostramos claramente o que está incluído e o que pode ser opcional, evitando surpresas ao longo do caminho.'
  },
  {
    question: 'E se eu quiser alterações durante a obra?',
    answer: 'Alterações são possíveis e avaliadas em conjunto. Explicamos de forma clara os custos adicionais e o impacto no prazo, para que possa decidir com total confiança.'
  },
  {
    question: 'Trabalham em todo o país?',
    answer: 'Sim. A nossa equipa atua em qualquer região de Portugal.'
  },
  {
    question: 'Quais garantias tenho ao final da obra?',
    answer: 'As construções em Portugal estão protegidas pela lei, com garantia de 5 anos contra defeitos estruturais. Além disso, oferecemos acompanhamento próximo após a entrega.'
  },
  {
    question: 'O que é LSF (Light Steel Frame)?',
    answer: 'É uma tecnologia construtiva moderna que utiliza perfis de aço galvanizado no lugar de tijolos ou betão. É mais leve, rápida e sustentável, garantindo eficiência energética e resistência ao longo dos anos.'
  },
  {
    question: 'O preço do LSF é igual ao do betão?',
    answer: 'O valor pode variar conforme o projeto, mas geralmente é equivalente ao do betão. A diferença está na mão de obra altamente qualificada e na eficiência que reduz custos indiretos.'
  },
  {
    question: 'O prazo do LSF é menor do que do betão?',
    answer: 'Sim. Enquanto uma obra tradicional pode levar de 12 a 24 meses, em LSF conseguimos reduzir significativamente esse tempo, sem perder qualidade ou durabilidade.'
  }
];

const FAQ = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (index) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <div className="faq-page container">
      <Fade triggerOnce>
        <h1 className="faq-title">Perguntas frequentes</h1>
      </Fade>
      <Fade cascade damping={0.1} triggerOnce>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${openItem === index ? 'open' : ''}`}
            >
              <div className="faq-question" onClick={() => toggleItem(index)}>
                <h3>{item.question}</h3>
                <FaChevronDown className="faq-icon" />
              </div>
              <div className="faq-answer-wrapper">
                <p className="faq-answer">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </Fade>
    </div>
  );
};

export default FAQ;