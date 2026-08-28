import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import Lightbox from './Lightbox';

export default function ProjectViewer({ project, onClose }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxImages, setLightboxImages] = useState([]);

  /* ============================================================
     BODY SCROLL + ESCAPE KEY
  ============================================================ */

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, lightboxIndex]);

  if (!project) return null;

  /* ============================================================
     MEDIA
  ============================================================ */

  const videos = project.videos || [];
  const photos = project.photos || [];

  const hasVideo = videos.length > 0;
  const hasPhotos = photos.length > 0;

  const hasAlbum =
    project.coverType === 'album' &&
    Boolean(project.album);

  /* ============================================================
     PHOTO LIGHTBOX
  ============================================================ */

  const openPhoto = (index) => {
    setLightboxImages(photos);
    setLightboxIndex(index);
  };

  const previousPhoto = () => {
    setLightboxIndex((current) =>
      current === 0
        ? lightboxImages.length - 1
        : current - 1
    );
  };

  const nextPhoto = () => {
    setLightboxIndex((current) =>
      current === lightboxImages.length - 1
        ? 0
        : current + 1
    );
  };

  /* ============================================================
     BACK TO OUR WORK
  ============================================================ */

  const handleBack = () => {
    setLightboxIndex(null);
    onClose();
  };

  return (
    <>
      {/* ========================================================
          FULLSCREEN PROJECT VIEWER
      ======================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          scale: 0.97,
        }}
        transition={{
          duration: 0.45,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="
          fixed
          inset-0
          z-[9990]
          bg-[#020202]
          overflow-y-auto
          overflow-x-hidden
        "
      >

        {/* ======================================================
            BACKGROUND GLOW
        ====================================================== */}

        <div
          className="
            fixed
            inset-0
            pointer-events-none
            bg-[radial-gradient(circle_at_center,rgba(155,116,28,0.10),transparent_55%)]
          "
        />

        <div
          className="
            fixed
            top-[-200px]
            right-[-150px]
            w-[500px]
            h-[500px]
            rounded-full
            bg-[#9b741c]/10
            blur-[160px]
            pointer-events-none
          "
        />

        <div
          className="
            fixed
            bottom-[-200px]
            left-[-150px]
            w-[500px]
            h-[500px]
            rounded-full
            bg-[#9b741c]/10
            blur-[160px]
            pointer-events-none
          "
        />

        {/* ======================================================
            OUTER GOLD FRAME
        ====================================================== */}

        <div
          className="
            fixed
            inset-[8px]
            border-[2px]
            border-[#8b6914]
            shadow-[0_0_25px_rgba(155,116,28,0.18)]
            pointer-events-none
            z-[9995]
          "
        />

        {/* ======================================================
            INNER GOLD FRAME
        ====================================================== */}

        <div
          className="
            fixed
            inset-[18px]
            border
            border-[#4e3b10]
            pointer-events-none
            z-[9995]
          "
        />

        {/* ======================================================
            TOP LEFT GOLD DECORATION
        ====================================================== */}

        <div
          className="
            fixed
            top-[8px]
            left-[8px]
            w-28
            h-28
            pointer-events-none
            z-[9996]
          "
        >

          <div
            className="
              absolute
              top-0
              left-0
              w-28
              h-[3px]
              bg-gradient-to-r
              from-[#e4c35a]
              via-[#9b741c]
              to-transparent
            "
          />

          <div
            className="
              absolute
              top-0
              left-0
              w-[3px]
              h-28
              bg-gradient-to-b
              from-[#e4c35a]
              via-[#9b741c]
              to-transparent
            "
          />

          <div
            className="
              absolute
              top-5
              left-5
              w-9
              h-9
              rotate-45
              border-[2px]
              border-[#c9a227]
              shadow-[0_0_10px_rgba(201,162,39,0.25)]
            "
          />

        </div>

        {/* ======================================================
            TOP RIGHT GOLD DECORATION
        ====================================================== */}

        <div
          className="
            fixed
            top-[8px]
            right-[8px]
            w-28
            h-28
            pointer-events-none
            z-[9996]
          "
        >

          <div
            className="
              absolute
              top-0
              right-0
              w-28
              h-[3px]
              bg-gradient-to-l
              from-[#e4c35a]
              via-[#9b741c]
              to-transparent
            "
          />

          <div
            className="
              absolute
              top-0
              right-0
              w-[3px]
              h-28
              bg-gradient-to-b
              from-[#e4c35a]
              via-[#9b741c]
              to-transparent
            "
          />

          <div
            className="
              absolute
              top-5
              right-5
              w-9
              h-9
              rotate-45
              border-[2px]
              border-[#c9a227]
              shadow-[0_0_10px_rgba(201,162,39,0.25)]
            "
          />

        </div>

        {/* ======================================================
            TOP NAVIGATION
        ====================================================== */}

        <div
          className="
            fixed
            top-0
            left-0
            right-0
            z-[100000]
            flex
            items-center
            justify-between
            px-5
            sm:px-7
            md:px-10
            pt-5
            sm:pt-6
            pointer-events-none
          "
        >

          {/* ====================================================
              TOP BACK BUTTON
          ==================================================== */}

          <motion.button
            type="button"
            onClick={handleBack}

            whileHover={{
              scale: 1.05,
              x: -3,
            }}

            whileTap={{
              scale: 0.95,
            }}

            className="
              pointer-events-auto
              group
              flex
              items-center
              gap-2.5
              px-4
              sm:px-5
              py-2.5
              sm:py-3
              rounded-full
              border-2
              border-[#D4AF37]
              bg-[#050505]/95
              backdrop-blur-xl
              text-[#FFD700]
              shadow-[0_0_25px_rgba(212,175,55,0.30)]
              hover:bg-[#FFD700]
              hover:text-black
              hover:shadow-[0_0_35px_rgba(255,215,0,0.55)]
              transition-all
              duration-300
              cursor-pointer
              select-none
            "
            aria-label="Back to Our Work"
          >

            <ArrowLeft
              className="
                w-5
                h-5
                sm:w-6
                sm:h-6
                transition-transform
                duration-300
                group-hover:-translate-x-1
              "
            />

            <span
              className="
                text-[9px]
                sm:text-[10px]
                uppercase
                tracking-[0.18em]
                sm:tracking-[0.25em]
                font-bold
                whitespace-nowrap
              "
            >
              Back to Our Work
            </span>

          </motion.button>

          {/* ====================================================
              CENTER BRAND
          ==================================================== */}

          <div
            className="
              hidden
              lg:flex
              absolute
              left-1/2
              -translate-x-1/2
              items-center
              gap-3
              pointer-events-none
            "
          >

            <span
              className="
                font-serif
                text-white
                font-bold
                text-sm
                tracking-[0.28em]
              "
            >
              RP VISUAL STORIES
            </span>

            <span className="text-[#9b741c]">
              /
            </span>

            <span
              className="
                text-[9px]
                uppercase
                tracking-[0.3em]
                text-[#c9a227]
              "
            >
              Cinematic Portfolio
            </span>

          </div>

        </div>

        {/* ======================================================
            MAIN CONTENT
        ====================================================== */}

        <div
          className="
            relative
            z-10
            min-h-screen
            flex
            flex-col
            items-center
            justify-center
            px-5
            sm:px-8
            md:px-16
            pt-28
            pb-10
          "
        >

          {/* ====================================================
              VIDEO PROJECT
          ==================================================== */}

          {hasVideo && (

            <motion.div
              initial={{
                opacity: 0,
                y: 25,
                scale: 0.97,
              }}

              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}

              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}

              className="
                w-full
                max-w-[1200px]
              "
            >

              {/* VIDEO HEADING */}

              <div
                className="
                  flex
                  flex-col
                  md:flex-row
                  md:items-end
                  md:justify-between
                  gap-3
                  mb-5
                  px-1
                "
              >

                <div>

                  <div
                    className="
                      text-[#c9a227]
                      text-[8px]
                      uppercase
                      tracking-[0.35em]
                      mb-2
                    "
                  >
                    RP / VISUAL STORIES
                  </div>

                  <h1
                    className="
                      font-serif
                      italic
                      text-white
                      text-2xl
                      sm:text-3xl
                      md:text-4xl
                      tracking-wide
                      leading-tight
                    "
                  >
                    {project.title}
                  </h1>

                </div>

                <div
                  className="
                    text-left
                    md:text-right
                  "
                >

                  <div
                    className="
                      text-zinc-500
                      text-[8px]
                      uppercase
                      tracking-[0.25em]
                    "
                  >
                    {project.year}
                  </div>

                  {project.location && (
                    <div
                      className="
                        text-[#9b741c]
                        text-[8px]
                        uppercase
                        tracking-[0.2em]
                        mt-1
                      "
                    >
                      {project.location}
                    </div>
                  )}

                </div>

              </div>

              {/* MAIN VIDEO */}

              <div
                className="
                  relative
                  w-full
                  max-w-[1100px]
                  mx-auto
                  rounded-2xl
                  overflow-hidden
                  border-[2px]
                  border-[#9b741c]
                  bg-black
                  shadow-[0_0_70px_rgba(0,0,0,0.9),0_0_35px_rgba(155,116,28,0.12)]
                "
              >

                <video
                  src={videos[0].url}
                  controls
                  playsInline
                  preload="metadata"
                  poster={videos[0].poster}
                  className="
                    block
                    w-full
                    h-auto
                    max-h-[68vh]
                    object-contain
                    bg-black
                  "
                />

                <div
                  className="
                    absolute
                    top-0
                    left-0
                    w-16
                    h-16
                    border-t-[3px]
                    border-l-[3px]
                    border-[#e4c35a]
                    rounded-tl-2xl
                    pointer-events-none
                  "
                />

                <div
                  className="
                    absolute
                    bottom-0
                    right-0
                    w-16
                    h-16
                    border-b-[3px]
                    border-r-[3px]
                    border-[#e4c35a]
                    rounded-br-2xl
                    pointer-events-none
                  "
                />

              </div>

              {/* VIDEO DETAILS */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mt-4
                  px-1
                "
              >

                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >

                  <span
                    className="
                      w-2
                      h-2
                      rounded-full
                      bg-[#c9a227]
                      shadow-[0_0_10px_rgba(201,162,39,0.8)]
                    "
                  />

                  <span
                    className="
                      text-zinc-500
                      text-[8px]
                      uppercase
                      tracking-[0.3em]
                    "
                  >
                    Cinematic Playback
                  </span>

                </div>

                {videos[0].title && (
                  <span
                    className="
                      text-[#9b741c]
                      text-[8px]
                      uppercase
                      tracking-[0.25em]
                    "
                  >
                    {videos[0].title}
                  </span>
                )}

              </div>

              {/* OTHER VIDEOS */}

              {videos.length > 1 && (

                <div className="mt-10">

                  <div
                    className="
                      text-[#c9a227]
                      text-[9px]
                      uppercase
                      tracking-[0.3em]
                      font-bold
                      mb-5
                    "
                  >
                    More From This Shoot
                  </div>

                  <div
                    className="
                      grid
                      grid-cols-1
                      md:grid-cols-2
                      gap-5
                    "
                  >

                    {videos.slice(1).map((video, index) => (

                      <div
                        key={index + 1}
                        className="
                          rounded-2xl
                          overflow-hidden
                          border
                          border-[#5f4812]
                          bg-black
                          shadow-[0_0_30px_rgba(0,0,0,0.6)]
                        "
                      >

                        <video
                          src={video.url}
                          controls
                          playsInline
                          preload="metadata"
                          poster={video.poster}
                          className="
                            w-full
                            aspect-video
                            object-cover
                            bg-black
                          "
                        />

                        {video.title && (
                          <div
                            className="
                              px-4
                              py-3
                              text-[8px]
                              text-[#9b741c]
                              uppercase
                              tracking-[0.25em]
                            "
                          >
                            {video.title}
                          </div>
                        )}

                      </div>

                    ))}

                  </div>

                </div>

              )}

            </motion.div>

          )}

          {/* ====================================================
              DIGITAL ALBUM
          ==================================================== */}

          {!hasVideo && hasAlbum && (

            <motion.div
              initial={{
                opacity: 0,
                y: 25,
                scale: 0.97,
              }}

              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}

              transition={{
                duration: 0.7,
              }}

              className="
                relative
                w-full
                max-w-[1250px]
              "
            >

              <div
                className="
                  mb-5
                  flex
                  items-center
                  gap-3
                "
              >

                <BookOpen
                  className="
                    w-4
                    h-4
                    text-[#c9a227]
                  "
                />

                <div>

                  <div
                    className="
                      text-[#c9a227]
                      text-[9px]
                      uppercase
                      tracking-[0.3em]
                    "
                  >
                    Digital Album
                  </div>

                  <h1
                    className="
                      font-serif
                      italic
                      text-white
                      text-2xl
                      md:text-4xl
                    "
                  >
                    {project.albumTitle || project.title}
                  </h1>

                </div>

              </div>

              <div
                className="
                  relative
                  w-full
                  h-[70vh]
                  md:h-[78vh]
                  rounded-2xl
                  overflow-hidden
                  border-[2px]
                  border-[#9b741c]
                  bg-black
                  shadow-[0_0_70px_rgba(0,0,0,0.9)]
                "
              >

                <iframe
                  src={project.album}
                  title={project.albumTitle || project.title}
                  className="w-full h-full"
                  style={{
                    border: 'none',
                  }}
                />

                <div
                  className="
                    absolute
                    top-0
                    left-0
                    w-20
                    h-20
                    border-t-[3px]
                    border-l-[3px]
                    border-[#e4c35a]
                    rounded-tl-2xl
                    pointer-events-none
                  "
                />

                <div
                  className="
                    absolute
                    bottom-0
                    right-0
                    w-20
                    h-20
                    border-b-[3px]
                    border-r-[3px]
                    border-[#e4c35a]
                    rounded-br-2xl
                    pointer-events-none
                  "
                />

              </div>

              <a
                href={project.album}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2
                  mt-5
                  px-5
                  py-3
                  rounded-full
                  border
                  border-[#9b741c]
                  bg-black/80
                  text-[#c9a227]
                  hover:bg-[#c9a227]
                  hover:text-black
                  transition-all
                  duration-300
                  text-[9px]
                  uppercase
                  tracking-[0.25em]
                  font-bold
                "
              >

                Open Album

                <ExternalLink className="w-3.5 h-3.5" />

              </a>

            </motion.div>

          )}

          {/* ====================================================
              PHOTOGRAPHY
          ==================================================== */}

          {!hasVideo && !hasAlbum && hasPhotos && (

            <motion.div
              initial={{
                opacity: 0,
                y: 25,
                scale: 0.97,
              }}

              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}

              transition={{
                duration: 0.7,
              }}

              className="
                w-full
                max-w-[1250px]
              "
            >

              {/* MAIN PHOTO */}

              <div
                className="
                  relative
                  rounded-2xl
                  overflow-hidden
                  border-[2px]
                  border-[#9b741c]
                  bg-black
                  shadow-[0_0_70px_rgba(0,0,0,0.9)]
                "
              >

                <img
                  src={photos[0]}
                  alt={project.title}
                  className="
                    block
                    w-full
                    max-h-[72vh]
                    object-contain
                    bg-black
                    cursor-pointer
                  "
                  onClick={() => openPhoto(0)}
                />

                <div
                  className="
                    absolute
                    top-0
                    left-0
                    w-20
                    h-20
                    border-t-[3px]
                    border-l-[3px]
                    border-[#e4c35a]
                    rounded-tl-2xl
                    pointer-events-none
                  "
                />

                <div
                  className="
                    absolute
                    bottom-0
                    right-0
                    w-20
                    h-20
                    border-b-[3px]
                    border-r-[3px]
                    border-[#e4c35a]
                    rounded-br-2xl
                    pointer-events-none
                  "
                />

              </div>

              {/* PHOTO INFORMATION */}

              <div className="mt-5">

                <div
                  className="
                    text-[#c9a227]
                    text-[9px]
                    uppercase
                    tracking-[0.35em]
                    mb-2
                  "
                >
                  RP / VISUAL STORIES
                </div>

                <h1
                  className="
                    font-serif
                    italic
                    text-white
                    text-2xl
                    md:text-4xl
                  "
                >
                  {project.title}
                </h1>

              </div>

              {/* THUMBNAILS */}

              {photos.length > 1 && (

                <div
                  className="
                    flex
                    gap-3
                    mt-5
                    overflow-x-auto
                    pb-3
                  "
                >

                  {photos.map((photo, index) => (

                    <button
                      key={index}
                      type="button"
                      onClick={() => openPhoto(index)}
                      className="
                        flex-shrink-0
                        w-20
                        h-14
                        rounded-lg
                        overflow-hidden
                        border
                        border-[#5f4812]
                        hover:border-[#c9a227]
                        transition-all
                        cursor-pointer
                      "
                    >

                      <img
                        src={photo}
                        alt=""
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                      />

                    </button>

                  ))}

                </div>

              )}

            </motion.div>

          )}

          {/* ====================================================
              BOTTOM BACK TO OUR WORK BUTTON
          ==================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.7,
              delay: 0.3,
            }}

            className="
              w-full
              flex
              justify-center
              mt-16
              pb-10
            "
          >

            <motion.button
              type="button"
              onClick={handleBack}

              whileHover={{
                scale: 1.04,
                y: -3,
              }}

              whileTap={{
                scale: 0.96,
              }}

              className="
                group
                flex
                items-center
                justify-center
                gap-3
                px-7
                sm:px-10
                py-3.5
                sm:py-4
                rounded-full
                border-2
                border-[#D4AF37]
                bg-black/90
                backdrop-blur-xl
                text-[#FFD700]
                shadow-[0_0_25px_rgba(212,175,55,0.25)]
                hover:bg-[#FFD700]
                hover:text-black
                hover:shadow-[0_0_40px_rgba(255,215,0,0.45)]
                transition-all
                duration-300
                cursor-pointer
                select-none
              "
            >

              <ArrowLeft
                className="
                  w-5
                  h-5
                  transition-transform
                  duration-300
                  group-hover:-translate-x-1
                "
              />

              <span
                className="
                  text-[9px]
                  sm:text-[10px]
                  uppercase
                  tracking-[0.22em]
                  sm:tracking-[0.3em]
                  font-bold
                "
              >
                Back to Our Work
              </span>

            </motion.button>

          </motion.div>

        </div>

      </motion.div>

      {/* ========================================================
          PHOTO LIGHTBOX
      ======================================================== */}

      <AnimatePresence>

        {lightboxIndex !== null && (

          <Lightbox
            images={lightboxImages}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={previousPhoto}
            onNext={nextPhoto}
          />

        )}

      </AnimatePresence>

    </>
  );
}