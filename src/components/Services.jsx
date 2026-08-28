import React from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  Image,
  Package,
  Sparkles,
  Video,
  Film,
  Share2,
  Settings,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Camera,
    title: 'Photography',
    desc: 'Editorial portraiture, creative concepts, and fine-art framing tailored to convey personality and poise.',
  },
  {
    icon: Image,
    title: 'Brand Photography',
    desc: 'Lifestyle, campaign, and team photography that establishes a cohesive visual language for modern agencies.',
  },
  {
    icon: Package,
    title: 'Product Photography',
    desc: 'Premium product capture using obsidian slabs, condensation elements, and sharp macro studio setups.',
  },
  {
    icon: Sparkles,
    title: 'Event Photography',
    desc: 'Cinematic event frames capturing the scale, emotion, key speakers, and branding details of your gathering.',
  },
  {
    icon: Video,
    title: 'Brand Videography',
    desc: 'Cinematic, documentary-style brand films that communicate your core values, identity, and mission.',
  },
  {
    icon: Film,
    title: 'Commercial Videos',
    desc: 'High-impact promotional commercials and advertising visuals designed to capture attention.',
  },
  {
    icon: Share2,
    title: 'Social Media Reels',
    desc: 'Short-form content, beat-synced Instagram reels, and creative social assets designed for engagement.',
  },
  {
    icon: Settings,
    title: 'Custom Shoots',
    desc: 'Tailored packages combining photography, videography, art direction, and behind-the-scenes footage.',
  },
];

/* ============================================================
   UPWARD GOLD SPARKLE
============================================================ */

