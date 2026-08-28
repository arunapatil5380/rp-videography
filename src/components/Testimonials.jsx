import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Helena Vance',
    role: 'Creative Director',
    company: 'AURA Paris',
    quote: 'RP Videography captured the soul of our brand. The film they produced for our fragrance launch was nothing short of a cinematic masterpiece. Their attention to lighting, sound design, and micro-details is unmatched.',
  },
  {
    name: 'Marcus Sterling',
    role: 'VP of Marketing',
    company: 'Velocita Automotive',
    quote: 'Working with RP Videography on our V8 sports car commercial was seamless. From coordinating highway shoots with motion chase vehicles to final color grading, their level of professionalism and artistry exceeded all expectations.',
  },
  {
    name: 'Sarah Chen',
    role: 'Founder',
    company: 'Noir Couture',
    quote: 'Our brand campaign photoshoot required highly specific shadow play and geometric framing. RP Videography brought our mood boards to life with absolute precision. The engagement on our campaign has been our highest to date.',
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative py-28 md:py-40 bg-[#050505] overflow-hidden border-b border-zinc-900/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-400 font-bold block mb-4">
            REVIEWS
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            CLIENT TESTIMONIALS
          </h2>
        </div>

        {/* Testimonials Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="relative p-8 rounded-2xl bg-zinc-900/10 border border-zinc-900/60 flex flex-col justify-between"
            >
              {/* Quote Mark */}
              <div className="text-gold-500/20 mb-6">
                <Quote className="w-10 h-10 fill-current" />
              </div>

              {/* Quote Text */}
              <p className="font-sans text-zinc-300 text-sm md:text-base font-light italic leading-relaxed tracking-wide mb-8">
                "{t.quote}"
              </p>

              {/* Client Profile */}
              <div className="mt-auto">
                <div className="font-display text-sm font-bold text-white uppercase tracking-widest">
                  {t.name}
                </div>
                <div className="font-sans text-xs text-zinc-500 mt-1 flex items-center gap-1.5 font-medium">
                  <span>{t.role}</span>
                  <span>•</span>
                  <span className="text-gold-400">{t.company}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
