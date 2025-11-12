import React, { useState, useEffect } from "react";
import doctors from '../data/doctors';
import { Link } from 'react-router-dom';
import { StarIcon } from './ui/Icons';
import AppointmentModal from './AppointmentModal';
import "../Styles/Doctors.css";
import LatestNews from './LatestNews';
import { useTranslation } from 'react-i18next';
// LatestNews shown below doctors section

// Helper to pick localized field
function L(field, lang){
  if(!field) return '';
  if(typeof field === 'string') return field;
  return field[lang] || field.en || field.vi || '';
}

function Doctors() {
  const { t, i18n } = useTranslation();
  const [openModal, setOpenModal] = useState(null);
  const [isTouch, setIsTouch] = useState(false);
  // previewOpenSlug: for touch devices, first tap opens header preview; second tap follows link
  const [previewOpenSlug, setPreviewOpenSlug] = useState(null);

  // detect touch support once
  useEffect(()=>{
    if (typeof window !== 'undefined'){
      setIsTouch(('ontouchstart' in window) || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0);
    }
  },[]);

  // close preview when clicking outside or when navigating
  useEffect(()=>{
    if(!isTouch) return;
    const onDoc = (e)=>{
      // if click/tap outside any header, clear preview
      const hdr = e.target.closest && e.target.closest('.dt-accordion-header');
      if(!hdr) setPreviewOpenSlug(null);
    };
    document.addEventListener('touchstart', onDoc, {passive:true});
    document.addEventListener('click', onDoc, {passive:true});
    return ()=>{ document.removeEventListener('touchstart', onDoc); document.removeEventListener('click', onDoc); };
  },[isTouch]);

  return (
    <div className={"doctor-section" + (isTouch ? ' touch-enabled' : '')} id="doctors">
      <div className="dt-title-content">
        <h3 className="dt-title">
          <span>{t('doctors_title')}</span>
        </h3>

        <p className="dt-description">
          {t('doctors_desc')}
        </p>
      </div>

      <div className="dt-accordion">
        {doctors.map((d) => (
          <div className={`dt-accordion-item ${previewOpenSlug===d.slug? 'preview-open':''}`} key={d.slug}>
            <div className="dt-accordion-header">
              <div className="dt-accordion-left">
                <img src={d.img} alt={L(d.name, i18n.language || 'vi')} className="dt-acc-photo" />
              </div>
              <div className="dt-accordion-main">
                <div className="dt-acc-row">
                  <h4 className="dt-acc-name">{L(d.name, i18n.language || 'vi')}</h4>
                  <div className="dt-acc-stars">
                    <strong>{d.stars}</strong>
                    <span className="dt-acc-star-icons">
                      {Array.from({length:5}).map((_,i)=>(
                        <StarIcon key={i} size={14} filled={i < Math.round(Number(d.stars))} />
                      ))}
                    </span>
                    <span className="dt-acc-count">{d.reviewsCount || 0}</span>
                  </div>
                </div>
                <div className="dt-acc-sub">{L(d.title, i18n.language || 'vi')} • {d.experience}</div>
                {/* small preview shown on hover only */}
                <div className="dt-acc-preview" aria-hidden>{
                  (() => {
                    const raw = L(d.bio, i18n.language || 'vi') || '';
                    const clipped = raw.length > 120 ? raw.slice(0, 120).trim() + '…' : raw;
                    const specs = d.specialties && d.specialties.length ? d.specialties.slice(0,2).join(', ') : '';
                    const exp = d.experience || '';
                    // build preview content: meta line (experience • specialties) + clipped bio
                    const metaParts = [];
                    if(exp) metaParts.push(`${t('doctors_experience_short','Kinh nghiệm')}: ${exp}`);
                    if(specs) metaParts.push(`${t('doctors_specialties_short','Chuyên khoa')}: ${specs}`);
                    // return as React nodes to include meta styled span
                    return (
                      <>
                        {metaParts.length ? <div className="preview-meta">{metaParts.join(' • ')}</div> : null}
                        <div className="preview-bio">{clipped}</div>
                      </>
                    );
                  })()
                }</div>
              </div>
              <div className="dt-accordion-right">
                <Link
                  className="dt-acc-toggle"
                  to={`/doctor/${d.slug}`}
                  onClick={(e)=>{
                    // analytics: if navigation will proceed, emit profile-open event
                    const willPrevent = isTouch && previewOpenSlug !== d.slug;
                    if (willPrevent) {
                      // on touch devices, first tap opens preview; prevent navigation
                      e.preventDefault();
                      setPreviewOpenSlug(d.slug);
                      try { window.dispatchEvent(new CustomEvent('hp_preview_open', { detail: { slug: d.slug } })); } catch(_){ }
                      // remove preview after a timeout if no further action
                      setTimeout(()=>{
                        if(previewOpenSlug === d.slug) setPreviewOpenSlug(null);
                      }, 3500);
                    } else {
                      // navigation will occur (desktop click or second tap) — emit open event
                      try { window.dispatchEvent(new CustomEvent('hp_profile_open', { detail: { slug: d.slug } })); } catch(_){ }
                    }
                  }}
                >{t('doctors_expand')}</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      {openModal && <AppointmentModal doctor={openModal} onClose={()=>setOpenModal(null)} />}
      <div className="dt-latest-news">
        <LatestNews limit={3} />
      </div>
    </div>
  );
}

export default Doctors;
