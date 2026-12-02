import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { formatNewsDate } from '../../data/news';
import './NewsCard.css';

export default function NewsCard({ article, index = 0 }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="tiyara-news-card"
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.55,
        delay: reduce ? 0 : (index % 3) * 0.12
      }}
    >
      <a
        className="tn-card-image"
        href={`#/news/${article.id}`}
        aria-label={article.title}
      >
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          onError={e => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/TIYARA/assets/images/showroom.webp';
          }}
        />

        <span className="tn-category">
          {article.category}
        </span>

        <div className="tn-image-overlay" />

        <time className="tn-date" dateTime={article.date}>
          <CalendarDays size={17} />
          {formatNewsDate(article.date)}
        </time>

        <span className="tn-image-arrow">
          <ArrowUpRight size={23} />
        </span>
      </a>

      <div className="tn-card-content">
        <h3>
          <a href={`#/news/${article.id}`}>
            {article.title}
          </a>
        </h3>

        <p>{article.description}</p>

        <a
          className="tn-read-more"
          href={`#/news/${article.id}`}
        >
          Read More
          <ArrowUpRight size={18} />
        </a>
      </div>
    </motion.article>
  );
}