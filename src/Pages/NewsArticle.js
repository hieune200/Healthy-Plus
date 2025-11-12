import React from 'react';
import { useParams, Link } from 'react-router-dom';
import newsItems from '../data/news';
import { useTranslation } from 'react-i18next';
import '../Styles/News.css';

function NewsArticle(){
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  function L(field) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    if (typeof field === 'object') return field[i18n.language] || field.en || field.vi || '';
    return String(field);
  }
  const item = newsItems.find(n => n.slug === slug);
  if(!item) return (<div style={{padding:24}}>Không tìm thấy bài viết. <Link to="/tin-tuc">{t('latest_news')}</Link></div>);

  // If the item exists but has no content, show a friendly message instead of an empty page
  if(item && (!item.content || String(item.content).trim().length === 0)){
    return (
      <div className="news-article page">
        <div className="container" style={{padding:24}}>
          <h2>{L(item.title) || t(item.titleKey,'')}</h2>
          <p style={{color:'#6b7c82'}}>Bài viết hiện chưa có nội dung chi tiết.</p>
          <p><Link to="/tin-tuc">← {t('latest_news')}</Link></p>
        </div>
      </div>
    );
  }

  const title = L(item.title) || t(item.titleKey,'');
  const excerpt = L(item.excerpt) || t(item.excerptKey,'');

  // derive or use provided metadata
  const author = item.author || 'Health Plus';
  const category = item.category || item.hub || '';
  const tags = item.tags || [];
  const raw = (item.content || excerpt || '').replace(/<[^>]*>/g, '');
  const wordCount = raw.split(/\s+/).filter(Boolean).length;
  const readingMinutes = item.readingTime || Math.max(1, Math.round(wordCount / 200));

  return (
    <div className="news-article page">
      <div className="container">
        <div className="news-article-grid">
          <main className="news-article-main">
            <h1 className="news-article-title">{title}</h1>
            <div className="article-meta-top">
              <span className="meta-author">{author}</span>
              <span className="meta-sep">•</span>
              <span className="meta-date">{item.date}</span>
              <span className="meta-sep">•</span>
              <span className="meta-time">{readingMinutes} phút đọc</span>
              {category ? (<><span className="meta-sep">•</span><span className="meta-category">{category}</span></>) : null}
            </div>
            <div className="news-article-thumb" aria-hidden>
              {item.img && <img src={item.img} alt={item.alt || title || ''} />}
            </div>
            <div className="news-article-body" dangerouslySetInnerHTML={{__html: item.content || excerpt}} />
            {tags && tags.length>0 && (
              <div className="article-tags" aria-label="Tags">
                {tags.map((tag)=> <Link key={tag} to={`/tin-tuc?tag=${encodeURIComponent(tag)}`} className="tag">{tag}</Link>)}
              </div>
            )}

            <div className="article-share">
              <a className="share-link" href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(window.location.href)}`}>Email</a>
              <a className="share-link" target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}>Facebook</a>
              <a className="share-link" target="_blank" rel="noreferrer" href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(title)}`}>LinkedIn</a>
            </div>
            <p style={{marginTop:18}}><Link to="/tin-tuc">← {t('latest_news')}</Link></p>
          </main>
          <aside className="news-article-side">
            <div className="side-box">
              <h4>{t('latest_news')}</h4>
              <ul className="side-list">
                {newsItems.filter(n=>n.slug !== item.slug).slice(0,6).map((n, i)=> (
                  <li key={n.slug} className="side-item">
                    <Link to={n.slug ? `/tin-tuc/${n.slug}` : n.href} className="side-link">
                      <span className="side-thumb">{n.img && <img src={n.img} alt={n.alt || L(n.title) || ''} />}</span>
                      <span className="side-title">{L(n.title) || t(n.titleKey,'')}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default NewsArticle;
