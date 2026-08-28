import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';

/* ============================================================
   INSTAGRAM ICON
============================================================ */

const InstagramIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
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
   WHATSAPP ICON
============================================================ */

const WhatsappIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);


/* ============================================================
   FOOTER LINKS
============================================================ */

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Our Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'Book a Shoot', href: '#book-shoot' },
  { name: 'Contact', href: '#contact' },
];


/* ============================================================
   FOOTER
============================================================ */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-[#030303]
        border-t
        border-[#D4AF37]/20
      "
    >

      {/* ========================================================
          AMBIENT GOLD LIGHT
      ======================================================== */}

      <div
        className="
          absolute
          -top-40
          left-1/2
          -translate-x-1/2
          w-[600px]
          h-[300px]
          rounded-full
          bg-[#FFD700]/[0.035]
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-0
          left-0
          w-[350px]
          h-[250px]
          rounded-full
          bg-[#D4AF37]/[0.025]
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-[350px]
          h-[250px]
          rounded-full
          bg-[#D4AF37]/[0.025]
          blur-[120px]
          pointer-events-none
        "
      />


      {/* ========================================================
          DECORATIVE GOLD LINES
      ======================================================== */}

      <div
        className="
          absolute
          top-0
          left-0
          w-32
          h-[1px]
          bg-gradient-to-r
          from-[#FFD700]
          to-transparent
        "
      />

      <div
        className="
          absolute
          top-0
          right-0
          w-32
          h-[1px]
          bg-gradient-to-l
          from-[#FFD700]
          to-transparent
        "
      />


      {/* ========================================================
          MAIN CONTAINER
      ======================================================== */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          md:px-12
          pt-20
          md:pt-28
          pb-8
        "
      >

        {/* ======================================================
            BRAND STATEMENT
        ====================================================== */}

        <div
          className="
            flex
            flex-col
            lg:flex-row
            lg:items-end
            lg:justify-between
            gap-12
            pb-16
            md:pb-20
          "
        >

          {/* BRAND */}

          <div className="max-w-2xl">

            <div
              className="
                flex
                items-center
                gap-3
                mb-6
              "
            >

              <span
                className="
                  w-8
                  h-[1px]
                  bg-[#FFD700]
                "
              />

              <span
                className="
                  text-[#D4AF37]
                  text-[9px]
                  uppercase
                  tracking-[0.4em]
                  font-bold
                "
              >
                Visual Storytelling Studio
              </span>

            </div>


            <h2
              className="
                font-display
                font-black
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                uppercase
                tracking-[0.08em]
                text-white
                leading-none
              "
            >
              RP
              <span className="text-[#FFD700]">
                {' '}VISUAL STORIES
              </span>
            </h2>


            <p
              className="
                mt-6
                max-w-xl
                text-zinc-500
                text-sm
                md:text-base
                font-light
                leading-relaxed
                tracking-wide
              "
            >
              Cinematic visual stories, photography, and advertising
              films crafted with intention, emotion, and a distinctive
              visual language.
            </p>

          </div>


          {/* CTA */}

          <div className="lg:pb-1">

            <a
              href="#book-shoot"
              className="
                group
                inline-flex
                items-center
                gap-3
                px-6
                py-3.5
                rounded-full
                border
                border-[#D4AF37]/50
                bg-[#D4AF37]/[0.04]
                text-[#FFD700]
                hover:bg-[#FFD700]
                hover:text-black
                hover:border-[#FFD700]
                transition-all
                duration-500
                text-[9px]
                uppercase
                tracking-[0.28em]
                font-bold
                shadow-[0_0_25px_rgba(255,215,0,0.06)]
                hover:shadow-[0_0_35px_rgba(255,215,0,0.18)]
              "
            >

              Start a Project

              <ArrowUpRight
                className="
                  w-4
                  h-4
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />

            </a>

          </div>

        </div>


        {/* ======================================================
            GOLD DIVIDER
        ====================================================== */}

        <div
          className="
            relative
            h-px
            bg-gradient-to-r
            from-transparent
            via-[#D4AF37]/40
            to-transparent
          "
        >

          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-2
              h-2
              rotate-45
              border
              border-[#FFD700]
              bg-[#030303]
            "
          />

        </div>


        {/* ======================================================
            LOWER NAVIGATION
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-12
            md:gap-8
            py-12
            md:py-16
          "
        >

          {/* ====================================================
              NAVIGATION
          ==================================================== */}

          <div>

            <div
              className="
                text-[#D4AF37]
                text-[9px]
                uppercase
                tracking-[0.35em]
                font-bold
                mb-6
              "
            >
              Explore
            </div>


            <div
              className="
                grid
                grid-cols-2
                gap-y-4
                gap-x-8
              "
            >

              {footerLinks.map((link) => (

                <a
                  key={link.name}
                  href={link.href}
                  className="
                    group
                    flex
                    items-center
                    gap-2
                    text-zinc-500
                    hover:text-white
                    transition-colors
                    duration-300
                    text-xs
                    tracking-wide
                  "
                >

                  <span
                    className="
                      w-0
                      h-px
                      bg-[#FFD700]
                      group-hover:w-4
                      transition-all
                      duration-300
                    "
                  />

                  {link.name}

                </a>

              ))}

            </div>

          </div>


          {/* ====================================================
              PHILOSOPHY
          ==================================================== */}

          <div className="md:text-center">

            <div
              className="
                text-[#D4AF37]
                text-[9px]
                uppercase
                tracking-[0.35em]
                font-bold
                mb-6
              "
            >
              Our Philosophy
            </div>


            <p
              className="
                max-w-sm
                mx-auto
                text-zinc-600
                text-xs
                leading-relaxed
                font-light
                italic
              "
            >
              "Every frame has a story.
              <br />
              Every story deserves to be remembered."
            </p>

          </div>


          {/* ====================================================
              CONNECT
          ==================================================== */}

          <div className="md:text-right">

            <div
              className="
                text-[#D4AF37]
                text-[9px]
                uppercase
                tracking-[0.35em]
                font-bold
                mb-6
              "
            >
              Connect
            </div>


            <div
              className="
                flex
                items-center
                md:justify-end
                gap-3
              "
            >

              {/* INSTAGRAM */}

              <a
                href="https://www.instagram.com/riteshpowar_videography"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  group
                  w-10
                  h-10
                  rounded-full
                  border
                  border-zinc-800
                  bg-zinc-950
                  flex
                  items-center
                  justify-center
                  text-zinc-500
                  hover:text-[#FFD700]
                  hover:border-[#D4AF37]/60
                  hover:bg-[#D4AF37]/5
                  transition-all
                  duration-300
                "
              >

                <InstagramIcon
                  className="
                    w-4
                    h-4
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                />

              </a>


              {/* WHATSAPP */}

              <a
                href="https://wa.me/15550199"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  group
                  w-10
                  h-10
                  rounded-full
                  border
                  border-zinc-800
                  bg-zinc-950
                  flex
                  items-center
                  justify-center
                  text-zinc-500
                  hover:text-[#FFD700]
                  hover:border-[#D4AF37]/60
                  hover:bg-[#D4AF37]/5
                  transition-all
                  duration-300
                "
              >

                <WhatsappIcon
                  className="
                    w-4
                    h-4
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                />

              </a>


              {/* EMAIL */}

              <a
                href="mailto:hello@rpvideography.com"
                aria-label="Email"
                className="
                  group
                  w-10
                  h-10
                  rounded-full
                  border
                  border-zinc-800
                  bg-zinc-950
                  flex
                  items-center
                  justify-center
                  text-zinc-500
                  hover:text-[#FFD700]
                  hover:border-[#D4AF37]/60
                  hover:bg-[#D4AF37]/5
                  transition-all
                  duration-300
                "
              >

                <Mail
                  className="
                    w-4
                    h-4
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                />

              </a>

            </div>


            <p
              className="
                mt-5
                text-zinc-700
                text-[9px]
                tracking-[0.15em]
              "
            >
              Available for selected projects
            </p>

          </div>

        </div>


        {/* ======================================================
            FINAL FOOTER BAR
        ====================================================== */}

        <div
          className="
            border-t
            border-zinc-900
            pt-7
            pb-2
            flex
            flex-col
            sm:flex-row
            items-center
            justify-between
            gap-5
          "
        >

          {/* COPYRIGHT */}

          <div
            className="
              text-[9px]
              text-zinc-700
              uppercase
              tracking-[0.2em]
            "
          >
            © {currentYear} RP Visual Stories
          </div>


          {/* CENTER BRAND MARK */}

          <div
            className="
              hidden
              sm:flex
              items-center
              gap-3
              text-zinc-800
            "
          >

            <span className="w-10 h-px bg-zinc-900" />

            <span
              className="
                text-[8px]
                tracking-[0.4em]
                uppercase
              "
            >
              Crafted in India
            </span>

            <span className="w-10 h-px bg-zinc-900" />

          </div>


          {/* BACK TO TOP */}

          <a
            href="#home"
            className="
              group
              flex
              items-center
              gap-2
              text-[9px]
              text-zinc-600
              hover:text-[#FFD700]
              uppercase
              tracking-[0.2em]
              transition-colors
              duration-300
            "
          >

            Back to Top

            <ArrowUpRight
              className="
                w-3.5
                h-3.5
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />

          </a>

        </div>

      </div>

    </footer>
  );
}