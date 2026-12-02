
import React from 'react';

import {
  motion,
  useReducedMotion
} from 'framer-motion';

import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  ShieldCheck,
  Target,
  Eye,
  Gem,
  Handshake,
  Headphones,
  CheckCircle2,
  Search,
  MessageCircle,
  KeyRound,
  MapPin,
  ChevronRight
} from 'lucide-react';

import './About.css';

const images = {
  showroom: '/TIYARA/assets/images/about/showroom.webp',
  hero: '/TIYARA/assets/images/about/hero.webp',
  vehicle: '/TIYARA/assets/images/about/vehicle.webp'
};

// Mission, Vision and Values

const principles = [
  {
    number: '01',
    icon: Target,
    title: 'Our Mission',
    description:
      'To make vehicle ownership simpler by providing clear information, quality vehicle choices and customer-focused automotive services.'
  },
  {
    number: '02',
    icon: Eye,
    title: 'Our Vision',
    description:
      'To become a trusted automotive destination in Sri Lanka, recognised for customer satisfaction, professionalism and transparency.'
  },
  {
    number: '03',
    icon: Gem,
    title: 'Our Values',
    description:
      'Integrity, responsibility, transparency and respect guide our approach to every customer and every automotive journey.'
  }
];

// Why Choose Us

const advantages = [
  {
    icon: CarFront,
    title: 'Quality Vehicle Choices',
    description:
      'Explore a range of vehicles suited to different lifestyles, preferences and driving requirements.'
  },
  {
    icon: ShieldCheck,
    title: 'Customer Confidence',
    description:
      'Make informed decisions with clear vehicle information and a customer-first approach.'
  },
  {
    icon: Handshake,
    title: 'Transparent Approach',
    description:
      'We aim to keep communication straightforward throughout your vehicle selection journey.'
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description:
      'Our team is here to assist with vehicle enquiries, available services and your next steps.'
  }
];

// Customer Journey

const journey = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description:
      'Explore our vehicle collection and find a vehicle that suits your lifestyle.'
  },
  {
    number: '02',
    icon: MessageCircle,
    title: 'Connect',
    description:
      'Contact our team to discuss your requirements and vehicle preferences.'
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Choose',
    description:
      'Review vehicle information, available options and relevant arrangements.'
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Confirm',
    description: 'Confirm your vehicle selection.'
  },
  {
    number: '05',
    icon: KeyRound,
    title: 'Drive',
    description:
      'Take the next step towards your automotive ownership journey.'
  }
];

function AnimatedHeading({ text, offset = 0 }) {

  return (
    <span className="ta-letter-line" aria-hidden="true">

      {Array.from(text).map((letter, index) => (

        <span
          className="ta-letter"
          key={index}
          style={{
            '--letter-index': index + offset
          }}
        >
          {letter === ' ' ? '\u00a0' : letter}
        </span>

      ))}

    </span>
  );
}

