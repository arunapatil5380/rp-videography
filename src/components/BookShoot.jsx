import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Send,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';

const SERVICES = [
  'Photography',
  'Brand Photography',
  'Product Photography',
  'Event Photography',
  'Brand Videography',
  'Commercial Videos',
  'Social Media Reels',
  'Custom Shoots',
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  service: 'Photography',
  date: '',
  time: '',
  location: '',
  peopleCount: '1',
  budget: '',
  message: '',
};

export default function BookShoot({
  preselectedService,
  onResetService,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savedBooking, setSavedBooking] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const dateInputRef = useRef(null);
  const timeInputRef = useRef(null);

  /* ============================================================
     PRESELECT SERVICE
  ============================================================ */

  useEffect(() => {
    if (
      preselectedService &&
      SERVICES.includes(preselectedService)
    ) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedService,
      }));

      document
        .getElementById('book-shoot')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });

      if (onResetService) {
        onResetService();
      }
    }
  }, [preselectedService, onResetService]);

  /* ============================================================
     TODAY'S DATE
  ============================================================ */

  const getToday = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const today = getToday();

  /* ============================================================
     OPEN DATE PICKER
  ============================================================ */

  const openDatePicker = () => {
    if (dateInputRef.current) {
      if (typeof dateInputRef.current.showPicker === 'function') {
        dateInputRef.current.showPicker();
      } else {
        dateInputRef.current.focus();
      }
    }
  };

  /* ============================================================
     OPEN TIME PICKER
  ============================================================ */

  const openTimePicker = () => {
    if (timeInputRef.current) {
      if (typeof timeInputRef.current.showPicker === 'function') {
        timeInputRef.current.showPicker();
      } else {
        timeInputRef.current.focus();
      }
    }
  };

  /* ============================================================
     VALIDATION
  ============================================================ */

  const validate = () => {
    const tempErrors = {};

    if (!formData.fullName.trim()) {
      tempErrors.fullName = 'Full name is required';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (
      !/^[+]?[0-9\s\-()]{7,20}$/.test(formData.phone)
    ) {
      tempErrors.phone = 'Phone number is invalid';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      tempErrors.email = 'Email address is invalid';
    }

    if (!formData.date) {
      tempErrors.date = 'Preferred date is required';
    } else if (formData.date < today) {
      tempErrors.date = 'Preferred date cannot be in the past';
    }

    if (!formData.time) {
      tempErrors.time = 'Preferred time is required';
    }

    if (!formData.location.trim()) {
      tempErrors.location = 'Shoot location is required';
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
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

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  /* ============================================================
     SUBMIT
  ============================================================ */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    const newBooking = {
      ...formData,
      id: `shoot-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_BASE_URL}/api/book-shoot`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newBooking),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Save the booking ID returned from the server if available
        const finalBooking = {
          ...newBooking,
          id: result.bookingId || newBooking.id,
        };

        // Keep local storage as client-side backup convenience only, not source of truth
        const existingBookings = JSON.parse(
          localStorage.getItem('rp_shoot_bookings') || '[]'
        );
        existingBookings.push(finalBooking);
        localStorage.setItem(
          'rp_shoot_bookings',
          JSON.stringify(existingBookings)
        );

        setSavedBooking(finalBooking);
        setIsSubmitted(true);
        setFormData(INITIAL_FORM);
      } else {
        setSubmitError(result.message || 'Unable to send booking request');
      }
    } catch (err) {
      console.error('Booking submission failed:', err);
      setSubmitError('Connection error. Please verify the server is running and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ============================================================
     INPUT STYLE
  ============================================================ */

  const inputClass = (field) => `
    w-full
    bg-[#080808]
    border
    ${
      errors[field]
        ? 'border-red-500/60'
        : 'border-[#D4AF37]/20'
    }
    rounded-none
    px-4
    py-3.5
    text-sm
    text-white
    placeholder:text-zinc-600
    font-sans
    tracking-wide
    focus:outline-none
    focus:border-[#D4AF37]
    focus:shadow-[0_0_15px_rgba(212,175,55,0.08)]
    transition-all
    duration-300
  `;

  return (
    <section
      id="book-shoot"
      className="
        relative
        py-28
        md:py-40
        bg-[#050505]
        overflow-hidden
        border-b
        border-zinc-900/40
      "
    >

      {/* =========================================================
          BACKGROUND GLOW
      ========================================================== */}

      <div
        className="
          absolute
          top-1/2
          left-0
          w-[500px]
          h-[500px]
          bg-[#D4AF37]/5
          rounded-full
          blur-[140px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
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
          max-w-5xl
          mx-auto
          px-5
          md:px-10
          relative
          z-10
        "
      >

        {/* =======================================================
            SECTION HEADER
        ======================================================== */}

        <div className="text-center mb-14 md:mb-20">

          <span
            className="
              font-sans
              text-[9px]
              md:text-[10px]
              uppercase
              tracking-[0.35em]
              text-[#D4AF37]
              font-semibold
            "
          >
            RESERVE A SESSION
          </span>

          <div
            className="
              w-10
              h-px
              bg-[#D4AF37]
              mx-auto
              mt-4
              mb-5
              shadow-[0_0_8px_rgba(212,175,55,0.5)]
            "
          />

          <h2
            className="
              font-display
              text-4xl
              md:text-6xl
              font-black
              text-white
              uppercase
              tracking-[0.08em]
            "
          >
            BOOK A SHOOT
          </h2>

          <p
            className="
              font-sans
              text-zinc-500
              text-sm
              font-light
              max-w-xl
              mx-auto
              mt-5
              leading-7
              tracking-wide
            "
          >
            Plan your campaign, portrait, or commercial with us.
            Submit your details below, and we will customize a
            creative session for you.
          </p>

        </div>

        {/* =======================================================
            LUXURY SQUARE FRAME
        ======================================================== */}

        <div className="relative">

          {/* Outer gold square border */}

          <div
            className="
              absolute
              -inset-2
              md:-inset-3
              border
              border-[#D4AF37]/20
              pointer-events-none
            "
          />

          {/* Inner gold square border */}

          <div
            className="
              absolute
              -inset-1
              border
              border-[#FFD700]/10
              pointer-events-none
            "
          />

          {/* Top-left corner */}

          <div
            className="
              absolute
              -top-3
              -left-3
              w-16
              h-16
              border-t-2
              border-l-2
              border-[#D4AF37]
              pointer-events-none
            "
          />

          {/* Top-right corner */}

          <div
            className="
              absolute
              -top-3
              -right-3
              w-16
              h-16
              border-t-2
              border-r-2
              border-[#D4AF37]
              pointer-events-none
            "
          />

          {/* Bottom-left corner */}

          <div
            className="
              absolute
              -bottom-3
              -left-3
              w-16
              h-16
              border-b-2
              border-l-2
              border-[#D4AF37]
              pointer-events-none
            "
          />

          {/* Bottom-right corner */}

          <div
            className="
              absolute
              -bottom-3
              -right-3
              w-16
              h-16
              border-b-2
              border-r-2
              border-[#D4AF37]
              pointer-events-none
            "
          />

          {/* =====================================================
              FORM CARD
          ====================================================== */}

          <div
            className="
              relative
              bg-[#070707]/95
              border
              border-zinc-900
              p-6
              md:p-10
              lg:p-14
            "
          >

            <AnimatePresence mode="wait">

              {/* =================================================
                  SUCCESS
              ================================================== */}

              {isSubmitted ? (

                <motion.div
                  key="success"
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -20,
                  }}
                  className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                    py-12
                  "
                >

                  <CheckCircle2
                    className="
                      w-16
                      h-16
                      text-[#D4AF37]
                      stroke-[1]
                      mb-6
                    "
                  />

                  <h3
                    className="
                      font-display
                      text-2xl
                      md:text-3xl
                      font-bold
                      uppercase
                      tracking-widest
                      text-white
                    "
                  >
                    Shoot Requested
                  </h3>

                  <p
                    className="
                      font-sans
                      text-zinc-400
                      text-sm
                      max-w-md
                      mt-4
                      leading-7
                    "
                  >
                    Thank you,{' '}
                    <strong className="text-white">
                      {savedBooking?.fullName}
                    </strong>
                    . Your request for{' '}
                    <strong className="text-[#D4AF37]">
                      {savedBooking?.service}
                    </strong>{' '}
                    has been registered.
                  </p>

                  <div
                    className="
                      w-full
                      max-w-md
                      mt-8
                      border
                      border-[#D4AF37]/20
                      bg-black
                      p-6
                      text-left
                      space-y-4
                    "
                  >

                    <div className="flex justify-between border-b border-zinc-900 pb-3">

                      <span className="text-[9px] uppercase tracking-widest text-zinc-600">
                        Booking ID
                      </span>

                      <span className="text-xs text-white font-mono">
                        {savedBooking?.id}
                      </span>

                    </div>

                    <div className="flex justify-between border-b border-zinc-900 pb-3">

                      <span className="text-[9px] uppercase tracking-widest text-zinc-600">
                        Date
                      </span>

                      <span className="text-xs text-white">
                        {savedBooking?.date}
                      </span>

                    </div>

                    <div className="flex justify-between border-b border-zinc-900 pb-3">

                      <span className="text-[9px] uppercase tracking-widest text-zinc-600">
                        Time
                      </span>

                      <span className="text-xs text-white">
                        {savedBooking?.time}
                      </span>

                    </div>

                    <div className="flex justify-between">

                      <span className="text-[9px] uppercase tracking-widest text-zinc-600">
                        Location
                      </span>

                      <span className="text-xs text-white max-w-[200px] text-right">
                        {savedBooking?.location}
                      </span>

                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setSavedBooking(null);
                    }}
                    className="
                      mt-8
                      px-8
                      py-3
                      border
                      border-[#D4AF37]/50
                      text-[#D4AF37]
                      font-sans
                      text-[10px]
                      uppercase
                      tracking-[0.25em]
                      hover:bg-[#D4AF37]
                      hover:text-black
                      transition-all
                      duration-300
                    "
                  >
                    Book Another Shoot
                  </button>

                </motion.div>

              ) : (

                /* =================================================
                   FORM
                ================================================== */

                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >

                  {/* =================================================
                      CONTACT DETAILS
                  ================================================== */}

                  <div>

                    <div className="mb-5 flex items-center gap-4">

                      <span className="text-[9px] text-[#D4AF37] font-mono">
                        01
                      </span>

                      <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                        Contact Details
                      </span>

                      <div className="h-px flex-1 bg-zinc-900" />

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                      {/* Full Name */}

                      <div>

                        <label
                          htmlFor="fullName"
                          className="field-label"
                        >
                          Full Name *
                        </label>

                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          disabled={isSubmitting}
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          className={`${inputClass('fullName')} disabled:opacity-50 disabled:cursor-not-allowed`}
                        />

                        {errors.fullName && (
                          <p className="error-text">
                            {errors.fullName}
                          </p>
                        )}

                      </div>

                      {/* Phone */}

                      <div>

                        <label
                          htmlFor="phone"
                          className="field-label"
                        >
                          Phone Number *
                        </label>

                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          disabled={isSubmitting}
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 XXXXX XXXXX"
                          className={`${inputClass('phone')} disabled:opacity-50 disabled:cursor-not-allowed`}
                        />

                        {errors.phone && (
                          <p className="error-text">
                            {errors.phone}
                          </p>
                        )}

                      </div>

                      {/* Email */}

                      <div>

                        <label
                          htmlFor="email"
                          className="field-label"
                        >
                          Email Address *
                        </label>

                        <input
                          type="email"
                          id="email"
                          name="email"
                          disabled={isSubmitting}
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          className={`${inputClass('email')} disabled:opacity-50 disabled:cursor-not-allowed`}
                        />

                        {errors.email && (
                          <p className="error-text">
                            {errors.email}
                          </p>
                        )}

                      </div>

                    </div>

                  </div>

                  {/* =================================================
                      SHOOT DETAILS
                  ================================================== */}

                  <div>

                    <div className="mb-5 flex items-center gap-4">

                      <span className="text-[9px] text-[#D4AF37] font-mono">
                        02
                      </span>

                      <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                        Shoot Details
                      </span>

                      <div className="h-px flex-1 bg-zinc-900" />

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                      {/* Service */}

                      <div>

                        <label
                          htmlFor="service"
                          className="field-label"
                        >
                          Select Service *
                        </label>

                        <div className="relative">

                          <select
                            id="service"
                            name="service"
                            disabled={isSubmitting}
                            value={formData.service}
                            onChange={handleInputChange}
                            className={`${inputClass(
                              'service'
                            )} appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                          >

                            {SERVICES.map((service) => (

                              <option
                                key={service}
                                value={service}
                                className="bg-[#080808]"
                              >
                                {service}
                              </option>

                            ))}

                          </select>

                          <ChevronDown
                            className="
                              absolute
                              right-4
                              top-1/2
                              -translate-y-1/2
                              w-4
                              h-4
                              text-[#D4AF37]
                              pointer-events-none
                            "
                          />

                        </div>

                      </div>

                      {/* =================================================
                          DATE
                      ================================================== */}

                      <div>

                        <label
                          htmlFor="date"
                          className="field-label"
                        >
                          Preferred Date *
                        </label>

                        <div
                          className="relative cursor-pointer"
                          onClick={isSubmitting ? undefined : openDatePicker}
                        >

                          <input
                            ref={dateInputRef}
                            type="date"
                            id="date"
                            name="date"
                            min={today}
                            disabled={isSubmitting}
                            value={formData.date}
                            onChange={handleInputChange}
                            className={`${inputClass(
                              'date'
                            )} pr-12 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                          />

                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!isSubmitting) openDatePicker();
                            }}
                            aria-label="Open calendar"
                            className="
                              absolute
                              right-0
                              top-0
                              h-full
                              w-12
                              flex
                              items-center
                              justify-center
                              cursor-pointer
                              disabled:opacity-50
                              disabled:cursor-not-allowed
                            "
                          >

                            <Calendar
                              className="
                                w-4
                                h-4
                                text-[#D4AF37]/70
                                transition-all
                                duration-300
                                hover:text-[#FFD700]
                              "
                            />

                          </button>

                        </div>

                        {errors.date && (
                          <p className="error-text">
                            {errors.date}
                          </p>
                        )}

                      </div>

                      {/* =================================================
                          TIME
                      ================================================== */}

                      <div>

                        <label
                          htmlFor="time"
                          className="field-label"
                        >
                          Preferred Time *
                        </label>

                        <div
                          className="relative cursor-pointer"
                          onClick={isSubmitting ? undefined : openTimePicker}
                        >

                          <input
                            ref={timeInputRef}
                            type="time"
                            id="time"
                            name="time"
                            disabled={isSubmitting}
                            value={formData.time}
                            onChange={handleInputChange}
                            className={`${inputClass(
                              'time'
                            )} pr-12 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                          />

                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!isSubmitting) openTimePicker();
                            }}
                            aria-label="Open time picker"
                            className="
                              absolute
                              right-0
                              top-0
                              h-full
                              w-12
                              flex
                              items-center
                              justify-center
                              cursor-pointer
                              disabled:opacity-50
                              disabled:cursor-not-allowed
                            "
                          >

                            <Clock
                              className="
                                w-4
                                h-4
                                text-[#D4AF37]/70
                                transition-all
                                duration-300
                                hover:text-[#FFD700]
                              "
                            />

                          </button>

                        </div>

                        {errors.time && (
                          <p className="error-text">
                            {errors.time}
                          </p>
                        )}

                      </div>

                    </div>

                  </div>

                  {/* =================================================
                      SESSION INFORMATION
                  ================================================== */}

                  <div>

                    <div className="mb-5 flex items-center gap-4">

                      <span className="text-[9px] text-[#D4AF37] font-mono">
                        03
                      </span>

                      <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                        Session Information
                      </span>

                      <div className="h-px flex-1 bg-zinc-900" />

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                      {/* Location */}

                      <div>

                        <label
                          htmlFor="location"
                          className="field-label"
                        >
                          Shoot Location *
                        </label>

                        <div className="relative">

                          <input
                            type="text"
                            id="location"
                            name="location"
                            disabled={isSubmitting}
                            value={formData.location}
                            onChange={handleInputChange}
                            placeholder="Studio, outdoor, city..."
                            className={`${inputClass(
                              'location'
                            )} pr-12 disabled:opacity-50 disabled:cursor-not-allowed`}
                          />

                          <MapPin
                            className="
                              absolute
                              right-4
                              top-1/2
                              -translate-y-1/2
                              w-4
                              h-4
                              text-[#D4AF37]/60
                              pointer-events-none
                            "
                          />

                        </div>

                        {errors.location && (
                          <p className="error-text">
                            {errors.location}
                          </p>
                        )}

                      </div>

                      {/* People */}

                      <div>

                        <label
                          htmlFor="peopleCount"
                          className="field-label"
                        >
                          Number of People
                        </label>

                        <div className="relative">

                          <input
                            type="number"
                            min="1"
                            id="peopleCount"
                            name="peopleCount"
                            disabled={isSubmitting}
                            value={formData.peopleCount}
                            onChange={handleInputChange}
                            className={`${inputClass(
                              'peopleCount'
                            )} pr-12 disabled:opacity-50 disabled:cursor-not-allowed`}
                          />

                          <Users
                            className="
                              absolute
                              right-4
                              top-1/2
                              -translate-y-1/2
                              w-4
                              h-4
                              text-[#D4AF37]/60
                              pointer-events-none
                            "
                          />

                        </div>

                      </div>

                      {/* =================================================
                          BUDGET — INDIAN RUPEES
                      ================================================== */}

                      <div>

                        <label
                          htmlFor="budget"
                          className="field-label"
                        >
                          Estimated Budget
                        </label>

                        <div className="relative">

                          <span
                            className="
                              absolute
                              left-4
                              top-1/2
                              -translate-y-1/2
                              text-[#D4AF37]
                              text-sm
                              font-medium
                              pointer-events-none
                              z-10
                            "
                          >
                            ₹
                          </span>

                          <input
                            type="number"
                            min="0"
                            id="budget"
                            name="budget"
                            disabled={isSubmitting}
                            value={formData.budget}
                            onChange={handleInputChange}
                            placeholder="Enter budget"
                            className={`${inputClass(
                              'budget'
                            )} pl-10 disabled:opacity-50 disabled:cursor-not-allowed`}
                          />

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* =================================================
                      MESSAGE
                  ================================================== */}

                  <div>

                    <label
                      htmlFor="message"
                      className="field-label"
                    >
                      Additional Requirements / Message
                    </label>

                    <textarea
                      rows={5}
                      id="message"
                      name="message"
                      disabled={isSubmitting}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your creative vision, mood board, concept, or anything else..."
                      className={`${inputClass(
                        'message'
                      )} resize-none disabled:opacity-50 disabled:cursor-not-allowed`}
                    />

                  </div>

                  {/* =================================================
                      ERROR DISPLAY & SUBMIT
                  ================================================== */}

                  {submitError && (
                    <div className="text-red-400 text-xs font-sans pl-2 pb-2">
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2">

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="
                        group
                        relative
                        overflow-hidden
                        w-full
                        flex
                        items-center
                        justify-center
                        gap-3
                        py-4
                        border
                        border-[#D4AF37]
                        bg-[#D4AF37]
                        text-black
                        font-sans
                        text-[10px]
                        font-bold
                        uppercase
                        tracking-[0.3em]
                        hover:bg-white
                        hover:border-white
                        transition-all
                        duration-500
                        cursor-pointer
                        disabled:opacity-50
                        disabled:cursor-not-allowed
                      "
                    >

                      <span
                        className="
                          absolute
                          inset-0
                          bg-white
                          -translate-x-full
                          skew-x-[-20deg]
                          group-hover:translate-x-full
                          transition-transform
                          duration-700
                        "
                      />

                      <Send
                        className="
                          relative
                          z-10
                          w-4
                          h-4
                        "
                      />

                      <span className="relative z-10">
                        {isSubmitting ? 'Sending Request...' : 'Submit Request'}
                      </span>

                    </button>

                  </div>

                </motion.form>
              )}

            </AnimatePresence>

          </div>

        </div>

      </div>

      {/* =========================================================
          LOCAL STYLES
      ========================================================== */}

      <style>{`
        .field-label {
          display: block;
          margin-bottom: 8px;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #a1a1aa;
        }

        .error-text {
          margin-top: 6px;
          font-family: var(--font-sans);
          font-size: 10px;
          color: #f87171;
        }

        input[type="date"],
        input[type="time"] {
          color-scheme: dark;
        }

        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator {
          opacity: 0;
          cursor: pointer;
        }

        select option {
          background: #080808;
          color: white;
        }

        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          opacity: 0.35;
        }
      `}</style>

    </section>
  );
}