const GoldSparkle = ({
  className = '',
  delay = 0,
  duration = 5,
  scale = 1,
}) => {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      initial={{
        opacity: 0,
        y: 120,
        scale: 0.4,
      }}
      animate={{
        opacity: [0, 0.9, 0],
        y: [120, -260],
        scale: [0.4, scale, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <div className="relative w-5 h-5">

        {/* Vertical ray */}
        <div
          className="
            absolute left-1/2 top-0
            -translate-x-1/2
            w-[1px] h-full
            bg-gradient-to-b
            from-transparent
            via-[#FFD700]
            to-transparent
          "
        />

        {/* Horizontal ray */}
        <div
          className="
            absolute top-1/2 left-0
            -translate-y-1/2
            h-[1px] w-full
            bg-gradient-to-r
            from-transparent
            via-[#FFD700]
            to-transparent
          "
        />

        {/* Center glow */}
        <div
          className="
            absolute left-1/2 top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-1.5 h-1.5
            rounded-full
            bg-[#FFD700]
            shadow-[0_0_14px_5px_rgba(255,215,0,0.65)]
          "
        />
      </div>
    </motion.div>
  );
};

export default function Services({ onSelectService }) {

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: {
      y: 30,
      opacity: 0,
    },

    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="services"
      className="
        relative
        py-28 md:py-40
        bg-[#050505]
        overflow-hidden
        border-b border-[#D4AF37]/10
      "
    >

      {/* ======================================================
          AMBIENT LIGHT
      ======================================================= */}

      <div
        className="
          absolute right-0 bottom-0
          w-[500px] h-[500px]
          bg-[#FFD700]/5
          rounded-full
          blur-[140px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute left-0 top-0
          w-[400px] h-[400px]
          bg-[#D4AF37]/[0.025]
          rounded-full
          blur-[130px]
          pointer-events-none
        "
      />

      {/* ======================================================
          UPWARD MOVING SPARKLES
      ======================================================= */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <GoldSparkle
          className="bottom-[0%] left-[8%]"
          delay={0}
          duration={5}
          scale={0.8}
        />

        <GoldSparkle
          className="bottom-[10%] left-[20%]"
          delay={1.4}
          duration={5.5}
          scale={0.55}
        />

        <GoldSparkle
          className="bottom-[3%] left-[38%]"
          delay={2.8}
          duration={6}
          scale={0.7}
        />

        <GoldSparkle
          className="bottom-[15%] left-[55%]"
          delay={0.8}
          duration={5.2}
          scale={0.5}
        />

        <GoldSparkle
          className="bottom-[5%] right-[28%]"
          delay={2}
          duration={5.8}
          scale={0.9}
        />

        <GoldSparkle
          className="bottom-[0%] right-[12%]"
          delay={3.2}
          duration={5}
          scale={0.65}
        />

        <GoldSparkle
          className="bottom-[20%] right-[5%]"
          delay={4}
          duration={6}
          scale={0.45}
        />

      </div>

      {/* ======================================================
          MAIN CONTENT
      ======================================================= */}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* ====================================================
            HEADER
        ===================================================== */}

        <div
          className="
            flex flex-col
            md:flex-row
            md:items-end
            justify-between
            gap-8
            mb-20
          "
        >

          <div>

            <span
              className="
                font-sans
                text-[10px]
                uppercase
                tracking-[0.3em]
                text-[#D4AF37]
                font-bold
                block
                mb-4
              "
            >
              OUR SERVICES
            </span>

            <h2
              className="
                font-display
                text-4xl md:text-5xl
                font-black
                text-white
                uppercase
                tracking-tight
              "
            >
              SERVICES
            </h2>

          </div>

          {/* ==================================================
              CINEMATIC DESCRIPTION
          =================================================== */}

          <p
            className="
              font-serif
              text-zinc-300
              text-sm md:text-lg
              font-light
              leading-relaxed
              tracking-wide
              max-w-lg
            "
          >
            From the first frame to the final cut, we transform{' '}

            <span className="italic text-[#FFD700] font-normal">
              moments
            </span>{' '}

            into{' '}

            <span className="italic text-white font-normal">
              cinematic stories
            </span>{' '}

            worth remembering.
          </p>

        </div>

        {/* ====================================================
            SERVICES GRID
        ===================================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-50px',
          }}
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-6
          "
        >

          {services.map((svc, idx) => {

            const IconComponent = svc.icon;

            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="
                  group
                  relative
                  p-6
                  rounded-2xl
                  bg-[#090909]/80
                  border border-[#D4AF37]/30
                  backdrop-blur-sm
                  transition-all
                  duration-500
                  overflow-hidden
                  flex flex-col
                  justify-between

                  hover:bg-[#0d0d0d]
                  hover:border-[#FFD700]

                  hover:shadow-[0_0_25px_rgba(255,215,0,0.18),inset_0_0_20px_rgba(255,215,0,0.03)]
                "
              >

                {/* Gold hover glow */}

                <div
                  className="
                    absolute inset-0
                    rounded-2xl
                    pointer-events-none
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity duration-700
                    bg-gradient-to-br
                    from-[#FFD700]/10
                    via-transparent
                    to-[#B8860B]/5
                  "
                />

                {/* Inner border */}

                <div
                  className="
                    absolute inset-[1px]
                    rounded-2xl
                    border border-[#D4AF37]/10
                    group-hover:border-[#FFD700]/30
                    transition-colors duration-500
                    pointer-events-none
                  "
                />

                {/* Card content */}

                <div className="relative z-10">

                  {/* Icon */}

                  <div
                    className="
                      mb-6
                      relative
                      inline-flex
                      items-center
                      justify-center
                      w-10 h-10
                      rounded-xl
                      bg-[#080808]
                      border border-[#D4AF37]/40
                      text-[#D4AF37]

                      transition-all duration-500

                      group-hover:text-black
                      group-hover:bg-[#FFD700]
                      group-hover:border-[#FFD700]

                      group-hover:shadow-[0_0_15px_rgba(255,215,0,0.35)]
                    "
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>

                  {/* Title */}

                  <h3
                    className="
                      font-display
                      text-base
                      font-bold
                      text-white
                      uppercase
                      tracking-widest
                      mb-3
                      group-hover:text-[#FFD700]
                      transition-colors
                      duration-300
                    "
                  >
                    {svc.title}
                  </h3>

                  {/* Description */}

                  <p
                    className="
                      font-sans
                      text-zinc-400
                      text-xs
                      font-light
                      leading-relaxed
                      tracking-wide
                      mb-6
                    "
                  >
                    {svc.desc}
                  </p>

                </div>

                {/* ==================================================
                    BOOK BUTTON
                =================================================== */}

                <button
                  onClick={() => onSelectService(svc.title)}
                  className="
                    relative
                    z-10
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-1.5
                    py-2.5
                    rounded-lg

                    border border-[#D4AF37]/30
                    text-zinc-400

                    text-[10px]
                    uppercase
                    font-bold
                    tracking-wider

                    hover:border-[#FFD700]
                    hover:text-[#FFD700]
                    hover:bg-[#FFD700]/5

                    hover:shadow-[0_0_12px_rgba(255,215,0,0.12)]

                    transition-all
                    duration-300
                    cursor-pointer
                  "
                >
                  Book This Service

                  <ArrowRight
                    className="
                      w-3 h-3
                      group-hover:translate-x-1
                      transition-transform
                      duration-300
                    "
                  />
                </button>

              </motion.div>
            );
          })}

        </motion.div>

      </div>
    </section>
  );
}