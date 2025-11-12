import React from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import doctors from '../data/doctors';
import '../Styles/DoctorDetail.css';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollTop from '../Components/ScrollTop';
import { PhoneIcon, LanguageIcon, ClockIcon, UserIcon, DocIcon, StarIcon } from '../Components/ui/Icons';

// use reusable StarIcon component for ratings

function DoctorDetail(){
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'vi';

  function L(field){
    if(!field) return '';
    if(typeof field === 'string') return field;
    return field[lang] || field.en || field.vi || '';
  }
  const { slug } = useParams();
  // try several strategies to resolve sloppy slugs like 'dr-kathryn-murphy'
  const rawSlug = typeof slug === 'string' ? decodeURIComponent(slug) : slug;
  // analytics: signal that profile page was opened (deferred until slug is known)
  useEffect(()=>{
    try { window.dispatchEvent(new CustomEvent('hp_profile_view', { detail: { slug: rawSlug } })); } catch(_){ }
  },[rawSlug]);
  let doc = doctors.find(d => d.slug === rawSlug);
  if(!doc){
    // remove common prefixes like 'dr-' or 'dr.' or 'dr_'
    const strip = rawSlug.replace(/^dr[-_.]?/i, '');
    doc = doctors.find(d => d.slug === strip);
  }
  if(!doc){
    // try replacing underscores and dots with dashes
  const alt = rawSlug.replace(/[_.]+/g, '-');
    doc = doctors.find(d => d.slug === alt || d.slug === alt.replace(/^dr[-_.]?/i, ''));
  }
  if(!doc){
    // try fuzzy match: find any slug that contains the clean slug fragment
    const frag = rawSlug.replace(/^dr[-_.]?/i, '').split('-').filter(Boolean).join('-');
    doc = doctors.find(d => d.slug.includes(frag));
  }

  if(!doc) return (
    <div style={{padding:32}}>{t('doctor_not_found')} <Link to="/">{t('cta_home')}</Link></div>
  );


  const avg = doc.reviews && doc.reviews.length ? (doc.reviews.reduce((s,r)=>s+Number(r.rating),0)/doc.reviews.length).toFixed(1) : null;

  const name = L(doc.name) || doc.name;
  const title = L(doc.title) || doc.title;
  const bio = L(doc.bio) || doc.bio;

  return (
    <>
      <Navbar />
      <main className="doctor-detail" role="main">
      <div id="doctor-hero" className="doctor-hero">
        <div className="doctor-photo" style={{backgroundImage:`url(${doc.img})`}} />
        <div className="doctor-meta">
          <h2 className="doctor-name">{name}</h2>
          <div className="doctor-title">{title}</div>
          <div className="doctor-rating">
            {avg && <><strong>{avg}</strong> <span className="rating-dots">{doc.reviews.length} {t('doctor_rating_suffix')}</span></>}
          </div>
          <div className="doctor-specs">
            <div className="spec-item"><span className="icon-circle"><ClockIcon size={16} /></span><strong>{t('doctors_experience_title')}:</strong> {doc.experience}</div>
            <div className="spec-item"><span className="icon-circle"><LanguageIcon size={16} /></span><strong>{t('doctors_languages_label','Ngôn ngữ')}:</strong> {doc.languages}</div>
            <div className="spec-item"><span className="icon-circle"><PhoneIcon size={16} /></span><strong>{t('doctors_contact_title')}:</strong> <a href={`tel:${doc.phone}`}>{doc.phone}</a> • <a href={`mailto:${doc.email}`}>{doc.email}</a></div>
          </div>
          {doc.specialties && (
            <div className="doctor-specialties">
              {(lang === 'en' && doc.specialtiesEn ? doc.specialtiesEn : doc.specialties).map((s,i)=> (<span key={i} className="spec-pill">{s}</span>))}
            </div>
          )}
        </div>
      </div>

      <section className="doctor-section-bio">
        <h3>{t('doctors_bio_title')}</h3>
        <p>{bio}</p>
      </section>

      {doc.education && (
        <section className="doctor-section-edu">
          <h3>{t('doctors_education_title')}</h3>
          <ul className="edu-list">
            {doc.education.map((e,idx) => <li key={idx}>{e}</li>)}
          </ul>
        </section>
      )}

      {doc.experience && (
        <section className="doctor-section-experience">
          <h3>{t('doctors_experience_title')}</h3>
          <p>{doc.experience}</p>
        </section>
      )}

      <section className="doctor-section-reviews">
        <h3>{t('doctors_recent_reviews')} {doc.reviews && `(${doc.reviews.length})`}</h3>
        {(!doc.reviews || doc.reviews.length===0) && <p>{t('doctors_no_reviews')}</p>}
        <ul className="doctor-reviews-list">
          {doc.reviews && doc.reviews.map((r,idx)=> (
            <li key={idx} className="doctor-review">
              <div className="review-meta">
                <span className="review-author"><UserIcon size={16} /></span>
                <strong>{r.author}</strong>
                <span className="review-date">{r.date}</span>
                <span className="review-stars">
                  {Array.from({length:5}).map((_,i)=>(<StarIcon key={i} filled={i<Math.round(r.rating)} size={14} />))}
                </span>
                <span className="review-rating">{r.rating}</span>
              </div>
              <div className="review-text">{ (r.message ? (r.message[lang] || r.message.en || r.message.vi) : (r.text || r.message || '')) }</div>
            </li>
          ))}
        </ul>
      </section>

      {doc.articles && doc.articles.length>0 && (
        <section className="doctor-articles">
          <h3>{t('doctors_articles_title','Bài viết chuyên môn')}</h3>
          <ul className="article-list">
            {doc.articles.map((a, i) => (
              <li key={i} className="article-item">
                <a className="article-title" href={a.link || '#'}>
                  <span className="article-icon" aria-hidden>
                    <DocIcon size={16} />
                  </span>
                  {a.title}
                </a>
                <div className="article-meta">{a.date} • <span className="article-excerpt">{a.excerpt}</span></div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div style={{padding:24}}>
        <div className="cta-row">
          <Link to="/" className="btn btn-secondary">{t('cta_home')}</Link>
          <Link to="/appointment" className="btn btn-primary btn-with-icon">{t('cta_book')}</Link>
        </div>
      </div>
      </main>
      {/* ensure the hero section is scrolled into view on mount/navigation */}
      <ScrollWatcher slug={slug} />
      <Footer />
      <ScrollTop />
    </>
  );
}

function ScrollWatcher({slug}){
  useEffect(()=>{
    if(typeof window === 'undefined') return;
    const el = document.getElementById('doctor-hero');
    if(el){
      // try to account for fixed navbar height so hero appears just below it
      const navbar = document.querySelector('.navbar-section');
      const navH = navbar ? navbar.offsetHeight : 80; // fallback 80px
      const top = el.getBoundingClientRect().top + window.scrollY - navH - 12; // small gap
      try{ window.scrollTo({ top, behavior: 'smooth' }); }catch(e){ window.scrollTo(0, top); }
    } else {
      window.scrollTo(0,0);
    }
  },[slug]);
  return null;
}

export default DoctorDetail;
