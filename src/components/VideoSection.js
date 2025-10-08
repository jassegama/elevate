import React from 'react';
import { Fade } from 'react-awesome-reveal';
import '../styles/Projects.css';

const VideoSection = () => {
    return (
        <Fade triggerOnce>
            <section className="video-section container">
                <div className="video-wrapper">
                    <iframe
                        src="https://www.youtube.com/embed/54SwA-tuh6Y?si=mZ9BZGCV46U7clKG"
                        title="Projeto em destaque"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                </div>
            </section>
        </Fade>
    );
};

export default VideoSection;