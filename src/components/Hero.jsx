import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import portraitImg from '../assets/about_studio.jpg';

const InstagramIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

/* ============================================================
   FLOATING GOLD PARTICLES
============================================================ */

const particles = Array.from({ length: 25 }).map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 10}s`,
  duration: `${8 + Math.random() * 10}s`,
  size: `${1 + Math.random() * 3}px`,
}));

export default function Hero() {
  const containerVariants = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: {
      y: 30,
      opacity: 0,
    },

    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="home"
      className="
        relative
        min-h-[88vh]
        lg:min-h-screen
        flex
        items-center
        justify-center
        overflow-hidden
        bg-black
        pt-24
        pb-8
        lg:pt-20
        lg:pb-8
      "
    >

      {/* ======================================================
          FLOATING GOLD PARTICLES
      ======================================================= */}

      <div className="particles-container pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      {/* ======================================================
          BACKGROUND
      ======================================================= */}

      <div
        className="
          absolute
          inset-0
          bg-radial-gradient
          from-zinc-950/20
          via-[#050505]
          to-black
          z-0
          pointer-events-none
        "
      />

      {/* Soft gold ambient glow */}

      <div
        className="
          absolute
          right-[5%]
          top-[15%]
          w-[450px]
          h-[450px]
          bg-[#FFD700]/[0.035]
          rounded-full
          blur-[130px]
          pointer-events-none
        "
      />

      {/* ======================================================
          MAIN CONTENT
      ======================================================= */}

      <div
        className="
          relative
          z-20
          max-w-7xl
          mx-auto
          px-6
          md:px-12
          w-full
          grid
          grid-cols-1
          lg:grid-cols-12
          gap-10
          lg:gap-12
          items-center
        "
      >

        {/* ====================================================
            LEFT COLUMN
        ===================================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="
            lg:col-span-7
            space-y-5
          "
        >

          {/* ==================================================
              EYEBROW
          =================================================== */}

          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2"
          >
            <span className="h-[1px] w-6 bg-cinema-red" />

            <span
              className="
                font-sans
                text-[10px]
                md:text-xs
                uppercase
                tracking-[0.25em]
                text-zinc-400
                font-semibold
                flex
                items-center
                gap-1.5
              "
            >
              Est. — Cinematic Visual Storytelling

              <span className="spark-dot" />
            </span>
          </motion.div>

          {/* ==================================================
              MAIN HEADING
          =================================================== */}

          <motion.h1
            variants={itemVariants}
            className="
              font-display
              text-4xl
              sm:text-6xl
              md:text-7xl
              font-black
              text-white
              leading-[1.05]
              tracking-tight
              uppercase
            "
          >

            <br />

            From{' '}

            <span className="text-white">“</span>

            <em
              className="
                font-serif
                font-light
                lowercase
                italic
                text-[#FFD700]
                drop-shadow-[0_0_10px_rgba(255,215,0,0.25)]
              "
            >
              real moments
            </em>

            <br />

            <span className="text-white">
              to{' '}
            </span>

            <em
              className="
                font-serif
                font-light
                lowercase
                italic
                text-[#E11D48]
                drop-shadow-[0_0_10px_rgba(225,29,72,0.25)]
              "
            >
              cinematic moments
            </em>

            <span className="text-white">
              ”
            </span>

          </motion.h1>

          {/* ==================================================
              DESCRIPTION
          =================================================== */}

          <motion.p
            variants={itemVariants}
            className="
              font-sans
              text-zinc-400
              text-sm
              md:text-base
              font-light
              leading-relaxed
              tracking-wide
              max-w-xl
            "
          >
            We capture real emotions, unforgettable moments, and meaningful
            details, turning them into cinematic stories that last forever.
          </motion.p>

          {/* ==================================================
              CTA BUTTONS
          =================================================== */}

          <motion.div
            variants={itemVariants}
            className="
              flex
              flex-wrap
              gap-3
              items-center
            "
          >

            {/* See Our Work */}

            <a
              href="#work"
              className="
                inline-flex
                items-center
                gap-2
                px-7
                py-3.5
                rounded-full
                bg-spark-yellow
                text-black
                font-sans
                text-xs
                font-bold
                uppercase
                tracking-[0.2em]
                transition-all
                duration-300
                hover:bg-white
                hover:shadow-[0_0_20px_rgba(255,213,0,0.4)]
                cursor-pointer
              "
            >
              See Our Work

              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Book a Shoot */}

            <a
              href="#book-shoot"
              className="
                inline-flex
                items-center
                gap-2
                px-7
                py-3.5
                rounded-full
                border
                border-cinema-red/35
                text-white
                font-sans
                text-xs
                font-bold
                uppercase
                tracking-[0.2em]
                transition-all
                duration-300
                hover:border-spark-yellow
                hover:text-spark-yellow
                hover:bg-white/5
                hover:shadow-[0_0_12px_rgba(255,213,0,0.15)]
                cursor-pointer
              "
            >
              Book a Shoot
            </a>

          </motion.div>

          {/* ==================================================
              INSTAGRAM
          =================================================== */}

          <motion.div
            variants={itemVariants}
            className="pt-1"
          >
            <a
              href="https://www.instagram.com/riteshpowar_videography?igsi=eGwwdXo5YXdiZTh6"
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                px-7
                py-3.5
                rounded-full
                border
                border-cinema-red/35
                text-white
                font-sans
                text-xs
                font-bold
                uppercase
                tracking-[0.2em]
                transition-all
                duration-300
                hover:border-spark-yellow
                hover:text-spark-yellow
                hover:bg-white/5
                hover:shadow-[0_0_12px_rgba(255,213,0,0.15)]
                cursor-pointer
              "
            >

              <InstagramIcon className="w-4 h-4 text-pink-500" />

              <span>
                @riteshpowar_videography
              </span>

            </a>
          </motion.div>

        </motion.div>

        {/* ====================================================
            RIGHT COLUMN — SQUARE GOLD IMAGE
        ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.5,
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            lg:col-span-5
            flex
            justify-center
            lg:justify-end
            relative
          "
        >

          {/* ==================================================
              AMBIENT GOLD/RED GLOW
          =================================================== */}

          <div
            className="
              absolute
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[520px]
              h-[520px]
              bg-[#FFD700]/[0.06]
              rounded-full
              blur-[120px]
              -z-10
              pointer-events-none
            "
          />

          {/* ==================================================
              SQUARE IMAGE FRAME
          =================================================== */}

          <div
            className="
              relative
              w-full
              max-w-[600px]
              aspect-square
              rounded-2xl
              overflow-hidden
              bg-zinc-950

              border-2
              border-[#D4AF37]

              shadow-[0_0_30px_rgba(212,175,55,0.15)]

              hover:border-[#FFD700]

              hover:shadow-[0_0_45px_rgba(255,215,0,0.25)]

              transition-all
              duration-500

              group
            "
          >

            {/* ==================================================
                INNER GOLD FRAME
            =================================================== */}

            <div
              className="
                absolute
                inset-3
                border
                border-[#FFD700]/40
                rounded-xl
                z-20
                pointer-events-none

                group-hover:border-[#FFD700]/80

                transition-colors
                duration-500
              "
            />

            {/* ==================================================
                TOP RIGHT GOLD CORNER
            =================================================== */}

            <div
              className="
                absolute
                top-0
                right-0
                w-32
                h-32
                z-30
                pointer-events-none
              "
            >

              {/* Horizontal line */}

              <div
                className="
                  absolute
                  top-5
                  right-5
                  w-24
                  h-[2px]
                  bg-gradient-to-l
                  from-[#FFD700]
                  via-[#D4AF37]
                  to-transparent
                  shadow-[0_0_8px_rgba(255,215,0,0.6)]
                "
              />

              {/* Vertical line */}

              <div
                className="
                  absolute
                  top-5
                  right-5
                  w-[2px]
                  h-24
                  bg-gradient-to-b
                  from-[#FFD700]
                  via-[#D4AF37]
                  to-transparent
                  shadow-[0_0_8px_rgba(255,215,0,0.6)]
                "
              />

              {/* Decorative diamond */}

              <div
                className="
                  absolute
                  top-[18px]
                  right-[18px]
                  w-3
                  h-3
                  rotate-45
                  border
                  border-[#FFD700]
                  bg-black
                  shadow-[0_0_12px_rgba(255,215,0,0.6)]
                "
              />

              {/* Small dot */}

              <div
                className="
                  absolute
                  top-[39px]
                  right-[39px]
                  w-1.5
                  h-1.5
                  rounded-full
                  bg-[#FFD700]
                  shadow-[0_0_8px_rgba(255,215,0,0.8)]
                "
              />

            </div>

            {/* ==================================================
                BOTTOM LEFT GOLD CORNER
            =================================================== */}

            <div
              className="
                absolute
                bottom-0
                left-0
                w-32
                h-32
                z-30
                pointer-events-none
              "
            >

              {/* Horizontal line */}

              <div
                className="
                  absolute
                  bottom-5
                  left-5
                  w-24
                  h-[2px]
                  bg-gradient-to-r
                  from-[#FFD700]
                  via-[#D4AF37]
                  to-transparent
                  shadow-[0_0_8px_rgba(255,215,0,0.6)]
                "
              />

              {/* Vertical line */}

              <div
                className="
                  absolute
                  bottom-5
                  left-5
                  w-[2px]
                  h-24
                  bg-gradient-to-t
                  from-[#FFD700]
                  via-[#D4AF37]
                  to-transparent
                  shadow-[0_0_8px_rgba(255,215,0,0.6)]
                "
              />

              {/* Decorative diamond */}

              <div
                className="
                  absolute
                  bottom-[18px]
                  left-[18px]
                  w-3
                  h-3
                  rotate-45
                  border
                  border-[#FFD700]
                  bg-black
                  shadow-[0_0_12px_rgba(255,215,0,0.6)]
                "
              />

              {/* Small dot */}

              <div
                className="
                  absolute
                  bottom-[39px]
                  left-[39px]
                  w-1.5
                  h-1.5
                  rounded-full
                  bg-[#FFD700]
                  shadow-[0_0_8px_rgba(255,215,0,0.8)]
                "
              />

            </div>

            {/* ==================================================
                IMAGE
            =================================================== */}

            <img
              src={portraitImg}
              alt="RP Visual Studios Cinematic Visual Studio"
              className="
                relative
                z-10
                w-full
                h-full
                object-cover

                filter
                brightness-[0.7]

                group-hover:brightness-[0.82]
                group-hover:scale-105

                transition-all
                duration-700

                pointer-events-none
              "
            />

            {/* ==================================================
                IMAGE DARK OVERLAY
            =================================================== */}

            <div
              className="
                absolute
                inset-0
                z-15
                bg-gradient-to-t
                from-black/80
                via-black/15
                to-transparent
                pointer-events-none
              "
            />

            {/* ==================================================
                IMAGE LABEL
            =================================================== */}

            <div
              className="
                absolute
                bottom-8
                left-8
                right-8

                bg-zinc-950/80
                backdrop-blur-md

                border
                border-[#D4AF37]/40

                p-4
                rounded-xl

                flex
                items-center
                justify-between

                z-40
              "
            >

              <div>

                <span
                  className="
                    font-sans
                    text-[8px]
                    uppercase
                    tracking-widest
                    text-[#D4AF37]
                    font-bold
                    block
                  "
                >
                  Behind the Lens
                </span>

                <span
                  className="
                    font-display
                    text-sm
                    font-bold
                    text-white
                    uppercase
                    tracking-wider
                  "
                >
                  RP VISUAL STUDIOS
                </span>

              </div>

              {/* ==================================================
                  PLAY BUTTON
              =================================================== */}

              <div
                className="
                  w-8
                  h-8
                  rounded-full

                  bg-[#D4AF37]/10

                  border
                  border-[#D4AF37]/50

                  flex
                  items-center
                  justify-center

                  text-[#FFD700]

                  group-hover:bg-[#FFD700]
                  group-hover:text-black
                  group-hover:border-[#FFD700]

                  transition-all
                  duration-300
                "
              >
                <Play className="w-4 h-4 fill-current" />
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}