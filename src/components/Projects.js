import React, { useState } from 'react';
import '../styles/Projects.css';
import { Fade } from 'react-awesome-reveal';
import Carousel from './Carousel';
import VideoSection from './VideoSection'; 

import projeto1Img from '../assets/images/projeto1.jpg';
import projeto2Img from '../assets/images/projeto2.jpg';
import projeto3Img from '../assets/images/projeto3.jpg';

// Importe as imagens adicionais de cada projeto aqui
import projeto1Img2 from '../assets/images/projeto1-2.jpeg';
import projeto1Img3 from '../assets/images/projeto1-3.jpeg';
import projeto2Img2 from '../assets/images/projeto2-2.jpeg';
import projeto2Img3 from '../assets/images/projeto2-3.jpeg';
import projeto3Img2 from '../assets/images/projeto3-2.jpeg';
import projeto3Img3 from '../assets/images/projeto3-3.jpeg';

const projects = [
    {
        id: 1,
        image: projeto1Img,
        title: 'Moradia Familiar',
        subtitle: 'Bairro Tranquilo',
        status: 'in-progress',
        images: [projeto1Img, projeto1Img2, projeto1Img3]
    },
    {
        id: 2,
        image: projeto2Img,
        title: 'Apartamento Urbano',
        subtitle: 'Centro da Cidade',
        status: 'available',
        images: [projeto2Img, projeto2Img2, projeto2Img3]
    },
    {
        id: 3,
        image: projeto3Img,
        title: 'Complexo de Luxo',
        subtitle: 'Área Nobre',
        status: 'sold',
        images: [projeto3Img, projeto3Img2, projeto3Img3]
    },
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    const handleCardClick = (project) => {
        setSelectedProject(project);
    };

    const handleCloseCarousel = () => {
        setSelectedProject(null);
    };

    return (
        <div className="projects-page container">
            <Fade duration={1000} triggerOnce>
                <section className="intro">
                    <h2>Nossos Projetos</h2>
                    <p>
                        Conheça o nosso portfólio de casas de alta qualidade.
                        Cada projeto é planejado e executado com atenção aos detalhes e compromisso com a excelência.
                    </p>
                </section>
            </Fade>

            <VideoSection />

            <Fade cascade damping={0.1} triggerOnce>
                <section className="projects-grid">
                    {projects.map((project) => (
                        <div className="project-card" key={project.id} onClick={() => handleCardClick(project)}>
                            <img src={project.image} alt={project.title} />
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.subtitle}</p>
                                <span className={`status ${project.status}`}>{project.status === 'in-progress' ? 'Em progresso' : project.status === 'available' ? 'Disponível' : 'Vendido'}</span>
                            </div>
                        </div>
                    ))}
                </section>
            </Fade>

            {selectedProject && (
                <Carousel
                    images={selectedProject.images}
                    onClose={handleCloseCarousel}
                />
            )}
        </div>
    );
};

export default Projects;