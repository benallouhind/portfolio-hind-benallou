import React from 'react';
import { LanguageProvider } from './hooks/useLanguage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';

import ParticlesBackground from './components/ParticlesBackground';
import Stats from './components/Stats';
import Github from './sections/Github';

// Global Styles
import './styles/global.css';

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <ParticlesBackground />
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Github />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
