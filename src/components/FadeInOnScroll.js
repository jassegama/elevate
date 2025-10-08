import React, { useRef, useEffect, useState } from 'react';

const FadeInOnScroll = ({ children }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      // Invertemos a visibilidade quando o elemento entra na viewport
      entries.forEach(entry => setVisible(entry.isIntersecting));
    });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Adicionamos 'display: contents' para que o container não afete o layout de grid.
  return (
    <div
      className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
      ref={domRef}
      style={{ display: 'contents' }}
    >
      {children}
    </div>
  );
};

export default FadeInOnScroll;