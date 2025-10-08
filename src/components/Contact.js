import React from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/Contact.css';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import Reveal, { Fade } from 'react-awesome-reveal';


const Contact = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const subject = queryParams.get('subject') || '';

    // Mapeia o assunto da URL para uma descrição amigável

    const getSubjectTitle = (subject) => {
        switch (subject) {
            case 'pedido-de-orcamento':
                return 'Pedido de Orçamento Gratuito';
            case 'info-geral':
                return 'Informação Geral';
            default:
                return 'Fale Connosco';
        }
    };

    return (
        <div className="contact-page container">
            <div className="contact-info">
              <Reveal duration={1000} triggerOnce>>
                <h1 className="contact-title">{getSubjectTitle(subject)}</h1>
                <p className="contact-subtitle">
                    Estamos prontos para transformar o seu projeto em realidade.
                    Preencha o formulário abaixo e entraremos em contacto consigo.
                </p>

                <div className="contact-details">
                    <div className="contact-item">
                        <FaPhone className="icon" />
                        <p>+351 912 345 678</p>
                    </div>
                    <div className="contact-item">
                        <FaEnvelope className="icon" />
                        <p>info@elevatehomes.pt</p>
                    </div>
                    <div className="contact-item">
                        <FaMapMarkerAlt className="icon" />
                        <p>
                            Rua de Exemplo, 123 <br />
                            1234-567 Lisboa, Portugal
                        </p>
                    </div>

                </div>
                                </Reveal>

            </div>

            <div className="contact-form-container">
            <Fade triggerOnce>
                <form 
                    className="contact-form"
                    action="https://formspree.io/f/seu-id-do-formulario"
                    method="POST"
                >
                    {/* Campo oculto para o assunto */}
                    <input type="hidden" name="Assunto" value={getSubjectTitle(subject)} />
                    
                    <div className="form-group">
                        <label htmlFor="name">Nome completo</label>
                        <input type="text" id="name" name="name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Telefone</label>
                        <input type="tel" id="phone" name="phone" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Mensagem</label>
                        <textarea id="message" name="message" rows="5" required></textarea>
                    </div>
                    <button type="submit" className="submit-button">
                        Enviar mensagem
                    </button>
                </form>
                </Fade>
            </div>
        </div>
    );
};

export default Contact;