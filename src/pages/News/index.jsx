
import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  X
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import NewsCard from '../../components/NewsCard/NewsCard';

import {
  latestNews,
  newsCategories
} from '../../data/news';

import './News.css';

const PAGE_SIZE = 6;

export default function NewsPage() {
  const reduce = useReducedMotion();

  const [category, setCategory] = useState('All News');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('latest');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();

    return latestNews
      .filter(article =>
        (
          category === 'All News' ||
          article.category === category
        ) &&
        (
          article.title.toLowerCase().includes(term) ||
          article.description.toLowerCase().includes(term)
        )
      )
      .sort((a, b) =>
        sort === 'latest'
          ? new Date(b.date) - new Date(a.date)
          : new Date(a.date) - new Date(b.date)
      );
  }, [category, query, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  const visible = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function changePage(nextPage) {
    setPage(nextPage);

    document.getElementById('news-results')
      ?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'start'
      });
  }

  function resetFilters() {
    setCategory('All News');
    setQuery('');
    setSort('latest');
    setPage(1);
  }

  return (
    <main className="tiyara-news-page">

      {/* NEWS HERO */}

      <section className="news-page-hero">
        <div className="wrap news-hero-inner">

          <motion.div
            initial={reduce ? false : {
              opacity: 0,
              x: -35
            }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
          >
            <div className="news-breadcrumb">
              <a href="#/">Home</a>
              <ChevronRight size={15} />
              <span>News & Updates</span>
            </div>

            <span className="news-hero-eyebrow">
              THE TIYARA JOURNAL
            </span>

            <h1>
              Driven by
              <br />
              <em>Innovation.</em>
            </h1>

            <p>
              Discover the latest automotive stories,
              company updates, vehicle arrivals
              and expert buying guides.
            </p>

            <a
              className="news-hero-button"
              href="#/vehicles"
            >
              Explore Vehicles
              <ArrowRight size={18} />
            </a>
          </motion.div>

        </div>
      </section>

      {/* NEWS COLLECTION */}

      <section className="wrap news-page-content">

        <div className="news-page-heading">
          <span>LATEST STORIES</span>
          <h2>News & <em>Updates</em></h2>
          <p>
            Everything happening in the world
            of TIYARA Motors.
          </p>
        </div>

        {/* CATEGORY FILTER */}

        <div className="news-category-filter">
          {newsCategories.map(item => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className={
                category === item ? 'selected' : ''
              }
              onClick={() => {
                setCategory(item);
                setPage(1);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* SEARCH AND SORT */}

        <div className="news-toolbar">

          <div className="news-search-input">
            <Search size={20} />

            <input
              type="search"
              aria-label="Search news"
              placeholder="Search news and articles..."
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />

            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery('');
                  setPage(1);
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>

          <select
            aria-label="Sort news"
            value={sort}
            onChange={e => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="latest">
              Latest First
            </option>
            <option value="oldest">
              Oldest First
            </option>
          </select>

        </div>

        <div
          id="news-results"
          className="news-result-count"
          aria-live="polite"
        >
          Showing {filtered.length} articles
        </div>

        {/* ARTICLE GRID */}

        {visible.length > 0 ? (
          <div className="news-page-grid">
            {visible.map((article, index) => (
              <NewsCard
                key={article.id}
                article={article}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="news-empty">
            <Newspaper size={50} />

            <h3>No articles found</h3>

            <p>
              Try another search or category.
            </p>

            <button onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}

        {/* PAGINATION */}

        {totalPages > 1 && (
          <div className="news-pagination">

            <button
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
            >
              <ChevronLeft size={20} />
            </button>

            {Array.from(
              { length: totalPages },
              (_, i) => i + 1
            ).map(number => (
              <button
                key={number}
                aria-current={
                  page === number ? 'page' : undefined
                }
                className={
                  page === number ? 'selected' : ''
                }
                onClick={() => changePage(number)}
              >
                {number}
              </button>
            ))}

            <button
              aria-label="Next page"
              disabled={page === totalPages}
              onClick={() => changePage(page + 1)}
            >
              <ChevronRight size={20} />
            </button>

          </div>
        )}

      </section>
    </main>
  );
}
