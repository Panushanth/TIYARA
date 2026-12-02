
import React, { useEffect, useState } from 'react';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from 'framer-motion';

import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  MapPin,
  MessageCircle,
  ShieldCheck,
  CarFront,
  ChevronRight,
  Headphones
} from 'lucide-react';

import './Footer.css';

const quickLinks = [
  { name: 'Home', path: '#/' },
  { name: 'Our Vehicles', path: '#/vehicles' },
  { name: 'About Us', path: '#/about' },
  { name: 'Contact Us', path: '#/contact' }
];

const serviceLinks = [
  { name: 'Automotive Services', path: '#/services' },
  { name: 'Finance Calculator', path: '#/finance' },
  { name: 'Request a Quote', path: '#/quote' },
  { name: 'Explore Vehicles', path: '#/vehicles' }
];

export default function Footer() {

  const reduce = useReducedMotion();

  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {

    const handleScroll = () => {
      setShowTop(window.scrollY > 350);
    };

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      );
    };

  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduce ? 'instant' : 'smooth'
    });
  };

  const reveal = {
    initial: reduce ? false : {
      opacity: 0,
      y: 25
    },
    whileInView: {
      opacity: 1,
      y: 0
    },
    viewport: {
      once: true,
      amount: 0.15
    }
  };

  return (

    <footer className="tiyara-footer">

      {/* ===============================
          PREMIUM CTA SECTION
      =============================== */}

     
{/* ===============================
    PREMIUM CINEMATIC VIDEO SECTION
=============================== */}

<section
  className="tf-video-section"
  aria-label="TIYARA Motors showroom video"
>
  {/* Full background video */}

  <video
    className="tf-background-video"
    src={`${import.meta.env.BASE_URL}assets/videos/footer-showroom.mp4`}
    autoPlay={!reduce}
    muted
    loop
    playsInline
    controls={reduce}
    preload="metadata"
    aria-label="TIYARA Motors automotive showcase"
  />

  {/* Cinematic overlay */}

  <div
    className="tf-video-overlay"
    aria-hidden="true"
  />

  {/* Animated content */}

  <div className="tf-container tf-video-layout">

    <motion.div
      className="tf-video-content"
      initial={
        reduce
          ? false
          : { opacity: 0, y: 35 }
      }
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.2
      }}
      transition={{
        duration: reduce ? 0 : 0.8
      }}
    >

      <motion.span
        className="tf-video-eyebrow"
        {...reveal}
      >
        <span />
        YOUR NEXT JOURNEY
      </motion.span>

      <motion.h2
        {...reveal}
        transition={{
          duration: 0.7,
          delay: reduce ? 0 : 0.15
        }}
      >
        Drive Your
        <em>Dream Today.</em>
      </motion.h2>

      <motion.p
        {...reveal}
        transition={{
          duration: 0.7,
          delay: reduce ? 0 : 0.25
        }}
      >
        Discover exceptional vehicles.
        Experience quality, confidence
        and a better automotive journey
        with TIYARA Motors.
      </motion.p>

      <motion.div
        className="tf-video-actions"
        {...reveal}
        transition={{
          duration: 0.7,
          delay: reduce ? 0 : 0.35
        }}
      >

        <a
          href="#/vehicles"
          className="tf-primary"
        >
          Explore Vehicles
          <ArrowUpRight size={19} />
        </a>

        <a
          href="#/contact"
          className="tf-secondary"
        >
          <MessageCircle size={19} />
          Talk to Us
        </a>

      </motion.div>

    </motion.div>

  </div>

  {/* Premium branding */}

  <div className="tf-video-brand">
    <span className="tf-status-dot" />
    PREMIUM AUTOMOTIVE EXPERIENCE
  </div>

  {/* Animated bottom LED */}

  <div
    className="tf-led-border tf-video-led"
    aria-hidden="true"
  />

