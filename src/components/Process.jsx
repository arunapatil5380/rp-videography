import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'DISCOVER',
    desc: 'We sit down with you to study your brand identity, product highlights, project constraints, and target audience.',
  },
  {
    num: '02',
    title: 'CONCEPT',
    desc: 'Our creative team crafts the campaign boards, scripts, shot lists, and general creative direction for your review.',
  },
  {
    num: '03',
    title: 'CREATE',
    desc: 'Production day. We deploy professional cinema camera systems, customized lighting setups, and camera rigs to shoot.',
  },
  {
    num: '04',
    title: 'EDIT',
    desc: 'Post-production. We edit the footage, apply custom color grading, sound-design the tracks, and polish motion titles.',
  },
  {
    num: '05',
    title: 'DELIVER',
    desc: 'The final assets are exported in multiple resolutions and delivered in ultra-high quality, ready for distribution.',
  },
];

export default function Process() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const stepVariants = {
    hidden: { y: 30, opacity: 0 },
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
            HOW WE WORK
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            OUR CREATIVE PROCESS
          </h2>
        </div>

        {/* Process Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative"
        >
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              variants={stepVariants}
              className="relative p-6 rounded-xl bg-zinc-900/10 border border-zinc-900/50 flex flex-col justify-between h-full group hover:border-gold-500/20 transition-all duration-300"
            >
              {/* Connector line (only on desktop/tablet grid) */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 w-8 h-[1px] bg-gradient-to-r from-gold-500/30 to-transparent z-0 pointer-events-none" />
              )}

              <div>
                {/* Step Number */}
                <div className="font-display text-3xl font-black text-gold-400/40 mb-6 group-hover:text-gold-400 transition-colors duration-300">
                  {step.num}
                </div>

                {/* Step Title */}
                <h3 className="font-display text-sm font-bold text-white uppercase tracking-[0.2em] mb-4">
                  {step.title}
                </h3>
              </div>

              {/* Step Description */}
              <p className="font-sans text-zinc-400 text-xs font-light leading-relaxed tracking-wide mt-auto">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
