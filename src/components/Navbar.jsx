import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { number: '01', name: 'Home', id: 'home' },
  { number: '02', name: 'Work', id: 'work' },
  { number: '03', name: 'Services', id: 'services' },
  { number: '04', name: 'Contact', id: 'contact' },
  { number: '05', name: 'Book a Shoot', id: 'book-shoot' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  /* ============================================================
     SCROLL DETECTION
  ============================================================ */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /* ============================================================
     NAVIGATION
  ============================================================ */

  const handleNavigation = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }

    setIsOpen(false);
  };

  /* ============================================================
     MOBILE MENU
  ============================================================ */

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      {/* =========================================================
          MAIN NAVBAR
      ========================================================== */}

      <motion.nav
        initial={{
          y: -100,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`
          fixed
          top-4
          left-4
          right-4
          md:left-8
          md:right-8
          lg:left-10
          lg:right-10

          z-[9999]

          rounded-full
          overflow-hidden

          transition-all
          duration-500

          ${
            scrolled
              ? `
                bg-[#050505]/95
                backdrop-blur-2xl
                py-3
                shadow-[0_15px_50px_rgba(0,0,0,0.65)]
              `
              : `
                bg-black/55
                backdrop-blur-xl
                py-4
              `
          }
        `}
      >

        {/* =======================================================
            GOLD NAVBAR BORDER
        ======================================================== */}

        <div className="absolute inset-0 rounded-full pointer-events-none overflow-hidden">

          {/* Outer gold border */}
          <div
            className="
              absolute
              inset-0
              rounded-full
              border
              border-[#D4AF37]/35
            "
          />

          {/* Inner gold border */}
          <div
            className="
              absolute
              inset-[1px]
              rounded-full
              border
              border-[#FFD700]/10
            "
          />

          {/* Moving highlight */}
          <motion.div
            className="
              absolute
              top-0
              left-0

              h-[1px]
              w-32

              bg-gradient-to-r
              from-transparent
              via-[#FFD700]
              to-transparent

              shadow-[0_0_12px_#FFD700]
            "
            animate={{
              x: ['-150px', 'calc(100vw + 150px)'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

        </div>

        {/* =======================================================
            NAVBAR CONTENT
        ======================================================== */}

        <div
          className="
            relative
            z-10

            max-w-7xl
            mx-auto

            px-5
            sm:px-7
            md:px-8
            lg:px-10

            flex
            items-center
            justify-between

            gap-6
          "
        >

          {/* =====================================================
              LOGO
          ====================================================== */}

          <button
            type="button"
            onClick={() => handleNavigation('home')}
            className="
              shrink-0
              flex
              items-center

              cursor-pointer

              bg-transparent
              border-none
              p-0

              group
            "
          >
            <span
              className="
                font-serif
                font-bold

                text-base
                sm:text-lg
                md:text-xl

                tracking-[0.14em]

                text-white
                whitespace-nowrap

                transition-all
                duration-300

                group-hover:drop-shadow-[0_0_10px_rgba(255,215,0,0.55)]
              "
            >
              RP{' '}

              <span className="text-[#FFD700]">
                VISUAL STUDIOS
              </span>
            </span>
          </button>

          {/* =====================================================
              DESKTOP NAVIGATION
          ====================================================== */}

          <div
            className="
              hidden
              lg:flex

              items-center
              justify-center

              gap-5
              xl:gap-7

              flex-1
            "
          >

            {navLinks
              .filter((link) => link.id !== 'book-shoot')
              .map((link) => (

                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavigation(link.id)}
                  className="
                    group
                    relative

                    flex
                    items-center
                    gap-2

                    py-2

                    bg-transparent
                    border-none

                    cursor-pointer
                  "
                >

                  {/* Number */}

                  <span
                    className="
                      font-mono
                      text-[8px]
                      tracking-wider

                      text-[#FFD700]/55

                      group-hover:text-[#FFD700]

                      transition-colors
                      duration-300
                    "
                  >
                    {link.number}
                  </span>

                  {/* Name */}

                  <span
                    className="
                      font-sans
                      text-[10px]

                      uppercase
                      tracking-[0.2em]

                      text-zinc-400

                      group-hover:text-white

                      transition-colors
                      duration-300
                    "
                  >
                    {link.name}
                  </span>

                  {/* Gold underline */}

                  <span
                    className="
                      absolute
                      bottom-0
                      left-0

                      w-full
                      h-[1px]

                      bg-gradient-to-r
                      from-transparent
                      via-[#FFD700]
                      to-transparent

                      scale-x-0
                      group-hover:scale-x-100

                      origin-center

                      transition-transform
                      duration-500
                    "
                  />

                </button>

              ))}

          </div>

          {/* =====================================================
              BOOK A SHOOT
          ====================================================== */}

          <div className="hidden lg:flex shrink-0">

            <button
              type="button"
              onClick={() => handleNavigation('book-shoot')}
              className="
                group

                relative
                overflow-hidden

                flex
                items-center
                justify-center
                gap-3

                min-w-[165px]

                px-6
                py-3

                rounded-md

                border
                border-[#D4AF37]/80

                bg-gradient-to-r
                from-[#D4AF37]/10
                via-[#FFD700]/15
                to-[#D4AF37]/10

                text-[#F5E6B8]

                font-sans
                text-[10px]
                font-semibold

                uppercase
                tracking-[0.22em]

                shadow-[0_0_20px_rgba(212,175,55,0.08)]

                transition-all
                duration-500

                hover:border-[#FFD700]
                hover:bg-[#FFD700]
                hover:text-black

                hover:shadow-[0_0_30px_rgba(255,215,0,0.35)]

                cursor-pointer
              "
            >

              {/* Inner square border */}

              <span
                className="
                  absolute
                  inset-[3px]

                  rounded-[4px]

                  border
                  border-[#FFD700]/20

                  pointer-events-none
                "
              />

              {/* Shimmer */}

              <span
                className="
                  absolute
                  inset-0

                  -translate-x-full

                  bg-gradient-to-r
                  from-transparent
                  via-white/25
                  to-transparent

                  skew-x-[-20deg]

                  group-hover:translate-x-full

                  transition-transform
                  duration-1000
                "
              />

              {/* Text */}

              <span className="relative z-10 whitespace-nowrap">
                Book a Shoot
              </span>

              {/* Arrow */}

              <ArrowUpRight
                className="
                  relative
                  z-10

                  w-4
                  h-4

                  transition-transform
                  duration-500

                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                  group-hover:rotate-45
                "
              />

            </button>

          </div>

          {/* =====================================================
              MOBILE MENU BUTTON
          ====================================================== */}

          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            className="
              lg:hidden

              p-2

              text-zinc-400
              hover:text-[#FFD700]

              transition-colors
              duration-300

              cursor-pointer
            "
          >

            {isOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6" />
            )}

          </button>

        </div>

      </motion.nav>

      {/* =========================================================
          MOBILE MENU
      ========================================================== */}

      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}

            transition={{
              duration: 0.35,
            }}

            className="
              fixed
              inset-0

              z-[9998]

              bg-[#050505]/98
              backdrop-blur-2xl

              lg:hidden

              flex
              flex-col
              justify-center
              items-center
            "
          >

            {/* Mobile frame */}

            <div
              className="
                absolute
                inset-4

                rounded-[2rem]

                border
                border-[#D4AF37]/25

                pointer-events-none
              "
            />

            {/* Top-left corner */}

            <div
              className="
                absolute
                top-8
                left-8

                w-16
                h-16

                border-t
                border-l

                border-[#FFD700]/30

                rounded-tl-xl

                pointer-events-none
              "
            />

            {/* Bottom-right corner */}

            <div
              className="
                absolute
                bottom-8
                right-8

                w-16
                h-16

                border-b
                border-r

                border-[#FFD700]/30

                rounded-br-xl

                pointer-events-none
              "
            />

            {/* =================================================
                MOBILE NAVIGATION
            ================================================== */}

            <div
              className="
                relative
                z-10

                flex
                flex-col
                items-center

                gap-7

                text-center
              "
            >

              {navLinks.map((link, index) => (

                <motion.button
                  key={link.id}
                  type="button"

                  initial={{
                    y: 25,
                    opacity: 0,
                  }}

                  animate={{
                    y: 0,
                    opacity: 1,
                  }}

                  exit={{
                    y: 25,
                    opacity: 0,
                  }}

                  transition={{
                    delay: index * 0.07,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}

                  onClick={() => handleNavigation(link.id)}

                  className={`
                    group

                    flex
                    items-center
                    gap-4

                    cursor-pointer

                    transition-all
                    duration-300

                    ${
                      link.id === 'book-shoot'
                        ? `
                          mt-2

                          min-w-[210px]

                          px-7
                          py-4

                          justify-center

                          rounded-md

                          border
                          border-[#D4AF37]/80

                          bg-gradient-to-r
                          from-[#D4AF37]/10
                          via-[#FFD700]/15
                          to-[#D4AF37]/10

                          text-[#F5E6B8]

                          shadow-[0_0_20px_rgba(212,175,55,0.08)]

                          hover:bg-[#FFD700]
                          hover:text-black

                          hover:shadow-[0_0_30px_rgba(255,215,0,0.35)]
                        `
                        : `
                          bg-transparent
                          border-none

                          text-zinc-300

                          hover:text-[#FFD700]
                        `
                    }
                  `}
                >

                  {/* Number */}

                  <span
                    className="
                      font-mono
                      text-[10px]

                      text-[#FFD700]/50

                      group-hover:text-[#FFD700]

                      transition-colors
                    "
                  >
                    {link.number}
                  </span>

                  {/* Name */}

                  <span
                    className="
                      font-display
                      font-bold

                      text-2xl

                      uppercase
                      tracking-[0.15em]
                    "
                  >
                    {link.name}
                  </span>

                  {/* Arrow */}

                  {link.id === 'book-shoot' && (
                    <ArrowUpRight
                      className="
                        w-4
                        h-4

                        transition-transform
                        duration-500

                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                        group-hover:rotate-45
                      "
                    />
                  )}

                </motion.button>

              ))}

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}