import React from 'react';
import newsItems from '../data/news';
import '../Styles/News.css';
import '../Styles/NewLinks.css';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

function News() {
  const { t } = useTranslation();
  const lang = (typeof t === 'function' && t.i18n && t.i18n.language) ? t.i18n.language : 'vi';

  function L(field){
    if(!field) return '';
    if(typeof field === 'string') return field;
    return field[lang] || field.en || field.vi || '';
  }
  // Filter out items that don't have HTML content (empty or missing)
  const visibleNews = newsItems.filter(n => n && n.content && String(n.content).trim().length > 0);
  const removedNews = newsItems.filter(n => !(n && n.content && String(n.content).trim().length > 0));

  if (removedNews.length > 0) {
    // helpful console note for developers to see which items were excluded from listing
    // (won't affect production UI beyond not showing them)
    // eslint-disable-next-line no-console
    console.info('News: excluded items without content:', removedNews.map(x => x.slug || x.title));
  }

  return (
    <div className="page news-page">
      <Navbar />
      {/* Use a local hero image from Assets folder */}
      <header className="news-hero" style={{
        backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.22)), url(${require('../Assets/news/hospital1.jpg')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="container">
          <nav className="breadcrumb"><Link to="/">{t('home')}</Link> <span> / </span> <strong>{t('latest_news')}</strong></nav>
          <h1 className="news-hero-title">{t('latest_news')}</h1>
          <p className="news-hero-sub">{t('news_subhead','Tin tức và cập nhật từ Health Plus')}</p>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 28, paddingBottom: 40 }}>
        <div className="news-list-grid">
          <section className="news-list-left">
            <div className="news-list-cards">
              {visibleNews.map((it)=> (
                <article key={it.slug} className="news-list-card">
                  <div className="news-list-thumb"><img src={it.img || require('../Assets/news/hospital1.jpg')} alt={it.alt || L(it.title) || ''} /></div>
                  <div className="news-list-content">
                    <h3 className="news-list-title"><Link to={it.slug ? `/tin-tuc/${it.slug}` : it.href}>{L(it.title) || t(it.titleKey,'')}</Link></h3>
                    <p className="news-list-date">{it.date}</p>
                    <p className="news-list-excerpt">{L(it.excerpt) || t(it.excerptKey,'')}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <aside className="news-list-side">
            <div className="side-box">
              <h4>{t('latest_news')}</h4>
              <ul className="side-list">
                {visibleNews.slice(0,6).map((n)=> (
                  <li key={n.slug} className="side-item">
                    <Link to={n.slug ? `/tin-tuc/${n.slug}` : n.href} className="side-link">
                      <span className="side-thumb"><img src={n.img || require('../Assets/news/hospital1.jpg')} alt={n.alt || L(n.title) || ''} /></span>
                      <span className="side-title">{L(n.title) || t(n.titleKey,'')}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default News;
