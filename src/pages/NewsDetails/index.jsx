
import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  Facebook,
  MessageCircle,
  Link2,
  Check
} from 'lucide-react';

import { motion, useReducedMotion } from 'framer-motion';

import NewsCard from '../../components/NewsCard/NewsCard';

import {
  latestNews,
  formatNewsDate
} from '../../data/news';

import './NewsDetails.css';

export default function NewsDetailsPage({ route }) {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const slug = route.split('/')[2];

  const article = latestNews.find(
    item => item.id === slug
  );

  useEffect(() => {
    setCopied(false);
  }, [slug]);

  useEffect(() => {
    if (!article) return;

    document.title =
      `${article.title} | TIYARA Motors`;

    let meta = document.querySelector(
      'meta[name="description"]'
    );

    const created = !meta;

    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }

    const previous = meta.content;
    meta.content = article.description;

    return () => {
      if (created) {
        meta.remove();
      } else {
        meta.content = previous;
      }
    };
  }, [article]);

  if (!article) {
    return (
      <main className="wrap section">
        <h1>Article not found</h1>
        <p>This news article is unavailable.</p>
        <a className="primary" href="#/news">
          Back to News
        </a>
      </main>
    );
  }

  const related = latestNews
    .filter(item => item.id !== article.id)
    .sort((a, b) =>
      Number(b.category === article.category) -
      Number(a.category === article.category)
    )
    .slice(0, 3);

  const shareUrl = window.location.href;

  const wordCount = article.content
    .join(' ')
    .split(/\s+/).length;

  const readTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  );

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      window.prompt('Copy this article link:', shareUrl);
    }
  }

  return (
    <main className="news-details-page">

      <section className="wrap news-detail-container">

        <a className="nd-back" href="#/news">
          <ArrowLeft size={18} />
          Back to News
        </a>

        <motion.div
          className="nd-heading"
          initial={reduce ? false : {
            opacity: 0,
            y: 25
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
        >
          <span className="nd-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p>{article.description}</p>

          <div className="nd-meta">

            <span>
              <CalendarDays size={17} />
              {formatNewsDate(article.date)}
            </span>

            <span>
              <Clock size={17} />
              {readTime} min read
            </span>

          </div>
        </motion.div>

        <div className="nd-cover">
          <img
            src={article.image}
            alt={article.title}
            onError={e => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                '/TIYARA/assets/images/showroom.webp';
            }}
          />
        </div>

        <div className="nd-layout">

          <article className="nd-article">

            {article.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <div className="nd-article-footer">
              <span>TIYARA MOTORS JOURNAL</span>

              <div className="nd-share">

                <a
                  href={
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                >
                  <Facebook size={19} />
                </a>

                <a
                  href={
                    `https://wa.me/?text=${encodeURIComponent(
                      article.title + ' ' + shareUrl
                    )}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                >
                  <MessageCircle size={19} />
                </a>

                <button
                  onClick={copyLink}
                  aria-label="Copy article link"
                >
                  {copied
                    ? <Check size={19} />
                    : <Link2 size={19} />
                  }
                </button>

              </div>

              <span role="status">
                {copied ? 'Link copied' : ''}
              </span>

            </div>

          </article>

          {/* SIDEBAR */}

          <aside className="nd-sidebar">

            <div className="nd-contact-card">
              <span>YOUR NEXT JOURNEY</span>

              <h3>
                Find Your <em>Perfect Car.</em>
              </h3>

              <p>
                Explore our vehicle collection
                and contact our team.
              </p>

              <a href="#/vehicles">
                Browse Vehicles
                <ArrowRight size={17} />
              </a>

              <a href="#/contact">
                Contact Us
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="nd-latest">
              <h3>Latest News</h3>

              {related.map(item => (
                <a
                  key={item.id}
                  href={`#/news/${item.id}`}
                  className="nd-latest-item"
                >
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                  />

                  <div>
                    <small>
                      {formatNewsDate(item.date)}
                    </small>
                    <strong>{item.title}</strong>
                  </div>
                </a>
              ))}
            </div>

          </aside>

        </div>

      </section>

      {/* RELATED NEWS */}

      <section className="wrap nd-related">
        <div className="nd-related-heading">
          <h2>Related <em>News</em></h2>
          <a href="#/news">
            View All <ArrowRight size={17} />
          </a>
        </div>

        <div className="nd-related-grid">
          {related.map((item, index) => (
            <NewsCard
              key={item.id}
              article={item}
              index={index}
            />
          ))}
        </div>
      </section>

    </main>
  );
}
