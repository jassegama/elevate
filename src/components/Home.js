import React from 'react';
import Hero from './Hero';
import About from './About';

import FadeInOnScroll from './FadeInOnScroll';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <FadeInOnScroll>
        <About />
      </FadeInOnScroll>
    </div>
  );
};

export default Home;