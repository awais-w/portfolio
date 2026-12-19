import React from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import EducationSkills from './components/sections/EducationSkills';
import Contact from './components/sections/Contact';
import { profile } from './data/portfolioData';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Hero />
          <Projects />
          <About />
          <Experience />
          <EducationSkills />
          <Contact />
        </main>
        <footer className="border-t border-hairline py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted font-mono">
            <p>© {new Date().getFullYear()} {profile.name}. Crafted in London.</p>
            <div className="flex items-center gap-5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 hover:text-ink transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 hover:text-ink transition-colors"
              >
                GitHub
              </a>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 hover:text-ink transition-colors"
              >
                CV
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
