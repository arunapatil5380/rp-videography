import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WelcomeIntro({ onComplete }) {
  const [show, setShow] = useState(true);
  const [focusLocked, setFocusLocked] = useState(false);

  useEffect(() => {
    const focusTimer = setTimeout(() => {
      setFocusLocked(true);
    }, 2000);

    const introTimer = setTimeout(() => {
      setShow(false);

      const completeTimer = setTimeout(() => {
        onComplete();
      }, 900);

      return () => clearTimeout(completeTimer);
    }, 4000);

    return () => {
      clearTimeout(focusTimer);
      clearTimeout(introTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[99999] overflow-hidden bg-[#020202]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.035,
          }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
        >

          {/* =====================================================
              BACKGROUND
          ===================================================== */}

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#201805_0%,#0b0904_30%,#020202_75%)]" />

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              h-[650px]
              w-[650px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#9b741c]/10
              blur-[150px]
            "
            animate={{
              scale: [1, 1.18, 1],
              opacity: [0.2, 0.42, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* =====================================================
              OUTER FRAME
          ===================================================== */}

          <motion.div
            className="
              absolute
              inset-[12px]
              border-[2px]
              border-[#9b741c]
              shadow-[0_0_18px_rgba(155,116,28,0.25)]
              pointer-events-none
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />

          {/* INNER BORDER */}

          <motion.div
            className="
              absolute
              inset-[24px]
              border
              border-[#6f5315]
              shadow-[inset_0_0_12px_rgba(155,116,28,0.1)]
              pointer-events-none
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
          />

          {/* =====================================================
              GOLDEN TOP SHINE
          ===================================================== */}

          <motion.div
            className="
              absolute
              left-[12px]
              top-[12px]
              z-30
              h-[3px]
              w-[240px]
              bg-gradient-to-r
              from-transparent
              via-[#f4d675]
              to-transparent
              shadow-[0_0_12px_rgba(212,175,55,0.9)]
            "
            animate={{
              x: [0, 1200, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4,
              ease: 'linear',
              repeat: Infinity,
            }}
          />

          {/* =====================================================
              TOP LEFT CORNER
          ===================================================== */}

          <motion.div
            className="
              absolute
              left-[12px]
              top-[12px]
              h-[110px]
              w-[110px]
              z-20
            "
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
            }}
          >
            <div
              className="
                absolute
                left-0
                top-0
                h-[4px]
                w-[110px]
                bg-gradient-to-r
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
                shadow-[0_0_8px_rgba(155,116,28,0.5)]
              "
            />

            <div
              className="
                absolute
                left-0
                top-0
                h-[110px]
                w-[4px]
                bg-gradient-to-b
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
                shadow-[0_0_8px_rgba(155,116,28,0.5)]
              "
            />

            <div
              className="
                absolute
                left-[18px]
                top-[18px]
                h-[52px]
                w-[52px]
                rotate-45
                border-[2px]
                border-[#9b741c]
                shadow-[0_0_8px_rgba(155,116,28,0.35)]
              "
            />

            <div
              className="
                absolute
                left-[31px]
                top-[31px]
                h-[26px]
                w-[26px]
                rotate-45
                border
                border-[#c9a227]
              "
            />

            <div
              className="
                absolute
                left-[16px]
                top-[78px]
                h-[2px]
                w-[40px]
                rotate-[-45deg]
                bg-[#9b741c]
              "
            />
          </motion.div>

          {/* =====================================================
              TOP RIGHT CORNER
          ===================================================== */}

          <motion.div
            className="
              absolute
              right-[12px]
              top-[12px]
              h-[110px]
              w-[110px]
              z-20
            "
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.35,
            }}
          >
            <div
              className="
                absolute
                right-0
                top-0
                h-[4px]
                w-[110px]
                bg-gradient-to-l
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
                shadow-[0_0_8px_rgba(155,116,28,0.5)]
              "
            />

            <div
              className="
                absolute
                right-0
                top-0
                h-[110px]
                w-[4px]
                bg-gradient-to-b
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
                shadow-[0_0_8px_rgba(155,116,28,0.5)]
              "
            />

            <div
              className="
                absolute
                right-[18px]
                top-[18px]
                h-[52px]
                w-[52px]
                rotate-45
                border-[2px]
                border-[#9b741c]
                shadow-[0_0_8px_rgba(155,116,28,0.35)]
              "
            />

            <div
              className="
                absolute
                right-[31px]
                top-[31px]
                h-[26px]
                w-[26px]
                rotate-45
                border
                border-[#c9a227]
              "
            />

            <div
              className="
                absolute
                right-[16px]
                top-[78px]
                h-[2px]
                w-[40px]
                rotate-[45deg]
                bg-[#9b741c]
              "
            />
          </motion.div>

          {/* =====================================================
              BOTTOM LEFT CORNER
          ===================================================== */}

          <motion.div
            className="
              absolute
              bottom-[12px]
              left-[12px]
              h-[110px]
              w-[110px]
              z-20
            "
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.5,
            }}
          >
            <div
              className="
                absolute
                bottom-0
                left-0
                h-[4px]
                w-[110px]
                bg-gradient-to-r
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
              "
            />

            <div
              className="
                absolute
                bottom-0
                left-0
                h-[110px]
                w-[4px]
                bg-gradient-to-t
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
              "
            />

            <div
              className="
                absolute
                bottom-[18px]
                left-[18px]
                h-[52px]
                w-[52px]
                rotate-45
                border-[2px]
                border-[#9b741c]
                shadow-[0_0_8px_rgba(155,116,28,0.35)]
              "
            />

            <div
              className="
                absolute
                bottom-[31px]
                left-[31px]
                h-[26px]
                w-[26px]
                rotate-45
                border
                border-[#c9a227]
              "
            />

            <div
              className="
                absolute
                bottom-[78px]
                left-[16px]
                h-[2px]
                w-[40px]
                rotate-[45deg]
                bg-[#9b741c]
              "
            />
          </motion.div>

          {/* =====================================================
              BOTTOM RIGHT CORNER
          ===================================================== */}

          <motion.div
            className="
              absolute
              bottom-[12px]
              right-[12px]
              h-[110px]
              w-[110px]
              z-20
            "
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.65,
            }}
          >
            <div
              className="
                absolute
                bottom-0
                right-0
                h-[4px]
                w-[110px]
                bg-gradient-to-l
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
              "
            />

            <div
              className="
                absolute
                bottom-0
                right-0
                h-[110px]
                w-[4px]
                bg-gradient-to-t
                from-[#c9a227]
                via-[#8b6914]
                to-transparent
              "
            />

            <div
              className="
                absolute
                bottom-[18px]
                right-[18px]
                h-[52px]
                w-[52px]
                rotate-45
                border-[2px]
                border-[#9b741c]
                shadow-[0_0_8px_rgba(155,116,28,0.35)]
              "
            />

            <div
              className="
                absolute
                bottom-[31px]
                right-[31px]
                h-[26px]
                w-[26px]
                rotate-45
                border
                border-[#c9a227]
              "
            />

            <div
              className="
                absolute
                bottom-[78px]
                right-[16px]
                h-[2px]
                w-[40px]
                rotate-[-45deg]
                bg-[#9b741c]
              "
            />
          </motion.div>

          {/* =====================================================
              CAMERA APERTURE
          ===================================================== */}

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              h-[620px]
              w-[620px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              border
              border-[#8b6914]/20
            "
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {[...Array(10)].map((_, index) => (
              <div
                key={index}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[290px]
                  w-[75px]
                  -translate-x-1/2
                  -translate-y-1/2
                  origin-bottom
                  border-l
                  border-r
                  border-[#9b741c]/15
                "
                style={{
                  transform: `
                    translate(-50%, -50%)
                    rotate(${index * 36}deg)
                  `,
                }}
              />
            ))}
          </motion.div>

          {/* =====================================================
              FOCUS RING
          ===================================================== */}

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              z-10
              h-[300px]
              w-[300px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              border
              border-[#9b741c]/50
              shadow-[0_0_20px_rgba(155,116,28,0.12)]
            "
            initial={{
              scale: 1.3,
              opacity: 0,
            }}
            animate={{
              scale: focusLocked
                ? 1
                : [1.3, 1.05, 1.25],
              opacity: focusLocked
                ? 0.8
                : [0.2, 0.75, 0.25],
            }}
            transition={{
              duration: focusLocked ? 0.5 : 1.2,
              repeat: focusLocked ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* =====================================================
              FOCUS CORNERS
          ===================================================== */}

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              z-20
              h-[220px]
              w-[220px]
              -translate-x-1/2
              -translate-y-1/2
            "
            animate={{
              scale: focusLocked
                ? 1
                : [0.95, 1.08, 0.95],
            }}
            transition={{
              duration: 1.2,
              repeat: focusLocked ? 0 : Infinity,
            }}
          >
            <div className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-[#9b741c]" />

            <div className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-[#9b741c]" />

            <div className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[#9b741c]" />

            <div className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-[#9b741c]" />
          </motion.div>

          {/* =====================================================
              CENTRAL LENS
          ===================================================== */}

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              h-[245px]
              w-[245px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              border-[2px]
              border-[#8b6914]
              bg-[radial-gradient(circle_at_35%_25%,#3a2c10,#151108_42%,#000_78%)]
              shadow-[0_0_80px_rgba(155,116,28,0.2)]
            "
            initial={{
              scale: 0.75,
              opacity: 0,
            }}
            animate={{
              scale: focusLocked
                ? [1, 1.025, 1]
                : 1,
              opacity: 1,
            }}
            transition={{
              duration: 1.2,
              delay: 0.3,
              repeat: focusLocked ? Infinity : 0,
            }}
          >

            {/* Lens reflection */}

            <motion.div
              className="
                absolute
                left-[18%]
                top-[17%]
                h-[60px]
                w-[125px]
                rotate-[-35deg]
                rounded-full
                bg-[#d4af37]/10
                blur-xl
              "
              animate={{
                opacity: [0.1, 0.35, 0.1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />

            {/* Inner aperture */}

            <motion.div
              className="
                absolute
                left-1/2
                top-1/2
                h-[95px]
                w-[95px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                border-[2px]
                border-[#9b741c]
                bg-black
                shadow-[0_0_35px_rgba(155,116,28,0.25)]
              "
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
              }}
            />
          </motion.div>

          {/* =====================================================
              MAIN BRAND CONTENT
          ===================================================== */}

          <div className="relative z-50 flex min-h-screen items-center justify-center px-6 text-center">

            <div>

              {/* WELCOME TO */}

              <motion.div
                initial={{
                  opacity: 0,
                  letterSpacing: '0em',
                }}
                animate={{
                  opacity: 1,
                  letterSpacing: '0.65em',
                }}
                transition={{
                  duration: 1.1,
                  delay: 0.85,
                }}
                className="
                  mb-4
                  pl-[0.65em]
                  text-[9px]
                  uppercase
                  text-[#b89a4a]/80
                  sm:text-[11px]
                "
              >
                Welcome to
              </motion.div>

              {/* =================================================
                  MAIN BRAND
              ================================================= */}

              <div className="relative overflow-hidden">

                <motion.h1
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 1.3,
                    delay: 1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="
                    relative
                    whitespace-nowrap
                    font-serif
                    text-3xl
                    font-light
                    italic
                    tracking-[0.08em]
                    text-white
                    drop-shadow-[0_5px_35px_rgba(0,0,0,1)]
                    sm:text-4xl
                    md:text-5xl
                  "
                >
                  riteshpowar_videography
                </motion.h1>

                {/* GOLDEN LIGHT SWEEP */}

                <motion.div
                  className="
                    pointer-events-none
                    absolute
                    inset-y-[-20%]
                    -left-[40%]
                    w-[18%]
                    rotate-[15deg]
                    bg-gradient-to-r
                    from-transparent
                    via-[#fff1a8]
                    to-transparent
                    blur-[6px]
                  "
                  initial={{
                    x: '-100%',
                    opacity: 0,
                  }}
                  animate={{
                    x: '650%',
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.3,
                    delay: 2.05,
                    ease: 'easeInOut',
                  }}
                />

              </div>

              {/* =================================================
                  GOLD DIVIDER
              ================================================= */}

              <div className="mx-auto mt-7 flex items-center justify-center gap-4">

                <motion.div
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: 65,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 1.7,
                  }}
                  className="
                    h-[2px]
                    bg-gradient-to-r
                    from-transparent
                    to-[#9b741c]
                  "
                />

                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0,
                    rotate: 45,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 45,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 1.8,
                  }}
                  className="
                    h-3
                    w-3
                    border-[2px]
                    border-[#9b741c]
                    bg-[#6f5315]/20
                    shadow-[0_0_10px_rgba(155,116,28,0.4)]
                  "
                />

                <motion.div
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: 65,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 1.7,
                  }}
                  className="
                    h-[2px]
                    bg-gradient-to-l
                    from-transparent
                    to-[#9b741c]
                  "
                />

              </div>

            </div>
          </div>

          {/* =====================================================
              SECOND BRAND
              BOTTOM CENTER — OUTSIDE THE CIRCLE
          ===================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 2.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              absolute
              left-1/2
              top-[calc(50%+145px)]
              z-50
              -translate-x-1/2
              whitespace-nowrap
              font-serif
              text-[14px]
              font-light
              italic
              tracking-[0.04em]
              text-white/90
              drop-shadow-[0_3px_15px_rgba(0,0,0,1)]
              sm:text-base
            "
          >
            riteshpowar_videography
          </motion.div>

          {/* =====================================================
              CAMERA HUD
          ===================================================== */}

          <div className="absolute inset-[48px] z-40 pointer-events-none">

            {/* TOP LEFT */}

            <motion.div
              initial={{
                opacity: 0,
                x: -15,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.7,
              }}
              className="
                absolute
                left-0
                top-0
                flex
                items-center
                gap-4
                font-mono
                text-[8px]
                tracking-[0.2em]
                text-white/25
                sm:text-[10px]
              "
            >

              <span className="flex items-center gap-2">

                <motion.span
                  className="
                    h-[5px]
                    w-[5px]
                    rounded-full
                    bg-red-600
                    shadow-[0_0_5px_rgba(220,38,38,0.7)]
                  "
                  animate={{
                    opacity: [1, 0.25, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                />

                REC

              </span>

              <span>24 FPS</span>

            </motion.div>

            {/* TOP RIGHT */}

            <motion.div
              initial={{
                opacity: 0,
                x: 15,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.8,
              }}
              className="
                absolute
                right-0
                top-0
                font-mono
                text-[8px]
                tracking-[0.2em]
                text-white/25
                sm:text-[10px]
              "
            >
              00:00:03:12
            </motion.div>

            {/* BOTTOM LEFT */}

            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1,
              }}
              className="
                absolute
                bottom-0
                left-0
                font-mono
                text-[8px]
                tracking-[0.2em]
                text-white/25
                sm:text-[10px]
              "
            >
              4K CINEMA
            </motion.div>

            {/* BOTTOM RIGHT */}

            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1.1,
              }}
              className="
                absolute
                bottom-0
                right-0
                font-mono
                text-[8px]
                tracking-[0.2em]
                text-white/25
                sm:text-[10px]
              "
            >
              FRAME 001
            </motion.div>

          </div>

          {/* =====================================================
              BOTTOM PROGRESS
          ===================================================== */}

          <div
            className="
              absolute
              bottom-12
              left-1/2
              z-50
              w-[230px]
              -translate-x-1/2
            "
          >

            <div
              className="
                mb-3
                flex
                justify-between
                font-serif
                text-[8px]
                uppercase
                tracking-[0.3em]
                text-[#9b741c]
              "
            >
              <span>EST. 2026</span>
              <span>VISUAL STUDIO</span>
            </div>

            <div
              className="
                relative
                h-[2px]
                w-full
                bg-[#6f5315]/30
              "
            >

              <motion.div
                className="
                  absolute
                  left-0
                  top-0
                  h-[2px]
                  bg-gradient-to-r
                  from-[#6f5315]
                  via-[#d4af37]
                  to-[#6f5315]
                  shadow-[0_0_8px_rgba(155,116,28,0.6)]
                "
                initial={{
                  width: '0%',
                }}
                animate={{
                  width: '100%',
                }}
                transition={{
                  duration: 4,
                  ease: 'linear',
                }}
              />

            </div>

          </div>

          {/* =====================================================
              CINEMATIC VIGNETTE
          ===================================================== */}

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-[radial-gradient(circle,transparent_25%,rgba(0,0,0,0.78)_100%)]
            "
          />

        </motion.div>
      )}
    </AnimatePresence>
  );
}