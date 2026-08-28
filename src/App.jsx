import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import WelcomeIntro from './components/WelcomeIntro';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import BookShoot from './components/BookShoot';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [showWelcome, setShowWelcome] = useState(true);

  /* ============================================================
     SERVICE SELECTION
  ============================================================ */

  const handleSelectService = (serviceName) => {
    setSelectedService(serviceName);
  };

  const handleResetService = () => {
    setSelectedService('');
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-zinc-100 font-sans antialiased overflow-x-hidden">

      {/* ============================================================
          4 SECOND CINEMATIC WELCOME INTRO
      ============================================================ */}

      {showWelcome && (
        <WelcomeIntro
          onComplete={() => setShowWelcome(false)}
        />
      )}

      {/* ============================================================
          MAIN WEBSITE
      ============================================================ */}

      <div
        className={`relative min-h-screen transition-opacity duration-1000 ${
          showWelcome
            ? 'opacity-0'
            : 'opacity-100'
        }`}
      >

        {/* ========================================================
            BACKGROUND GRID
        ======================================================== */}

        <div
          className="
            absolute
            inset-0
            pointer-events-none
            z-[1]
            bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)]
            bg-[size:4rem_4rem]
            [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]
          "
        />

        {/* ========================================================
            NAVBAR
        ======================================================== */}

        <Navbar />

        {/* ========================================================
            HERO SECTION
        ======================================================== */}

        <Hero />

        {/* ========================================================
            PHILOSOPHY SECTION
        ======================================================== */}

        <Intro />

        {/* ========================================================
            SERVICES SECTION
        ======================================================== */}

        <Services
          onSelectService={handleSelectService}
        />

        {/* ========================================================
            PORTFOLIO SECTION
        ======================================================== */}

        <Portfolio />

        {/* ========================================================
            BOOK A SHOOT
        ======================================================== */}

        <BookShoot
          preselectedService={selectedService}
          onResetService={handleResetService}
        />

        {/* ========================================================
            CONTACT SECTION
        ======================================================== */}

        <Contact />

        {/* ========================================================
            FOOTER
        ======================================================== */}

        <Footer />

      </div>
    </div>
  );
}