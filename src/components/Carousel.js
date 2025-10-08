import React, { useState } from 'react';
import '../styles/Projects.css';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';

const Carousel = ({ images, onClose }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    return (
        <div className="carousel-overlay">
            <div className="carousel-content">
                <button className="close-button" onClick={onClose}>
                    <FaTimes />
                </button>
                <div className="carousel-container">
                    <img src={images[currentImageIndex]} alt={`Carousel Image ${currentImageIndex + 1}`} />
                    <button className="nav-button nav-left" onClick={prevImage}>
                        <FaChevronLeft />
                    </button>
                    <button className="nav-button nav-right" onClick={nextImage}>
                        <FaChevronRight />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Carousel;