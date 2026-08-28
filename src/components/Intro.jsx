import React from 'react';
import { motion } from 'framer-motion';

export default function Intro() {
  return (
    <section className="relative py-28 md:py-40 bg-[#050505] overflow-hidden border-b border-zinc-900/40">
      {/* Background soft ambient lights */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-8"
        >
          {/* Label */}
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-500 font-bold bg-gold-950/30 px-4 py-1.5 rounded-full border border-gold-900/40">
            OUR PHILOSOPHY
          </span>

          {/* Heading */}
          <h2 className="font-display text-2xl md:text-5xl font-black text-white leading-tight tracking-tight uppercase max-w-4xl">
            We don't just capture moments.<br />
            <span className="text-gold-gradient">We create visual stories.</span>
          </h2>

          {/* Divider */}
          <div className="h-[1px] w-20 bg-gold-400/30 my-2" />

          {/* Paragraph */}
          <p className="font-sans text-zinc-400 text-base md:text-xl font-light leading-relaxed max-w-3xl tracking-wide">
            At RP Videography, we blend cinematic craftsmanship with strategic storytelling. We work alongside ambitious brands to transform visions into high-impact visual campaigns, capturing raw emotion, product details, and commercial narratives that linger in the minds of your audience.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
