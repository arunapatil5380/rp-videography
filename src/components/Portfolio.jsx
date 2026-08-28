import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectViewer from './ProjectViewer';
import { projects } from '../data/projects';

/* ============================================================
   GOLD SPARKLE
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
        y: 100,
        scale: 0.4,
      }}
      animate={{
        opacity: [0, 0.8, 0],
        y: [100, -220],
        scale: [0.4, scale, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <div className="relative w-4 h-4">

        {/* Vertical */}
        <div
          className="
            absolute
            left-1/2
            top-0
            -translate-x-1/2
            w-[1px]
            h-full
            bg-gradient-to-b
            from-transparent
            via-[#FFD700]
            to-transparent
          "
        />

        {/* Horizontal */}
        <div
          className="
            absolute
            top-1/2
            left-0
            -translate-y-1/2
            h-[1px]
            w-full
            bg-gradient-to-r
            from-transparent
            via-[#FFD700]
            to-transparent
          "
        />

        {/* Glow */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-1
            h-1
            rounded-full
            bg-[#FFD700]
            shadow-[0_0_12px_4px_rgba(255,215,0,0.6)]
          "
        />

      </div>
    </motion.div>
  );
};


/* ============================================================
   MEDIA COUNT
============================================================ */

const getMediaCount = (project) => {
  const photos = project.photos?.length || 0;
  const videos = project.videos?.length || 0;

  return photos + videos;
};


/* ============================================================
   MEDIA TYPE
============================================================ */

const getMediaType = (project) => {

  if (
    project.coverType === 'album' ||
    project.album
  ) {
    return 'ALBUM';
  }

  const photos = project.photos?.length || 0;
  const videos = project.videos?.length || 0;

  if (
    project.coverType === 'video' ||
    videos > 0
  ) {
    if (photos > 0 && videos > 0) {
      return 'ALBUM';
    }

    return 'VIDEO';
  }

  return 'PHOTO';
};


/* ============================================================
   PORTFOLIO
============================================================ */

export default function Portfolio() {

  const [activeProject, setActiveProject] = useState(null);

  /* ============================================================
     OPEN PROJECT
  ============================================================ */

  const openProject = (project) => {
    setActiveProject(project);
  };

  /* ============================================================
     CLOSE PROJECT
  ============================================================ */

  const closeProject = () => {
    setActiveProject(null);
  };

  return (
    <section
      id="work"
      className="
        relative
        py-20
        md:py-28
        bg-[#050505]
        overflow-hidden
        border-b
        border-[#D4AF37]/10
      "
    >

      {/* ========================================================
          AMBIENT GOLD LIGHT
      ======================================================== */}

      <div
        className="
          absolute
          right-0
          top-0
          w-[450px]
          h-[450px]
          bg-[#FFD700]/[0.025]
          rounded-full
          blur-[130px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          left-0
          bottom-0
          w-[400px]
          h-[400px]
          bg-[#D4AF37]/[0.02]
          rounded-full
          blur-[120px]
          pointer-events-none
        "
      />


      {/* ========================================================
          GOLD SPARKLES
      ======================================================== */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <GoldSparkle
          className="bottom-[0%] left-[12%]"
          delay={0}
          duration={5.5}
          scale={0.7}
        />

        <GoldSparkle
          className="bottom-[10%] left-[32%]"
          delay={1.8}
          duration={6}
          scale={0.45}
        />

        <GoldSparkle
          className="bottom-[5%] right-[25%]"
          delay={2.5}
          duration={5}
          scale={0.8}
        />

        <GoldSparkle
          className="bottom-[15%] right-[8%]"
          delay={0.8}
          duration={5.8}
          scale={0.5}
        />

      </div>


      {/* ========================================================
          MAIN CONTENT
      ======================================================== */}

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          md:px-12
          relative
          z-10
        "
      >

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="mb-14">

          <span
            className="
              font-sans
              text-[10px]
              uppercase
              tracking-[0.3em]
              text-[#D4AF37]
              font-bold
              block
              mb-3
            "
          >
            COMPLETED SHOOTS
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
            "
          >
            OUR WORK
          </h2>

          <p
            className="
              mt-4
              max-w-xl
              font-sans
              text-sm
              md:text-base
              text-zinc-500
              font-light
              leading-relaxed
            "
          >
            A collection of cinematic stories, photographs,
            brand campaigns and visual experiences.
          </p>

        </div>


        {/* ======================================================
            PROJECT GRID
        ====================================================== */}

        <motion.div
          layout
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
            md:gap-7
          "
        >

          <AnimatePresence mode="popLayout">

            {projects.map((project, index) => {

              /* ==================================================
                 CARD SIZE
              ================================================== */

              const isLarge =
                index % 4 === 0 ||
                index % 4 === 3;

              const cardSpan = isLarge
                ? `
                  lg:col-span-2
                  aspect-[4/3]
                  sm:aspect-[16/10]
                `
                : `
                  aspect-[4/5]
                  sm:aspect-[3/4]
                `;


              /* ==================================================
                 MEDIA
              ================================================== */

              const mediaType = getMediaType(project);
              const mediaCount = getMediaCount(project);


              /* ==================================================
                 COVER VIDEO
              ================================================== */

              const hasCoverVideo =
                project.coverType === 'video' &&
                Boolean(project.coverVideo);


              /* ==================================================
                 ALBUM
              ================================================== */

              const isAlbum =
                project.coverType === 'album' ||
                Boolean(project.album);


              /* ==================================================
                 COVER IMAGE
              ================================================== */

              const hasCoverImage =
                Boolean(project.coverImage);


              return (

                <motion.div
                  key={project.id}
                  layout

                  initial={{
                    opacity: 0,
                    scale: 0.96,
                    y: 15,
                  }}

                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    y: 15,
                  }}

                  transition={{
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  }}

                  onClick={() => openProject(project)}

                  className={`
                    group
                    relative
                    overflow-hidden
                    rounded-2xl
                    cursor-pointer
                    bg-zinc-950
                    border
                    border-[#D4AF37]/20
                    hover:border-[#FFD700]/70
                    shadow-xl
                    hover:shadow-[0_0_30px_rgba(255,215,0,0.14)]
                    transition-all
                    duration-500
                    ${cardSpan}
                  `}
                >

                  {/* =================================================
                      MEDIA CONTAINER
                  ================================================== */}

                  <div className="relative w-full h-full overflow-hidden">


                    {/* =================================================
                        ALBUM COVER
                    ================================================== */}

                    {isAlbum && hasCoverImage ? (

                      <img
                        src={project.coverImage}
                        alt={`${project.title} album cover`}
                        loading="lazy"
                        className="
                          absolute
                          inset-0
                          w-full
                          h-full
                          object-cover
                          transition-transform
                          duration-[1.2s]
                          ease-out
                          group-hover:scale-105
                          brightness-[0.72]
                          group-hover:brightness-[0.95]
                        "
                      />

                    ) : hasCoverVideo ? (

                      /* =================================================
                         VIDEO COVER
                      ================================================= */

                      <video
                        src={project.coverVideo}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="
                          absolute
                          inset-0
                          w-full
                          h-full
                          object-cover
                          transition-transform
                          duration-[1.2s]
                          ease-out
                          group-hover:scale-105
                          brightness-[0.70]
                          group-hover:brightness-[0.90]
                        "
                      />

                    ) : hasCoverImage ? (

                      /* =================================================
                         PHOTO COVER
                      ================================================= */

                      <img
                        src={project.coverImage}
                        alt={`${project.title} cover`}
                        loading="lazy"
                        className="
                          absolute
                          inset-0
                          w-full
                          h-full
                          object-cover
                          transition-transform
                          duration-[1.2s]
                          ease-out
                          group-hover:scale-105
                          brightness-[0.70]
                          group-hover:brightness-[0.90]
                        "
                      />

                    ) : isAlbum ? (

                      /* =================================================
                         ALBUM FALLBACK
                      ================================================= */

                      <div
                        className="
                          absolute
                          inset-0
                          flex
                          items-center
                          justify-center
                          bg-gradient-to-br
                          from-[#18150a]
                          via-[#090909]
                          to-black
                        "
                      >

                        <div
                          className="
                            absolute
                            top-1/2
                            left-1/2
                            -translate-x-1/2
                            -translate-y-1/2
                            w-64
                            h-64
                            rounded-full
                            bg-[#FFD700]/[0.07]
                            blur-[80px]
                          "
                        />

                        <div
                          className="
                            relative
                            w-36
                            h-44
                            md:w-44
                            md:h-52
                            border
                            border-[#D4AF37]/60
                            bg-black/60
                            shadow-[0_0_35px_rgba(255,215,0,0.10)]
                            flex
                            flex-col
                            items-center
                            justify-center
                          "
                        >

                          <div
                            className="
                              absolute
                              inset-2
                              border
                              border-[#D4AF37]/20
                            "
                          />

                          <div
                            className="
                              text-[#FFD700]
                              text-4xl
                              md:text-5xl
                              mb-4
                            "
                          >
                            ◈
                          </div>

                          <span
                            className="
                              text-[#D4AF37]
                              text-[8px]
                              md:text-[9px]
                              tracking-[0.3em]
                              uppercase
                              font-bold
                              text-center
                            "
                          >
                            RP VISUAL STORIES
                          </span>

                          <span
                            className="
                              text-white
                              text-[10px]
                              md:text-xs
                              tracking-[0.15em]
                              uppercase
                              mt-3
                            "
                          >
                            PHOTO ALBUM
                          </span>

                        </div>

                      </div>

                    ) : (

                      /* =================================================
                         FALLBACK
                      ================================================== */

                      <div
                        className="
                          absolute
                          inset-0
                          flex
                          items-center
                          justify-center
                          bg-gradient-to-br
                          from-zinc-950
                          via-zinc-900
                          to-black
                        "
                      >

                        <span
                          className="
                            text-[#FFD700]/30
                            text-xs
                            uppercase
                            tracking-[0.3em]
                          "
                        >
                          RP VISUAL STORIES
                        </span>

                      </div>

                    )}


                    {/* =================================================
                        CINEMATIC OVERLAY
                    ================================================== */}

                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black
                        via-black/30
                        to-transparent
                        opacity-80
                        group-hover:opacity-90
                        transition-opacity
                        duration-500
                        z-[1]
                      "
                    />


                    {/* =================================================
                        TOP SHADOW
                    ================================================== */}

                    <div
                      className="
                        absolute
                        inset-x-0
                        top-0
                        h-24
                        bg-gradient-to-b
                        from-black/40
                        to-transparent
                        pointer-events-none
                        z-[1]
                      "
                    />


                    {/* =================================================
                        MOVING GOLD BORDER
                    ================================================== */}

                    <div
                      className="
                        absolute
                        inset-0
                        rounded-2xl
                        pointer-events-none
                        z-20
                        border-2
                        border-transparent
                        bg-[linear-gradient(#050505,#050505)_padding-box,linear-gradient(90deg,transparent,#FFD700,#FFF3A0,#FFD700,transparent)_border-box]
                        bg-[length:100%_100%,300%_100%]
                        animate-[goldBorder_4s_linear_infinite]
                        opacity-80
                        group-hover:opacity-100
                      "
                    />


                    {/* =================================================
                        INNER GOLD LINE
                    ================================================== */}

                    <div
                      className="
                        absolute
                        inset-[5px]
                        rounded-[13px]
                        border
                        border-[#FFD700]/20
                        group-hover:border-[#FFD700]/60
                        transition-all
                        duration-500
                        pointer-events-none
                        z-20
                      "
                    />


                    {/* =================================================
                        GOLD CORNER TOP LEFT
                    ================================================== */}

                    <div
                      className="
                        absolute
                        top-0
                        left-0
                        w-[55px]
                        h-[2px]
                        bg-[#FFD700]/60
                        group-hover:bg-[#FFD700]
                        group-hover:w-[90px]
                        transition-all
                        duration-500
                        z-30
                      "
                    />

                    <div
                      className="
                        absolute
                        top-0
                        left-0
                        w-[2px]
                        h-[55px]
                        bg-[#FFD700]/60
                        group-hover:bg-[#FFD700]
                        group-hover:h-[90px]
                        transition-all
                        duration-500
                        z-30
                      "
                    />


                    {/* =================================================
                        GOLD CORNER BOTTOM RIGHT
                    ================================================== */}

                    <div
                      className="
                        absolute
                        bottom-0
                        right-0
                        w-[55px]
                        h-[2px]
                        bg-[#FFD700]/40
                        group-hover:bg-[#FFD700]
                        group-hover:w-[90px]
                        transition-all
                        duration-500
                        z-30
                      "
                    />

                    <div
                      className="
                        absolute
                        bottom-0
                        right-0
                        w-[2px]
                        h-[55px]
                        bg-[#FFD700]/40
                        group-hover:bg-[#FFD700]
                        group-hover:h-[90px]
                        transition-all
                        duration-500
                        z-30
                      "
                    />


                    {/* =================================================
                        MEDIA TYPE BADGE
                    ================================================== */}

                    <div
                      className="
                        absolute
                        top-5
                        right-5
                        z-30
                      "
                    >

                      {mediaType === 'VIDEO' && (

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                            px-3
                            py-1.5
                            rounded-full
                            bg-black/60
                            backdrop-blur-md
                            border
                            border-[#FFD700]/50
                            text-[#FFD700]
                            font-sans
                            text-[9px]
                            font-bold
                            tracking-[0.18em]
                          "
                        >

                          <span className="text-[10px]">
                            ▶
                          </span>

                          VIDEO

                        </div>

                      )}


                      {mediaType === 'ALBUM' && (

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                            px-3
                            py-1.5
                            rounded-full
                            bg-black/70
                            backdrop-blur-md
                            border
                            border-[#FFD700]/60
                            text-[#FFD700]
                            font-sans
                            text-[9px]
                            font-bold
                            tracking-[0.18em]
                            shadow-[0_0_15px_rgba(255,215,0,0.18)]
                          "
                        >

                          <span className="text-[11px]">
                            ▣
                          </span>

                          ALBUM

                        </div>

                      )}


                      {mediaType === 'PHOTO' && (

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                            px-3
                            py-1.5
                            rounded-full
                            bg-black/60
                            backdrop-blur-md
                            border
                            border-[#FFD700]/50
                            text-[#FFD700]
                            font-sans
                            text-[9px]
                            font-bold
                            tracking-[0.18em]
                          "
                        >
                          PHOTO
                        </div>

                      )}

                    </div>


                    {/* =================================================
                        ACHIEVEMENT BADGE
                    ================================================== */}

                    {project.achievement && (

                      <motion.div
                        initial={{
                          opacity: 0,
                          y: -8,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.6,
                          delay: 0.25,
                        }}
                        className="
                          absolute
                          top-5
                          left-5
                          z-30
                          max-w-[75%]
                        "
                      >

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                            px-3
                            py-2
                            rounded-full
                            bg-black/75
                            backdrop-blur-md
                            border
                            border-[#FFD700]/70
                            text-[#FFD700]
                            font-sans
                            text-[9px]
                            md:text-[10px]
                            font-bold
                            uppercase
                            tracking-[0.12em]
                            shadow-[0_0_20px_rgba(255,215,0,0.20)]
                          "
                        >

                          <span className="text-sm">
                            🥈
                          </span>

                          <span>
                            {project.achievement}
                          </span>

                        </div>

                      </motion.div>

                    )}


                    {/* =================================================
                        VIDEO PLAY BUTTON
                    ================================================== */}

                    {hasCoverVideo && (

                      <div
                        className="
                          absolute
                          top-1/2
                          left-1/2
                          -translate-x-1/2
                          -translate-y-1/2
                          z-30
                          w-14
                          h-14
                          md:w-16
                          md:h-16
                          rounded-full
                          border
                          border-[#FFD700]/60
                          bg-black/40
                          backdrop-blur-sm
                          flex
                          items-center
                          justify-center
                          text-[#FFD700]
                          opacity-70
                          group-hover:opacity-100
                          group-hover:scale-110
                          transition-all
                          duration-500
                          shadow-[0_0_25px_rgba(255,215,0,0.18)]
                        "
                      >

                        <span className="text-lg md:text-xl ml-1">
                          ▶
                        </span>

                      </div>

                    )}


                    {/* =================================================
                        ALBUM OPEN BUTTON
                    ================================================== */}

                    {isAlbum && (

                      <div
                        className="
                          absolute
                          top-1/2
                          left-1/2
                          -translate-x-1/2
                          -translate-y-1/2
                          z-30
                          px-5
                          py-2.5
                          rounded-full
                          border
                          border-[#FFD700]/60
                          bg-black/60
                          backdrop-blur-md
                          text-[#FFD700]
                          text-[9px]
                          uppercase
                          tracking-[0.25em]
                          font-bold
                          opacity-0
                          group-hover:opacity-100
                          transition-all
                          duration-500
                          shadow-[0_0_20px_rgba(255,215,0,0.15)]
                        "
                      >
                        Open Album
                      </div>

                    )}


                    {/* =================================================
                        CARD CONTENT
                    ================================================== */}

                    <div
                      className="
                        absolute
                        bottom-0
                        left-0
                        right-0
                        p-6
                        md:p-8
                        z-30
                        translate-y-3
                        group-hover:translate-y-0
                        transition-transform
                        duration-500
                        ease-out
                      "
                    >

                      {/* META */}

                      <div
                        className="
                          flex
                          items-center
                          gap-3
                          mb-3
                        "
                      >

                        <span
                          className="
                            font-sans
                            text-[9px]
                            uppercase
                            tracking-[0.2em]
                            text-[#FFD700]
                            font-bold
                            bg-[#FFD700]/5
                            border
                            border-[#D4AF37]/30
                            px-2.5
                            py-0.5
                            rounded-full
                          "
                        >
                          {isAlbum
                            ? 'ALBUM'
                            : project.categories?.[0] || 'PROJECT'}
                        </span>

                        <span
                          className="
                            font-sans
                            text-[10px]
                            text-zinc-500
                            tracking-wider
                          "
                        >
                          {project.year}
                        </span>

                      </div>


                      {/* TITLE */}

                      <h3
                        className="
                          font-display
                          text-xl
                          md:text-2xl
                          font-bold
                          text-white
                          uppercase
                          tracking-wider
                          leading-none
                          mb-2
                          group-hover:text-[#FFD700]
                          transition-colors
                          duration-300
                        "
                      >
                        {project.title}
                      </h3>


                      {/* ACHIEVEMENT */}

                      {project.achievement && (

                        <div
                          className="
                            inline-flex
                            items-center
                            gap-2
                            mb-3
                            px-3
                            py-1.5
                            rounded-full
                            bg-[#FFD700]/10
                            border
                            border-[#FFD700]/50
                            text-[#FFD700]
                            text-[9px]
                            md:text-[10px]
                            font-bold
                            uppercase
                            tracking-[0.12em]
                            shadow-[0_0_15px_rgba(255,215,0,0.12)]
                          "
                        >

                          <span>
                            🥈
                          </span>

                          <span>
                            {project.achievement}
                          </span>

                        </div>

                      )}


                      {/* CLIENT */}

                      <p
                        className="
                          font-sans
                          text-xs
                          text-zinc-400
                          font-light
                          tracking-wide
                          mb-4
                        "
                      >
                        Brand: {project.client}
                      </p>


                      {/* MEDIA COUNT */}

                      {mediaCount > 0 && (

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                            mb-4
                            text-[10px]
                            uppercase
                            tracking-[0.18em]
                            text-zinc-500
                          "
                        >

                          <span className="text-[#FFD700]">
                            {mediaCount}
                          </span>

                          <span>
                            {mediaCount === 1
                              ? 'MEDIA ITEM'
                              : 'MEDIA ITEMS'}
                          </span>

                        </div>

                      )}


                      {/* VIEW ACTION */}

                      <div
                        className="
                          flex
                          items-center
                          gap-2
                          text-xs
                          text-[#FFD700]
                          font-medium
                          opacity-0
                          group-hover:opacity-100
                          transition-all
                          duration-500
                          delay-75
                        "
                      >

                        <span className="tracking-[0.12em]">
                          {isAlbum
                            ? 'VIEW ALBUM'
                            : 'VIEW SHOOT'}
                        </span>

                        <motion.span
                          animate={{
                            x: [0, 4, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        >
                          →
                        </motion.span>

                      </div>

                    </div>

                  </div>

                </motion.div>

              );

            })}

          </AnimatePresence>

        </motion.div>

      </div>


      {/* ========================================================
          PROJECT VIEWER
      ======================================================== */}

      <AnimatePresence>

        {activeProject && (

          <ProjectViewer
            key={activeProject.id}
            project={activeProject}
            onClose={closeProject}
          />

        )}

      </AnimatePresence>


      {/* ========================================================
          MOVING GOLD BORDER
      ======================================================== */}

      <style>
        {`
          @keyframes goldBorder {

            0% {
              background-position:
                0% 0%,
                0% 0%;
            }

            50% {
              background-position:
                0% 0%,
                100% 0%;
            }

            100% {
              background-position:
                0% 0%,
                200% 0%;
            }

          }
        `}
      </style>

    </section>
  );
}