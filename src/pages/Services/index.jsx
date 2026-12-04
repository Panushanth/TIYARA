
import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Services.css';

const imagePath = `${import.meta.env.BASE_URL}assets/images/`;

export default function ServicesPage({
  go,
  quote,
  services,
  icons,
  descriptions
}) {
  return (
    <main className="ts-page">

      {/* HERO SECTION */}

      <section className="ts-hero">

        <div className="ts-hero-image">
          <img
            src={`${imagePath}service.png`}
            alt="TIYARA Motors automotive services"
          />
        </div>

        <div className="ts-hero-content">

          <span>TIYARA / OWNERSHIP EXPERIENCE</span>

          <h1>
            Beyond the <em>drive.</em>
          </h1>

          <p>
            From choosing your next vehicle to ownership
            support, explore our automotive services.
          </p>

          <a className="primary" href="#/contact">
            Talk to our team
            <ArrowRight size={21} />
          </a>

        </div>

      </section>

      {/* SERVICES SECTION */}

      <section className="wrap ts-content">

        <span className="eyebrow">OUR EXPERTISE</span>

        <h2>
          Care for every <em>journey.</em>
        </h2>

        <div className="ts-grid">

          {services.map((s, i) => {

            const Icon = icons[i];

            return (
              <motion.article
                key={s}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >

                <img
                  src={`${imagePath}service-${i}.png`}
                  alt={s}
                  loading="lazy"
                />

                <div>

                  {Icon && <Icon size={27} />}

                  <small>
                    {String(i + 1).padStart(2, '0')}
                  </small>

                  <h3>{s}</h3>

                  <p>{descriptions[i]}</p>

                  <button
                    onClick={() =>
                      i === 0
                        ? go('/vehicles')
                        : i === 2
                        ? go('/finance')
                        : quote(s)
                    }
                  >
                    Explore service
                    <ArrowUpRight size={18} />
                  </button>

                </div>

              </motion.article>
            );
          })}

        </div>

      </section>

    </main>
  );
}
