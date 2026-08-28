import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';

/* ============================================================
   INSTAGRAM ICON
============================================================ */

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
   WHATSAPP ICON
============================================================ */

const WhatsappIcon = (props) => (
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
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

/* ============================================================
   CONTACT COMPONENT
============================================================ */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  /* ============================================================
     FORM SUBMIT
  ============================================================ */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields.');
      return;
    }

    setError('');

    setTimeout(() => {
      setIsSubmitted(true);

      setFormData({
        name: '',
        email: '',
        message: '',
      });
    }, 800);
  };

  /* ============================================================
     INPUT CHANGE
  ============================================================ */

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError('');
    }
  };

  return (
    <section
      id="contact"
      className="
        relative
        py-28
        md:py-40
        bg-[#050505]
        overflow-hidden
      "
    >

      {/* ========================================================
          SUBTLE DARK GOLD RIGHT BORDER
      ======================================================== */}

      <div
        className="
          absolute
          top-16
          right-0
          bottom-16
          w-px

          bg-gradient-to-b
          from-transparent
          via-[#8B6B2A]/45
          to-transparent

          shadow-[0_0_12px_rgba(139,107,42,0.08)]

          pointer-events-none
          z-20
        "
      />

      {/* TOP RIGHT DETAIL */}

      <div
        className="
          absolute
          top-16
          right-0
          w-16
          h-px
          bg-gradient-to-l
          from-[#8B6B2A]/45
          to-transparent
          pointer-events-none
          z-20
        "
      />

      {/* BOTTOM RIGHT DETAIL */}

      <div
        className="
          absolute
          bottom-16
          right-0
          w-16
          h-px
          bg-gradient-to-l
          from-[#8B6B2A]/45
          to-transparent
          pointer-events-none
          z-20
        "
      />

      {/* ========================================================
          BACKGROUND LIGHT
      ======================================================== */}

      <div
        className="
          absolute
          top-1/2
          right-1/4
          w-[600px]
          h-[600px]
          bg-gold-950/5
          rounded-full
          blur-[140px]
          pointer-events-none
        "
      />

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

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-16
            lg:gap-24
            items-start
          "
        >

          {/* ======================================================
              LEFT COLUMN
          ====================================================== */}

          <div className="space-y-12">

            {/* HEADER */}

            <div className="space-y-6">

              <span
                className="
                  font-sans
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-gold-400
                  font-bold
                  block
                "
              >
                CONNECT WITH US
              </span>

              <h2
                className="
                  font-display
                  text-4xl
                  md:text-6xl
                  font-black
                  text-white
                  uppercase
                  tracking-tight
                  leading-[1.05]
                "
              >
                Let's Create
                <br />
                Something Together.
              </h2>

              <p
                className="
                  font-sans
                  text-zinc-400
                  text-sm
                  md:text-base
                  font-light
                  leading-relaxed
                  tracking-wide
                  max-w-md
                "
              >
                Have a general query, collaboration idea, or question?
                Send us a message or contact us directly on social channels.
              </p>

            </div>

            {/* ====================================================
                CONTACT DETAILS
            ==================================================== */}

            <div className="space-y-6 font-sans text-sm">

              {/* EMAIL */}

              <div className="flex items-center gap-4 text-zinc-400">

                <div
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-zinc-900
                    border
                    border-zinc-800
                    flex
                    items-center
                    justify-center
                    text-gold-400
                    transition-all
                    duration-300
                    hover:border-[#8B6B2A]/60
                    hover:shadow-[0_0_15px_rgba(139,107,42,0.08)]
                  "
                >
                  <Mail className="w-4 h-4" />
                </div>

                <div>

                  <div
                    className="
                      text-[10px]
                      uppercase
                      tracking-widest
                      text-zinc-500
                      font-medium
                    "
                  >
                    Email Us
                  </div>

                  <a
                    href="mailto:hello@rpvideography.com"
                    className="
                      text-white
                      hover:text-gold-400
                      transition-colors
                      duration-300
                    "
                  >
                    hello@rpvideography.com
                  </a>

                </div>

              </div>

              {/* PHONE */}

              <div className="flex items-center gap-4 text-zinc-400">

                <div
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-zinc-900
                    border
                    border-zinc-800
                    flex
                    items-center
                    justify-center
                    text-gold-400
                    transition-all
                    duration-300
                    hover:border-[#8B6B2A]/60
                    hover:shadow-[0_0_15px_rgba(139,107,42,0.08)]
                  "
                >
                  <Phone className="w-4 h-4" />
                </div>

                <div>

                  <div
                    className="
                      text-[10px]
                      uppercase
                      tracking-widest
                      text-zinc-500
                      font-medium
                    "
                  >
                    Call Us
                  </div>

                  {/* UPDATED PHONE NUMBER */}

                  <a
                    href="tel:+918329582323"
                    className="
                      text-white
                      hover:text-gold-400
                      transition-colors
                      duration-300
                    "
                  >
                    +91 83295 82323
                  </a>

                </div>

              </div>

              {/* LOCATION */}

              <div className="flex items-center gap-4 text-zinc-400">

                <div
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-zinc-900
                    border
                    border-zinc-800
                    flex
                    items-center
                    justify-center
                    text-gold-400
                    transition-all
                    duration-300
                    hover:border-[#8B6B2A]/60
                    hover:shadow-[0_0_15px_rgba(139,107,42,0.08)]
                  "
                >
                  <MapPin className="w-4 h-4" />
                </div>

                <div>

                  <div
                    className="
                      text-[10px]
                      uppercase
                      tracking-widest
                      text-zinc-500
                      font-medium
                    "
                  >
                    Studio Location
                  </div>

                  {/* UPDATED LOCATION */}

                  <span className="text-white">
                    Kolhapur
                  </span>

                </div>

              </div>

            </div>

            {/* ====================================================
                SOCIAL ICONS
            ==================================================== */}

            <div className="flex items-center gap-4 pt-4">

              {/* INSTAGRAM */}

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-zinc-900
                  border
                  border-zinc-800
                  hover:border-[#8B6B2A]/70
                  hover:text-gold-400
                  hover:shadow-[0_0_18px_rgba(139,107,42,0.1)]
                  transition-all
                  duration-300
                  flex
                  items-center
                  justify-center
                  text-zinc-400
                "
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              {/* WHATSAPP */}

              <a
                href="https://wa.me/918329582323"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-zinc-900
                  border
                  border-zinc-800
                  hover:border-[#8B6B2A]/70
                  hover:text-gold-400
                  hover:shadow-[0_0_18px_rgba(139,107,42,0.1)]
                  transition-all
                  duration-300
                  flex
                  items-center
                  justify-center
                  text-zinc-400
                "
              >
                <WhatsappIcon className="w-4 h-4" />
              </a>

            </div>

          </div>

          {/* ======================================================
              RIGHT COLUMN — CONTACT FORM
          ====================================================== */}

          <div
            className="
              relative
              p-8
              md:p-10
              rounded-2xl
              bg-zinc-900/10
              border
              border-zinc-900/60
              backdrop-blur-sm
            "
          >

            {/* FORM INNER GOLD FRAME */}

            <div
              className="
                absolute
                inset-3
                rounded-xl
                border
                border-[#8B6B2A]/10
                pointer-events-none
              "
            />

            {isSubmitted ? (

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="
                  relative
                  z-10
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                  py-20
                  space-y-6
                "
              >

                <CheckCircle2
                  className="
                    w-16
                    h-16
                    text-gold-400
                    stroke-1
                  "
                />

                <h3
                  className="
                    font-display
                    text-xl
                    font-bold
                    uppercase
                    tracking-wider
                    text-white
                  "
                >
                  Message Sent
                </h3>

                <p
                  className="
                    font-sans
                    text-zinc-400
                    text-sm
                    font-light
                    max-w-sm
                    leading-relaxed
                  "
                >
                  Thank you for your message. We have received it and
                  will reply as soon as possible.
                </p>

                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="
                    font-sans
                    text-xs
                    uppercase
                    tracking-widest
                    text-gold-400
                    hover:text-white
                    transition-colors
                    duration-300
                    cursor-pointer
                  "
                >
                  Send Another Message
                </button>

              </motion.div>

            ) : (

              <form
                onSubmit={handleSubmit}
                className="
                  relative
                  z-10
                  space-y-6
                "
              >

                {/* ERROR */}

                {error && (
                  <div
                    className="
                      text-red-400
                      text-xs
                      font-sans
                      pl-2
                    "
                  >
                    {error}
                  </div>
                )}

                {/* NAME */}

                <div className="space-y-2">

                  <label
                    htmlFor="contact-name"
                    className="
                      font-sans
                      text-[10px]
                      uppercase
                      tracking-widest
                      text-zinc-400
                      font-bold
                      block
                    "
                  >
                    Name *
                  </label>

                  <input
                    required
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-900
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-white
                      focus:outline-none
                      focus:border-gold-500
                      transition-colors
                      duration-300
                      font-sans
                    "
                    placeholder="Your name"
                  />

                </div>

                {/* EMAIL */}

                <div className="space-y-2">

                  <label
                    htmlFor="contact-email"
                    className="
                      font-sans
                      text-[10px]
                      uppercase
                      tracking-widest
                      text-zinc-400
                      font-bold
                      block
                    "
                  >
                    Email *
                  </label>

                  <input
                    required
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-900
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-white
                      focus:outline-none
                      focus:border-gold-500
                      transition-colors
                      duration-300
                      font-sans
                    "
                    placeholder="Your email"
                  />

                </div>

                {/* MESSAGE */}

                <div className="space-y-2">

                  <label
                    htmlFor="contact-message"
                    className="
                      font-sans
                      text-[10px]
                      uppercase
                      tracking-widest
                      text-zinc-400
                      font-bold
                      block
                    "
                  >
                    Message *
                  </label>

                  <textarea
                    required
                    rows={4}
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="
                      w-full
                      bg-zinc-950
                      border
                      border-zinc-900
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      text-white
                      focus:outline-none
                      focus:border-gold-500
                      transition-colors
                      duration-300
                      font-sans
                      resize-none
                    "
                    placeholder="Enter your message here..."
                  />

                </div>

                {/* SEND BUTTON */}

                <button
                  type="submit"
                  className="
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-2
                    py-4
                    rounded-xl
                    bg-gold-500
                    text-black
                    font-sans
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:shadow-[0_0_25px_rgba(205,162,94,0.2)]
                    cursor-pointer
                  "
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Send Message
                </button>

              </form>

            )}

          </div>

        </div>

      </div>

    </section>
  );
}