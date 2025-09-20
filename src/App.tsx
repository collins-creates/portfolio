import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Awards from './components/Awards';
import Languages from './components/Languages';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Awards />
        <Languages />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container-width px-6 text-center">
          <p className="text-sm mb-2">
            © {new Date().getFullYear()} Collins Muguro Gicheru. All rights reserved.
          </p>
          <p className="text-xs text-gray-400">
            Designed and built with React, TypeScript, and TailwindCSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