</section>

      {/* ===============================
          TRUST STRIP
      =============================== */}

      <div className="tf-trust-strip">

        <div className="tf-container tf-trust-grid">

          <div className="tf-trust-item">
            <CarFront size={27} />
            <div>
              <strong>Quality Vehicles</strong>
              <span>Explore our collection</span>
            </div>
          </div>

          <div className="tf-trust-item">
            <ShieldCheck size={27} />
            <div>
              <strong>Customer Confidence</strong>
              <span>Driven by trust</span>
            </div>
          </div>

          <div className="tf-trust-item">
            <Headphones size={27} />
            <div>
              <strong>Dedicated Support</strong>
              <span>Here to assist you</span>
            </div>
          </div>

        </div>

      </div>

      {/* ===============================
          MAIN FOOTER CONTENT
      =============================== */}

      <div className="tf-container tf-main-grid">

        {/* Company Information */}

        <motion.div
          className="tf-company"
          {...reveal}
          transition={{ duration: 0.6 }}
        >

          <a href="#/" className="tf-brand">

            <img
              src="/TIYARA/assets/images/logo.jpg"
              alt="TIYARA Motors Logo"
              loading="lazy"
            />

            <div>
              <strong>TIYARA MOTORS</strong>
              <small>— (PVT) LTD —</small>
            </div>

          </a>

          <p className="tf-company-description">
            Your destination for automotive
            excellence. Discover vehicles that
            complement your lifestyle and
            experience a journey built around you.
          </p>

          <div className="tf-brand-tagline">
            <span />
            Driven by quality. Defined by trust.
          </div>

        </motion.div>

        {/* Quick Links */}

        <motion.div
          className="tf-link-column"
          {...reveal}
          transition={{
            duration: 0.6,
            delay: reduce ? 0 : 0.1
          }}
        >

          <h3>Quick Links</h3>

          <div className="tf-heading-line" />

          {quickLinks.map(link => (

            <a
              key={link.path}
              href={link.path}
              className="tf-footer-link"
            >
              <ChevronRight size={15} />
              <span>{link.name}</span>
            </a>

          ))}

        </motion.div>

        {/* Services */}

        <motion.div
          className="tf-link-column"
          {...reveal}
          transition={{
            duration: 0.6,
            delay: reduce ? 0 : 0.2
          }}
        >

          <h3>Our Services</h3>

          <div className="tf-heading-line" />

          {serviceLinks.map(link => (

            <a
              key={link.path}
              href={link.path}
              className="tf-footer-link"
            >
              <ChevronRight size={15} />
              <span>{link.name}</span>
            </a>

          ))}

        </motion.div>

        {/* Contact */}

        <motion.div
          className="tf-contact-column"
          {...reveal}
          transition={{
            duration: 0.6,
            delay: reduce ? 0 : 0.3
          }}
        >

          <h3>Get in Touch</h3>

          <div className="tf-heading-line" />

          <a
            href="#/contact"
            className="tf-contact-item"
          >

            <span className="tf-contact-icon">
              <MapPin size={20} />
            </span>

            <div>
              <small>Visit Our Showroom</small>
              <strong>Sri Lanka</strong>
            </div>

          </a>

          <a
            href="#/contact"
            className="tf-contact-item"
          >

            <span className="tf-contact-icon">
              <MessageCircle size={20} />
            </span>

            <div>
              <small>Have a Question?</small>
              <strong>Contact Our Team</strong>
            </div>

          </a>

          <a
            href="#/quote"
            className="tf-contact-button"
          >
            Send an Enquiry
            <ArrowRight size={17} />
          </a>

        </motion.div>

      </div>

      {/* ===============================
          COPYRIGHT SECTION
      =============================== */}

      <div className="tf-bottom">

        <div className="tf-container tf-bottom-layout">

          <div className="tf-copyright">

            <span>
              © {new Date().getFullYear()}
              {' '}TIYARA Motors (Pvt) Ltd.
            </span>

            <small>
              Demo inventory and prices are illustrative.
            </small>

          </div>

          <div className="tf-developer">

            <span>Designed & Developed by</span>

            <a
              href="https://www.xyphoraprime.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Xyphora Prime (Pvt) Ltd
              <ArrowUpRight size={14} />
            </a>

          </div>

        

        </div>

      </div>

      {/* Floating Scroll To Top */}

      {showTop && (

        <motion.button
          type="button"
          className="tf-floating-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={
            reduce
              ? false
              : { opacity: 0, scale: 0.8 }
          }
          animate={{
            opacity: 1,
            scale: 1
          }}
          whileHover={
            reduce ? {} : { scale: 1.08 }
          }
        >

          <svg
            className="tf-progress-ring"
            viewBox="0 0 52 52"
            aria-hidden="true"
          >

            <circle
              cx="26"
              cy="26"
              r="23"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.15"
            />

            <motion.circle
              cx="26"
              cy="26"
              r="23"
              fill="none"
              stroke="#ed2330"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />

          </svg>

          <ArrowUp size={21} />

        </motion.button>

      )}

    </footer>

  );
}
