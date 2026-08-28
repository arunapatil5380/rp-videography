import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import ProjectViewer from './ProjectViewer';

// Asset Import
import featuredImg from '../assets/portfolio_commercial.jpg';
import brandImg from '../assets/portfolio_brand.jpg';
import fashionImg from '../assets/portfolio_fashion.jpg';

export default function FeaturedProject() {
  const [isOpen, setIsOpen] = useState(false);

  const featuredProjectData = {
    id: 'supercar-launch-featured',
    title: 'Velocita V8 Launch Film',
    category: 'FILMS',
    categoryLabel: 'Brand Film / Commercial',
    client: 'Velocita Automotive',
    image: featuredImg,
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sports-car-driving-fast-on-a-highway-40436-large.mp4',
    desc: 'The headlining campaign for the release of Velocita’s V8 luxury sports car. Our creative direction paired raw speed with natural landscapes. Shot entirely on anamorphic lenses over a three-day shoot on isolated coastal highways, the campaign consists of a 60-second broadcast commercial, cinematic social reels, and high-end automotive stills.',
    extraImages: [brandImg, fashionImg],
  };

  return (
    <section className="relative py-32 md:py-48 bg-[#050505] overflow-hidden border-b border-zinc-900/40">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <img
          src={featuredImg}
          alt="Featured Campaign — Velocita V8"
          className="w-full h-full object-cover object-center filter brightness-[0.35] scale-100 hover:scale-105 transition-transform duration-[8s]"
        />
        {/* Glow Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Label Tag */}
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-400 font-bold block mb-6">
            FEATURED PROJECT
          </span>

          {/* Project Title */}
          <h2 className="font-display text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-none mb-6">
            VELOCITA V8<br />
            LAUNCH FILM
          </h2>

          {/* Short Project Description */}
          <p className="font-sans text-zinc-300 text-sm md:text-base font-light leading-relaxed tracking-wide mb-10 max-w-lg">
            A premium launch film and editorial campaign capturing raw speed, high-end design, and atmospheric chromatography on the rugged coastal highway.
          </p>

          {/* Buttons: Launch Project Viewer */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-gold-500 hover:scale-105 hover:shadow-[0_0_20px_rgba(205,162,94,0.3)] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current text-black" />
              Watch Film
            </button>
            
            <button
              onClick={() => setIsOpen(true)}
              className="font-sans text-xs uppercase tracking-[0.25em] text-gold-300 hover:text-white transition-colors duration-300 cursor-pointer"
            >
              View Project →
            </button>
          </div>
        </motion.div>
      </div>

      {/* Project Viewer Modal */}
      <AnimatePresence>
        {isOpen && (
          <ProjectViewer
            project={featuredProjectData}
            onClose={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
