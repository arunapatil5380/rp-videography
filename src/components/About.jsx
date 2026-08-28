import React from 'react';
import { motion } from 'framer-motion';
import aboutImg from '../assets/about_studio.jpg';

const stats = [
  { val: '50+', label: 'Sessions Completed' },
  { val: '30+', label: 'Brands Partnered' },
  { val: '100+', label: 'Visual Stories Told' },
];

const philosophy = [
  {
    number: '01',
    title: 'AUTHENTICITY',
    description:
      'We believe the most powerful visuals come from real emotions, genuine moments, and stories that feel natural rather than staged.',
  },
  {
    number: '02',
    title: 'CREATIVE VISION',
    description:
      'Every shoot is approached with a unique visual direction. We focus on composition, lighting, movement, and detail to create imagery with character.',
  },
  {
    number: '03',
    title: 'STORYTELLING',
    description:
      'A photograph captures a moment. A film captures an emotion. We combine both to create visual stories that people remember.',
  },
  {
    number: '04',
    title: 'QUALITY',
    description:
      'From the first frame to the final edit, we focus on detail, cinematic presentation, refined color, and consistent visual quality.',
  },
];

export default function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const textVariants = {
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
      id="about"
      className="
        relative
        bg-[#050505]
        overflow-hidden
        border-b
        border-zinc-900/40
      "
    >

      {/* =========================================================
          AMBIENT GOLD LIGHT
      ========================================================== */}

      <div
        className="
          absolute
          top-[5%]
          left-[-180px]
          w-[500px]
          h-[500px]
          bg-[#FFD700]/[0.025]
          rounded-full
          blur-[140px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          top-[55%]
          right-[-180px]
          w-[500px]
          h-[500px]
          bg-[#D4AF37]/[0.02]
          rounded-full
          blur-[140px]
          pointer-events-none
        "
      />

      {/* =========================================================
          ABOUT CONTENT
      ========================================================== */}

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          md:px-12
          relative
          z-10
          py-28
          md:py-40
        "
      >

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-16
            items-center
          "
        >

          {/* =====================================================
              LEFT — ABOUT TEXT
          ====================================================== */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-100px',
            }}
            className="space-y-8"
          >

            {/* HEADER */}

            <motion.div variants={textVariants}>

              <span
                className="
                  font-sans
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-[#FFD700]
                  font-bold
                  block
                  mb-4
                "
              >
                CREATIVE STUDIO
              </span>

              <h2
                className="
                  font-display
                  text-4xl
                  md:text-5xl
                  font-black
                  text-white
                  uppercase
                  tracking-tight
                  leading-tight
                "
              >
                CRAFTING VISUALS
                <br />
                WITH PURPOSE.
              </h2>

            </motion.div>


            {/* DESCRIPTION */}

            <motion.div
              variants={textVariants}
              className="
                space-y-5
                text-zinc-300
                text-sm
                md:text-base
                font-light
                leading-relaxed
                tracking-wide
              "
            >

              <p>
                Founded in 2026,{' '}
                <strong className="text-white">
                  RP Videography
                </strong>{' '}
                is a photography and videography creative house
                dedicated to turning real moments and ideas into
                powerful visual stories.
              </p>


              <h4
                className="
                  font-display
                  text-white
                  uppercase
                  tracking-widest
                  text-sm
                  pt-2
                  font-bold
                "
              >
                Photographer & Videographer Focus
              </h4>

              <p className="text-zinc-400">
                From weddings and celebrations to automotive,
                commercial, and brand shoots, we combine cinematic
                camera work, thoughtful composition, creative
                lighting, and refined editing to create visuals
                that stand apart.
              </p>


              <h4
                className="
                  font-display
                  text-white
                  uppercase
                  tracking-widest
                  text-sm
                  pt-2
                  font-bold
                "
              >
                Our Creative Approach
              </h4>

              <p className="text-zinc-400">
                We don't believe every story should look the same.
                Each project is approached with its own mood,
                visual language, and creative direction so the
                final result feels personal, authentic, and
                memorable.
              </p>

            </motion.div>


            {/* =================================================
                STATISTICS
            ================================================== */}

            <motion.div
              variants={textVariants}
              className="
                grid
                grid-cols-3
                gap-6
                pt-6
                border-t
                border-zinc-900/60
              "
            >

              {stats.map((stat, index) => (

                <div
                  key={index}
                  className="space-y-2"
                >

                  <div
                    className="
                      font-display
                      text-2xl
                      md:text-4xl
                      font-black
                      text-[#FFD700]
                      leading-none
                    "
                  >
                    {stat.val}
                  </div>

                  <div
                    className="
                      font-sans
                      text-[10px]
                      md:text-xs
                      uppercase
                      tracking-wider
                      text-zinc-500
                      font-medium
                    "
                  >
                    {stat.label}
                  </div>

                </div>

              ))}

            </motion.div>

          </motion.div>


          {/* =====================================================
              RIGHT — ABOUT IMAGE
          ====================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              margin: '-100px',
            }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >

            {/* IMAGE */}

            <div
              className="
                relative
                rounded-2xl
                overflow-hidden
                aspect-[4/3]
                bg-zinc-950
                border
                border-[#D4AF37]/30
                shadow-2xl
                group
              "
            >

              <img
                src={aboutImg}
                alt="RP Videography Creative Team"
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  group-hover:scale-105
                  brightness-[0.7]
                  group-hover:brightness-[0.85]
                "
                loading="lazy"
              />

              {/* IMAGE OVERLAY */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/80
                  via-transparent
                  to-transparent
                  pointer-events-none
                "
              />

              {/* MOVING GOLD LINE */}

              <motion.div
                className="
                  absolute
                  top-0
                  left-0
                  h-[2px]
                  w-32
                  bg-gradient-to-r
                  from-transparent
                  via-[#FFD700]
                  to-transparent
                  shadow-[0_0_15px_#FFD700]
                "
                animate={{
                  x: ['-130px', '600px'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* INNER GOLD FRAME */}

              <div
                className="
                  absolute
                  inset-3
                  rounded-xl
                  border
                  border-[#FFD700]/10
                  pointer-events-none
                "
              />

            </div>


            {/* CORNER DECORATIONS */}

            <div
              className="
                absolute
                -bottom-4
                -right-4
                w-32
                h-32
                border-b-2
                border-r-2
                border-[#FFD700]/30
                rounded-br-2xl
                pointer-events-none
              "
            />

            <div
              className="
                absolute
                -top-4
                -left-4
                w-32
                h-32
                border-t-2
                border-l-2
                border-[#FFD700]/30
                rounded-tl-2xl
                pointer-events-none
              "
            />

          </motion.div>

        </div>

      </div>


      {/* =========================================================
          DIVIDER
      ========================================================== */}

      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div
          className="
            h-[1px]
            bg-gradient-to-r
            from-transparent
            via-[#D4AF37]/40
            to-transparent
          "
        />

      </div>


      {/* =========================================================
          OUR PHILOSOPHY
          
          IMPORTANT:
          scroll-mt-[130px] prevents the fixed navbar from
          covering this section when #philosophy is opened.
      ========================================================== */}

      <section
        id="philosophy"
        className="
          relative
          scroll-mt-[130px]
          max-w-7xl
          mx-auto
          px-6
          md:px-12
          py-28
          md:py-36
        "
      >

        {/* =====================================================
            PHILOSOPHY HEADER
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: '-100px',
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="max-w-3xl mb-16"
        >

          <span
            className="
              font-sans
              text-[10px]
              uppercase
              tracking-[0.35em]
              text-[#FFD700]
              font-bold
              block
              mb-4
            "
          >
            WHAT WE BELIEVE
          </span>

          <h2
            className="
              font-display
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-black
              text-white
              uppercase
              tracking-tight
              leading-none
            "
          >
            OUR{' '}
            <span className="text-[#FFD700]">
              PHILOSOPHY.
            </span>
          </h2>

          <p
            className="
              mt-6
              max-w-2xl
              text-zinc-500
              text-sm
              md:text-base
              font-light
              leading-relaxed
              tracking-wide
            "
          >
            We don't simply capture images. We create visual
            experiences built around emotion, authenticity,
            creativity, and purpose.
          </p>

        </motion.div>


        {/* =====================================================
            PHILOSOPHY CARDS
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-5
          "
        >

          {philosophy.map((item, index) => (

            <motion.div
              key={item.number}
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: '-80px',
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-[#D4AF37]/15
                bg-zinc-950/70
                p-7
                md:p-9
                transition-all
                duration-500
                hover:border-[#FFD700]/50
                hover:bg-[#FFD700]/[0.025]
              "
            >

              {/* MOVING GOLD LINE */}

              <motion.div
                className="
                  absolute
                  top-0
                  left-0
                  h-[2px]
                  w-24
                  bg-gradient-to-r
                  from-transparent
                  via-[#FFD700]
                  to-transparent
                  opacity-60
                  group-hover:opacity-100
                "
                animate={{
                  x: ['-100px', '600px'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: index * 0.5,
                }}
              />


              {/* NUMBER */}

              <div
                className="
                  font-display
                  text-4xl
                  md:text-5xl
                  font-black
                  text-[#FFD700]/20
                  group-hover:text-[#FFD700]/50
                  transition-colors
                  duration-500
                  mb-7
                "
              >
                {item.number}
              </div>


              {/* TITLE */}

              <h3
                className="
                  font-display
                  text-lg
                  md:text-xl
                  font-bold
                  text-white
                  uppercase
                  tracking-[0.18em]
                  mb-4
                  group-hover:text-[#FFD700]
                  transition-colors
                  duration-300
                "
              >
                {item.title}
              </h3>


              {/* DESCRIPTION */}

              <p
                className="
                  text-zinc-500
                  group-hover:text-zinc-400
                  text-sm
                  md:text-base
                  font-light
                  leading-relaxed
                  tracking-wide
                  transition-colors
                  duration-300
                "
              >
                {item.description}
              </p>


              {/* CORNER */}

              <div
                className="
                  absolute
                  bottom-0
                  right-0
                  w-16
                  h-16
                  border-b
                  border-r
                  border-[#FFD700]/20
                  rounded-br-2xl
                  group-hover:border-[#FFD700]/60
                  transition-colors
                  duration-500
                "
              />

            </motion.div>

          ))}

        </div>


        {/* =====================================================
            FINAL PHILOSOPHY STATEMENT
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
          className="
            relative
            mt-20
            py-12
            md:py-16
            px-6
            md:px-12
            text-center
            rounded-2xl
            border
            border-[#D4AF37]/15
            bg-gradient-to-b
            from-[#FFD700]/[0.025]
            to-transparent
            overflow-hidden
          "
        >

          {/* GOLD GLOW */}

          <div
            className="
              absolute
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-72
              h-72
              bg-[#FFD700]/[0.035]
              rounded-full
              blur-[100px]
              pointer-events-none
            "
          />

          <div className="relative z-10">

            <span
              className="
                text-[#FFD700]
                text-2xl
                md:text-3xl
                font-serif
              "
            >
              “
            </span>

            <p
              className="
                max-w-3xl
                mx-auto
                text-white
                text-lg
                md:text-2xl
                font-light
                leading-relaxed
                tracking-wide
              "
            >
              Every frame should have a reason to exist,
              every story should have something to feel,
              and every moment should be worth remembering.
            </p>

            <div
              className="
                mt-7
                text-[#FFD700]
                text-[9px]
                uppercase
                tracking-[0.35em]
                font-bold
              "
            >
              RP VIDEOGRAPHY
            </div>

          </div>

        </motion.div>

      </section>

    </section>
  );
}