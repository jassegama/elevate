import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Services from './components/Services';
import Projects from './components/Projects';
import FAQ from './components/FAQ';
import Contacto from './components/Contact';
import CTA from './components/CTA'; // Importado
import './styles/App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contacto />} />
      </Routes>
      <CTA /> {/* O CTA é renderizado em todas as páginas */}
      <Footer />
    </Router>
  );
}

export default App;