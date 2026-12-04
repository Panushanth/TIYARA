import React, { useState } from 'react';

import {
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  Calendar,
  Fuel,
  RotateCcw,
  Car
} from 'lucide-react';

import { motion } from 'framer-motion';
import './Vehicles.css';

/* IMAGE PATH */

const assetPath = (path = '') => {
  if (!path) return '';

  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }

  return (
    import.meta.env.BASE_URL +
    path.replace(/^\/?(?:TIYARA\/)?/, '')
  );
};

/* VEHICLE IMAGE - AUTOMATIC FALLBACK */

function VehicleImage({ car }) {
  const extensions = [
    'jpg',
    'webp',
    'png',
    'jpeg',
    'svg'
  ];

  const sources = [...new Set([
    assetPath(car.img),

    ...extensions.map(ext =>
      assetPath(
        `assets/images/vehicle-${car.id}.${ext}`
      )
    )
  ].filter(Boolean))];

  const [imageIndex, setImageIndex] = useState(0);

  if (imageIndex >= sources.length) {
    return (
      <div className="tv-image-missing">
        <Car size={40} />
        <small>Image not available</small>
      </div>
    );
  }

  return (
    <img
      src={sources[imageIndex]}
      alt={car.name}
      loading="lazy"
      decoding="async"
      onError={() =>
        setImageIndex(previous => previous + 1)
      }
    />
  );
}

/* INSTALLMENT CALCULATION */

export const installment = (
  price,
  deposit = 50,
  years = 5,
  rate = 12
) => {
  const p = price * (1 - deposit / 100);
  const n = years * 12;
  const r = rate / 1200;

  return r
    ? (p * r) / (1 - (1 + r) ** -n)
    : p / n;
};

/* VEHICLES PAGE */

export default function VehiclesPage({
  savedOnly,
  setSavedOnly,
  type,
  setType,
  query,
  setQuery,
  sort,
  setSort,
  fuel,
  setFuel,
  max,
  setMax,
  filtered,
  types,
  cars,
  money
}) {

  const [brand, setBrand] = useState('Any');
  const [year, setYear] = useState('Any');

  const brands = [
    ...new Set(cars.map(c => c.name.split(' ')[0]))
  ];

  const fuels = [
    ...new Set(cars.map(c => c.fuel))
  ];

  const years = [
    ...new Set(cars.map(c => String(c.year)))
  ].sort((a, b) => Number(b) - Number(a));

  const results = filtered.filter(c =>
    (
      brand === 'Any' ||
      c.name.startsWith(brand + ' ')
    ) &&
    (
      year === 'Any' ||
      String(c.year) === year
    )
  );

  const resetFilters = () => {
    setBrand('Any');
    setYear('Any');
    setSavedOnly(false);
    setType('All Vehicles');
    setQuery('');
    setFuel('Any');
    setMax(100000000);
    setSort('new');
  };

  return (
    <main className="tv-page">

      {/* HERO SECTION */}

      <section
        className="tv-hero"
        style={{
          '--tv-hero-image':
            `url("${assetPath(
              'assets/images/showroom.webp'
            )}")`
        }}
      >

        <span>TIYARA / THE COLLECTION</span>

        <h1>
          Find your <em>next drive.</em>
        </h1>

        <p>
          Explore vehicles designed around your lifestyle.
        </p>

      </section>

      <section className="tv-layout">

        {/* FILTER SECTION */}

        <aside className="tv-filter">

          <div className="tv-filter-heading">

            <h2>
              <SlidersHorizontal size={20} />
              Filters
            </h2>

            <button
              type="button"
              className="tv-reset"
              onClick={resetFilters}
            >
              <RotateCcw size={14} />
              Reset filters
            </button>

          </div>

          {/* SEARCH */}

          <label className="tv-search-label">

            Search

            <div className="tv-search">

              <Search size={17} />

              <input
                value={query}
                onChange={e =>
                  setQuery(e.target.value)
                }
                placeholder="Make or model"
              />

            </div>

          </label>

          {/* HORIZONTAL MOBILE FILTERS */}

          <div className="tv-filter-fields">

            <label>

              Brand

              <select
                value={brand}
                onChange={e =>
                  setBrand(e.target.value)
                }
              >
                {['Any', ...brands].map(v => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

            </label>

            <label>

              Vehicle type

              <select
                value={type}
                onChange={e =>
                  setType(e.target.value)
                }
              >
                {types.map(v => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

            </label>

            <label>

              Fuel

              <select
                value={fuel}
                onChange={e =>
                  setFuel(e.target.value)
                }
              >
                {['Any', ...fuels].map(v => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

            </label>

            <label>

              Year

              <select
                value={year}
                onChange={e =>
                  setYear(e.target.value)
                }
              >
                {['Any', ...years].map(v => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

            </label>

            <label className="tv-price-filter">

              <span>Maximum price</span>

              <strong>{money(max)}</strong>

              <input
                type="range"
                min="0"
                max="100000000"
                step="1000000"
                value={max}
                onChange={e =>
                  setMax(+e.target.value)
                }
              />

            </label>

          </div>

          <div className="tv-swipe-hint">
            ← Swipe to view more filters →
          </div>

          <label className="tv-check">

            <input
              type="checkbox"
              checked={savedOnly}
              onChange={e =>
                setSavedOnly(e.target.checked)
              }
            />

            Saved vehicles only

          </label>

        </aside>

        {/* VEHICLE RESULTS */}

        <div className="tv-results">

          <div className="tv-toolbar">

            <h2>
              Explore vehicles
              <small>({results.length})</small>
            </h2>

            <select
              aria-label="Sort vehicles"
              value={sort}
              onChange={e =>
                setSort(e.target.value)
              }
            >

              <option value="new">
                Newest first
              </option>

              <option value="low">
                Price: low to high
              </option>

              <option value="high">
                Price: high to low
              </option>

            </select>

          </div>

          {/* VEHICLE CARDS */}

          <div className="tv-grid">

            {results.map(c => (

              <motion.article
                key={c.id}
                layout
                className="tv-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >

                {/* CORRECTED VEHICLE IMAGE */}

                <a
                  className="tv-photo"
                  href={'#/vehicle/' + c.id}
                >

                  <VehicleImage
                    key={`${c.id}-${c.img}`}
                    car={c}
                  />

                  <span>{c.type}</span>

                </a>

                {/* VEHICLE INFORMATION */}

                <div className="tv-copy">

                  <small>ILLUSTRATIVE LISTING</small>

                  <h3>{c.name}</h3>

                  <p>

                    <Calendar size={15} />
                    {c.year}

                    <Fuel size={15} />
                    {c.fuel}

                  </p>

                  <strong>
                    {money(c.price)}
                  </strong>

                  <div className="tv-payment">

                    <small>
                      Estimated monthly · 50% down
                    </small>

                    <b>
                      {money(installment(c.price))}
                    </b>

                  </div>

                  <a
                    className="tv-cta"
                    href={'#/vehicle/' + c.id}
                  >

                    Explore vehicle

                    <ArrowUpRight size={19} />

                  </a>

                </div>

              </motion.article>

            ))}

          </div>

          {/* EMPTY STATE */}

          {!results.length && (

            <div className="tv-empty">

              <Search size={35} />

              <h3>No matching vehicles</h3>

              <p>
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
              >
                Reset filters
              </button>

            </div>

          )}

          <p className="tv-note">

            Finance estimates: 12% annual reducing
            balance, 60 months. Actual terms and
            availability must be confirmed.

          </p>

        </div>

      </section>

    </main>
  );
}