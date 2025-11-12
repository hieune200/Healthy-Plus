import React from 'react';
import services from '../data/services';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../Styles/Services.css';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollTop from '../Components/ScrollTop';

function Services(){
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'vi';
  const list = Object.values(services);

  function L(field){
    // field can be string or {vi, en}
    if(!field) return '';
    if(typeof field === 'string') return field;
    return field[lang] || field.en || field.vi || '';
  }

  return (
    <div className="services-section">
      <Navbar />
      {/* Removed the full-width info strip from Services page per request (kept on Home) */}
      <div className="services-page">
        <div className="container">
          <h1>{t('services_title')}</h1>
        <div className="services-intro">
          {/* show intro hero image (place public/images/intro.jpg to override) */}
          <img src="/images/intro.jpg" alt={t('services_title')} />
          {/* overlay content: intro copy and separate contact cards (phone & email) */}
          <div className="hero-content">
            <div className="hero-copy">
            </div>
            <div className="hero-cards">
              <div className="hero-card contact-row" aria-label="phone-contact">
                <div className="contact-icon" aria-hidden>
                  {/* simple phone svg */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.12 1.21.38 2.39.76 3.5a2 2 0 0 1-.45 2.11L9.91 11.09a16 16 0 0 0 6 6l1.76-1.42a2 2 0 0 1 2.11-.45c1.11.38 2.29.64 3.5.76A2 2 0 0 1 22 16.92z" fill="#1e70d1"/></svg>
                </div>
                <div>
                  <div className="contact-label">{t('Liên hệ') || 'Liên hệ:'}</div>
                  <a className="contact-link" href="tel:+84869600976">+84869600976</a>
                </div>
              </div>

              <div className="hero-card contact-row" aria-label="email-contact">
                <div className="contact-icon" aria-hidden>
                  {/* simple mail svg */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" fill="#1e70d1"/></svg>
                </div>
                <div>
                  <div className="contact-label">{t('contact_email_label') || 'Email:'}</div>
                  <a className="contact-link" href="mailto:nvhieu.20it10@vku.udn.vn">nvhieu.20it10@vku.udn.vn</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* top tiles grid (icons + title) */}
        <div className="services-tiles">
          {list.map(svc => (
            <ServiceTile key={svc.slug} svc={svc} L={L} />
          ))}
        </div>

        {/* lower lists: evenly distribute services into three columns and show VI — EN examples */}
        <div className="services-lists">
          {(() => {
            const cols = 3;
            const per = Math.ceil(list.length / cols);
            const groups = [];
            for(let i=0;i<cols;i++) groups.push(list.slice(i*per, i*per+per));
            return groups.map((grp, idx) => (
              <div className="lists-col" key={`col-${idx}`}>
                <h3>{t(idx===0? 'services_internal' : idx===1 ? 'services_external' : 'services_support')}</h3>
                <ul>
                  {grp.map(svc => (
                    <li key={`l${idx}-${svc.slug}`}>
                      { /* show Vietnamese name only */ }
                      {svc.title && typeof svc.title === 'object' ? svc.title.vi : L(svc.title)}
                    </li>
                  ))}
                </ul>
              </div>
            ));
          })()}
        </div>
      </div>
      </div>
      <Footer />
      <ScrollTop />
    </div>
  );
}

export default Services;

function ServiceTile({ svc, L }){
  // map known slugs to existing public image filenames (public/images)
  const slugMap = {
    'cap-cuu': 'capcuu.jpg',
    'kham-suc-khoe-dinh-ky': 'kham.jpeg',
    'cham-soc-nha-khoa': 'chamsocnhakhoa.jpg',
    'dieu-tri-noi-tru': 'noikhoa.jpg',
    'dieu-tri-ngoai-tru': 'ngoaitru.jpg',
    'dich-vu-ho-tro': 'hotro.jpg'
  };

  const mapped = slugMap[svc.slug];
  const candidates = [];
  if(mapped) candidates.push(`/images/${mapped}`);
  // also try a services subfolder variations and common extensions using slug variants
  const slugVariants = [svc.slug, svc.slug.replace(/-/g, ''), svc.slug.replace(/-/g, '_')];
  const exts = ['svg','png','jpg','jpeg','webp'];
  slugVariants.forEach(sv => exts.forEach(ext => {
    candidates.push(`/images/services/${sv}.${ext}`);
    candidates.push(`/images/${sv}.${ext}`);
  }));

  const [idx, setIdx] = React.useState(0);
  const [iconSrc, setIconSrc] = React.useState(candidates[0]);

  function handleError(){
    // try next candidate
    const next = idx + 1;
    if(next < candidates.length){
      setIdx(next);
      setIconSrc(candidates[next]);
      return;
    }
    // final fallback: use bundled asset from src/Assets if available
    if(svc.icon){
      setIconSrc(svc.icon);
    } else {
      setIconSrc(null);
    }
  }

  return (
    <Link to={`/services/${svc.slug}`} className="service-tile">
      <div className="tile-icon" aria-hidden>
          {iconSrc ? <img src={iconSrc} alt={L(svc.title)} onError={handleError} /> : <span className="tile-dot"/>}
          {/* decorative hover image uses the computed iconSrc */}
          {iconSrc && <div className="tile-hover" style={{ backgroundImage: `url(${iconSrc})` }} aria-hidden />}
      </div>
      <div className="tile-title">{L(svc.title)}</div>
      <div className="tile-meta">{L(svc.price)} · {L(svc.duration)}</div>
    </Link>
  );
}