export default function AboutPage() {

  const reduce = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: 35
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.12
      }
    }
  };

  const animationProps = {
    initial: reduce ? false : 'hidden',
    whileInView: 'visible',
    viewport: {
      once: true,
      amount: 0.15
    }
  };

  return (

    <main className="tiyara-about">

      {/* ===================================
          CINEMATIC HERO
      =================================== */}

      <section className="ta-hero">

        <motion.div
          className="ta-hero-image"
          style={{
            backgroundImage: `url("${images.hero}")`
          }}
          initial={
            reduce ? false : { scale: 1.08 }
          }
          animate={{ scale: 1 }}
          transition={{ duration: 1.8 }}
        />

        <div className="ta-hero-overlay" />

        <div className="ta-hero-grid" />

        <motion.div
          className="ta-container ta-hero-content"
          variants={stagger}
          initial={reduce ? false : 'hidden'}
          animate="visible"
        >

          <motion.div
            className="ta-breadcrumb"
            variants={reveal}
          >

            <a href="#/">Home</a>

            <ChevronRight size={14} />

            <span>About Us</span>

          </motion.div>

          <motion.span
            className="ta-eyebrow"
            variants={reveal}
          >
            <i />
            THE TIYARA EXPERIENCE
          </motion.span>

          <h1 aria-label="More Than Cars. Driven by Trust.">

            <AnimatedHeading
              text="More Than Cars."
            />

            <em>
              <AnimatedHeading
                text="Driven by Trust."
                offset={15}
              />
            </em>

          </h1>

          <motion.p variants={reveal}>
            Your journey towards exceptional automotive
            ownership starts with the right choice.
            Discover the TIYARA Motors experience.
          </motion.p>

          <motion.div
            className="ta-actions"
            variants={reveal}
          >

            <a
              href="#/vehicles"
              className="ta-primary"
            >
              Explore Our Vehicles
              <ArrowUpRight size={19} />
            </a>

            <a
              href="#/contact"
              className="ta-outline"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </a>

          </motion.div>

        </motion.div>

        <div className="ta-hero-caption">

          <MapPin size={16} />

          <span>SRI LANKA</span>

        </div>

        <div className="ta-led-line" />

      </section>

      {/* ===================================
          COMPANY INTRODUCTION
      =================================== */}

      <section className="ta-section">

        <div className="ta-container ta-company-grid">

          <motion.div
            className="ta-company-visual"
            variants={reveal}
            {...animationProps}
          >

            <div className="ta-image-frame">

              <img
                src={images.showroom}
                alt="Illustrative premium automotive showroom"
                loading="lazy"
              />

              <div className="ta-image-overlay" />
              <span className="ta-illustration">Illustrative showroom</span>

            </div>

            <div className="ta-image-corner" />

            <div className="ta-image-label">

              <CarFront size={28} />

              <div>
                <strong>TIYARA MOTORS</strong>
                <span>Automotive Excellence</span>
              </div>

            </div>

          </motion.div>

          <motion.div
            className="ta-company-content"
            variants={stagger}
            {...animationProps}
          >

            <motion.span
              className="ta-eyebrow"
              variants={reveal}
            >
              <i />
              WHO WE ARE
            </motion.span>

            <motion.h2 variants={reveal}>
              Passion for
              <em> Automotive Excellence.</em>
            </motion.h2>

            <motion.p variants={reveal}>
              TIYARA Motors (Pvt) Ltd is an automotive
              business focused on making the process of
              choosing and owning a vehicle more
              straightforward and customer-friendly.
            </motion.p>

            <motion.p variants={reveal}>
              We believe that a vehicle represents more
              than transportation. It reflects your
              lifestyle, ambitions and the journeys
              you look forward to experiencing.
            </motion.p>

            <motion.p variants={reveal}>
              Our approach brings together vehicle
              choices, clear communication and
              dedicated customer assistance to help
              you make informed decisions.
            </motion.p>

            <motion.div
              className="ta-check-list"
              variants={stagger}
            >

              {[
                'Customer-first approach',
                'Transparent vehicle information',
                'Professional customer assistance',
                'A straightforward automotive experience'
              ].map(item => (

                <motion.div
                  key={item}
                  variants={reveal}
                >
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </motion.div>

              ))}

            </motion.div>

            <motion.a
              href="#/contact"
              className="ta-text-link"
              variants={reveal}
            >
              Get to Know Us
              <ArrowRight size={19} />
            </motion.a>

          </motion.div>

        </div>

      </section>

      <section className="ta-section ta-leadership">
        <div className="ta-container ta-owner-grid">
          <motion.div className="ta-owner-portrait" variants={reveal} {...animationProps}>
            <div className="ta-owner-halo" aria-hidden="true" />
            <span className="ta-owner-watermark" aria-hidden="true">TIYARA</span>
            <img src="/TIYARA/assets/images/about/owner.png" alt="Owner of TIYARA Motors" loading="lazy" />
            <div className="ta-owner-label"><strong>TIYARA Motors</strong><span>Owner · Leadership</span></div>
          </motion.div>
          <motion.div className="ta-owner-copy" variants={stagger} {...animationProps}>
            <motion.span className="ta-eyebrow" variants={reveal}><i /> MEET OUR LEADERSHIP</motion.span>
            <motion.h2 variants={reveal}>Driven by passion.<br/><em>Built on trust.</em></motion.h2>
            <motion.p variants={reveal}>At TIYARA Motors, our leadership is focused on making the automotive journey more approachable, transparent and customer-friendly.</motion.p>
            <motion.p variants={reveal}>Our commitment is to help customers explore their options with confidence, through clear communication and professional assistance.</motion.p>
            <motion.div className="ta-owner-signature" variants={reveal}><strong>Owner</strong><span>TIYARA Motors (Pvt) Ltd</span></motion.div>
            <motion.a className="ta-text-link" href="#/contact" variants={reveal}>Connect with our team <ArrowRight size={19}/></motion.a>
          </motion.div>
        </div>
      </section>

      {/* ===================================
          MISSION / VISION / VALUES
      =================================== */}

      <section className="ta-section ta-principles">

        <div className="ta-container">

          <motion.div
            className="ta-section-heading"
            variants={reveal}
            {...animationProps}
          >

            <span className="ta-eyebrow">
              <i />
              OUR FOUNDATION
            </span>

            <h2>
              What <em>Drives Us.</em>
            </h2>

            <p>
              The principles behind our automotive
              approach and customer relationships.
            </p>

          </motion.div>

          <motion.div
            className="ta-principles-grid"
            variants={stagger}
            {...animationProps}
          >

            {principles.map(item => {

              const Icon = item.icon;

              return (

                <motion.article
                  key={item.number}
                  className="ta-principle-card"
                  variants={reveal}
                  whileHover={
                    reduce ? {} : { y: -8 }
                  }
                >

                  <span className="ta-card-number">
                    {item.number}
                  </span>

                  <div className="ta-card-icon">
                    <Icon size={32} strokeWidth={1.6} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="ta-card-line" />

                </motion.article>

              );
            })}

          </motion.div>

        </div>

      </section>

      {/* ===================================
          WHY CHOOSE TIYARA MOTORS
      =================================== */}

      <section className="ta-section ta-difference">

        <div className="ta-container">

          <motion.div
            className="ta-section-heading"
            variants={reveal}
            {...animationProps}
          >

            <span className="ta-eyebrow">
              <i />
              THE TIYARA DIFFERENCE
            </span>

            <h2>
              Why Choose <em>TIYARA Motors?</em>
            </h2>

            <p>
              An automotive experience built around
              your requirements and confidence.
            </p>

          </motion.div>

          <div className="ta-difference-grid">

            <motion.div
              className="ta-feature-grid"
              variants={stagger}
              {...animationProps}
            >

              {advantages.map(item => {

                const Icon = item.icon;

                return (

                  <motion.article
                    className="ta-feature-card"
                    key={item.title}
                    variants={reveal}
                  >

                    <div className="ta-feature-icon">
                      <Icon size={27} />
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </motion.article>

                );
              })}

            </motion.div>

            <motion.div
              className="ta-car-visual"
              variants={reveal}
              {...animationProps}
            >

              <div className="ta-car-glow" />

              <div className="ta-car-ring ring-one" />

              <div className="ta-car-ring ring-two" />

              <motion.img
                src={images.vehicle}
                alt="Premium Mercedes-Benz vehicle"
                loading="lazy"
                initial={
                  reduce ? false : {
                    x: 50,
                    opacity: 0
                  }
                }
                whileInView={{
                  x: 0,
                  opacity: 1
                }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
              />

              <div className="ta-car-caption">
                <span />
                DRIVEN BY QUALITY
              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ===================================
          CUSTOMER JOURNEY
      =================================== */}

      <section className="ta-section ta-journey">

        <div className="ta-container">

          <motion.div
            className="ta-section-heading"
            variants={reveal}
            {...animationProps}
          >

            <span className="ta-eyebrow">
              <i />
              YOUR AUTOMOTIVE JOURNEY
            </span>

            <h2>
              From Discovery <em>to the Drive.</em>
            </h2>

            <p>
              Five straightforward steps towards
              finding your next vehicle.
            </p>

          </motion.div>

          <motion.div
            className="ta-journey-grid"
            variants={stagger}
            {...animationProps}
          >

            {journey.map(item => {

              const Icon = item.icon;

              return (

                <motion.article
                  className="ta-journey-step"
                  key={item.number}
                  variants={reveal}
                >

                  <div className="ta-step-icon">

                    <Icon size={30} />

                    <span>{item.number}</span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </motion.article>

              );
            })}

          </motion.div>

        </div>

      </section>

      {/* ===================================
          FINAL CALL TO ACTION
      =================================== */}

      <section className="ta-section ta-final-section">

        <motion.div
          className="ta-container ta-final-cta"
          variants={reveal}
          {...animationProps}
        >

          <div className="ta-final-image" />

          <div className="ta-final-content">

            <span className="ta-eyebrow">
              <i />
              YOUR NEXT CHAPTER
            </span>

            <h2>
              Your Next Journey
              <em> Starts Here.</em>
            </h2>

            <p>
              Discover our vehicle collection or
              speak with our team to find the
              right automotive solution for you.
            </p>

            <div className="ta-actions">

              <a
                className="ta-primary"
                href="#/vehicles"
              >
                Browse Vehicles
                <ArrowRight size={19} />
              </a>

              <a
                className="ta-outline"
                href="#/quote"
              >
                Request a Quote
                <ArrowUpRight size={19} />
              </a>

            </div>

          </div>

          <div className="ta-led-line" />

        </motion.div>

      </section>

    </main>

  );
}
