import React from 'react';
import { Link } from 'react-router-dom';
import newsItems from '../data/news';
import '../Styles/News.css';
import { useTranslation } from 'react-i18next';

function NewsCard({ item }){
  const { t, i18n } = useTranslation();
  const lang = i18n && i18n.language ? i18n.language : 'vi';
  const L = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.en || field.vi || '';
  };
  const readLabel = (item.href && item.href.includes('/documents')) ? 'Xem chi tiết' : 'Đọc thêm';
  return (
    <article className="news-card">
      <div className="news-thumb" aria-hidden>
        {item.img ? <img src={item.img} alt={item.alt || L(item.title) || ''} loading="lazy" /> : <div className="thumb-placeholder" />}
      </div>
      <div className="news-body">
        <div className="news-header-row">
          <h4 className="news-title">{L(item.title) || t(item.titleKey) || item.slug}</h4>
          <div className="news-date"><time>{item.date}</time></div>
        </div>
        <div className="news-divider" aria-hidden />
        <p className="news-excerpt large">{L(item.excerpt) || t(item.excerptKey) || ''}</p>
        <div className="news-footer">
          <a className="news-read" href={item.href || '#'}>{readLabel}</a>
        </div>
      </div>
    </article>
  );
}

export default function LatestNews({ limit = 3 }){
  const items = newsItems.slice(0, limit);
  return (
    <section className="latest-news">
      <div className="ln-header"><h3>Tin mới nhất</h3></div>
      <div className="ln-grid">
        {items.map(it => <NewsCard key={it.slug} item={it} />)}
      </div>
      <div className="ln-footer">
        <Link to="/tin-tuc" className="news-load-more primary">
          <span className="btn-text">Xem thêm</span>
          <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden focusable="false" width="18" height="18">
            <path d="M10.5 7.5l4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
 
