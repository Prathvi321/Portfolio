import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import TechnicalProwess from './components/TechnicalProwess';
import LeetCodeProfile from './components/LeetCodeProfile';
import CreativeCorner from './components/CreativeCorner';
import LeadershipCommunication from './components/LeadershipCommunication';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Gallery from './components/Gallery';
import { preloadPortfolioAssets } from './utils/preloadAssets';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const navigateTo = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    preloadPortfolioAssets();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'technical-prowess', 'leetcode', 'creative-corner', 'leadership-communication', 'contact'];
      let currentActive = 'home';
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.2 && rect.bottom >= window.innerHeight * 0.2) {
            currentActive = sections[i];
            break;
          }
        }
      }
      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div className="relative min-h-screen bg-black text-slate-100 font-inter antialiased selection:bg-blue-500/30 selection:text-white">
            <ParticleBackground />

            <div className="relative z-10">
              <Navbar navigateTo={navigateTo} activeSection={activeSection} />

              <main className="pt-20">
                <Home navigateTo={navigateTo} />
                <TechnicalProwess />
                <LeetCodeProfile />
                <CreativeCorner />
                <LeadershipCommunication />
                <Contact />
              </main>

              <Footer />
            </div>
          </div>
        } />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;