import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../Styles/Info.css';
import doctors from '../data/doctors';
import DoctorCard from '../Components/DoctorCard';
import services from '../data/services';
import { useTranslation } from 'react-i18next';
import storage from '../Utils/storage';

function ServiceDetail(){
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'vi';

  function L(field){
    if(!field) return '';
    if(typeof field === 'string') return field;
    return field[lang] || field.en || field.vi || '';
  }
  const { slug } = useParams();
  const svc = services[slug];
  const titleText = svc ? L(svc.title) : null;
  const descText = svc ? L(svc.description) : '';
  useEffect(()=>{
    if(svc){
      document.title = `${titleText || t('services_title')} — Health Plus`;
      const meta = document.querySelector('meta[name="description"]');
      if(meta){
        meta.setAttribute('content', descText.slice(0,160));
      } else {
        const m = document.createElement('meta');
        m.name = 'description';
        m.content = descText.slice(0,160);
        document.head.appendChild(m);
      }
    } else {
      document.title = `${t('service_not_found_title')} — Health Plus`;
    }
    return ()=>{
      // reset title
      document.title = 'Health Plus';
    }
  },[svc, titleText, descText, t]);

  // verbose mode: show longDetails when true. Persist globally in localStorage.
  const [verbose, setVerbose] = useState(() => {
    try {
      const v = storage.getRaw('hp_verbose_steps');
      return v === '1';
    } catch (e) { return false }
  });

  useEffect(()=>{
    try { storage.setRaw('hp_verbose_steps', verbose ? '1' : '0') } catch(e){}
  },[verbose]);

  // per-step expansion state (allows expanding individual steps even if global verbose is off)
  const [expandedSteps, setExpandedSteps] = useState(() => new Set());
  function toggleStep(index){
    setExpandedSteps(prev => {
      const next = new Set(Array.from(prev));
      if(next.has(index)) next.delete(index); else next.add(index);
      return next;
    });
  }

  if(!svc){
    return (
      <div className="info-section">
        <div className="info-title-content">
          <h3 className="info-title"><span>{t('service_not_found')}</span></h3>
          <p className="info-description">{t('service_not_found_desc')}</p>
          <div style={{marginTop:24}}>
            <Link to="/" className="cta-btn">{t('cta_home')}</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="info-section">
      <div className="info-title-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">{t('home')}</Link>
          <span aria-hidden="true">›</span>
          <Link to="#">{t('services')}</Link>
          <span aria-hidden="true">›</span>
          <span>{L(svc.title)}</span>
        </nav>

        <h3 className="info-title"><span>{L(svc.title)}</span></h3>
        <p className="info-description">{L(svc.description)}</p>

        <div className="service-meta">
          <div className="meta-item">{t('service_price_label','Giá')}: {L(svc.price)}</div>
          <div className="meta-item">{t('service_duration_label','Thời lượng')}: {L(svc.duration)}</div>
        </div>

        <div style={{marginTop:18}}>
            <div className="service-gallery">
            {svc.gallery && svc.gallery.map((g, i) => <img key={i} src={g} alt={`${L(svc.title)} ${i+1}`} />)}
          </div>
        </div>

        <div style={{marginTop:12, display:'flex', justifyContent:'center'}}>
          <button
            className={`verbose-toggle ${verbose ? 'active' : ''}`}
            onClick={() => setVerbose(v => !v)}
            aria-pressed={verbose}
            title={t('service_verbose_toggle_title')}
          >
            {verbose ? t('service_verbose_less') : t('service_verbose_more')}
          </button>
        </div>

        {svc.whatToExpect && (
          <div className="service-steps" style={{marginTop:28}}>
            <h4 className="info-card-title" style={{textAlign:'center', marginBottom:12}}>{t('service_steps_title', { title: L(svc.title) })}</h4>
            <ol className="steps-list">
              {svc.whatToExpect.map((step, i) => {
                const isExpanded = expandedSteps.has(i);
                const showLong = verbose || isExpanded;
                // prefer patient-friendly long text when available
                const longText = L(step.longDetailsPatient) || L(step.longDetails);
                return (
                  <li className="step-item" key={i}>
                    <div className="step-header">
                      <div className="step-badge">{i+1}</div>
                      <div className="step-title-wrap">
                        <div style={{display:'flex', alignItems:'center', gap:10}}>
                          <div className="step-title">{L(step.title)}</div>
                          <button
                            className={`step-toggle ${isExpanded ? 'open' : ''}`}
                            onClick={() => toggleStep(i)}
                            aria-expanded={isExpanded}
                            aria-controls={`step-long-${i}`}
                            title={isExpanded ? t('step_toggle_collapse') : t('step_toggle_expand')}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                        </div>
                        <div className="step-meta">{L(step.eta)} · <span className="step-by">{L(step.by)}</span></div>
                      </div>
                    </div>
                    <div className="step-details">{L(step.details)}</div>
                    {showLong && longText && (
                      <div id={`step-long-${i}`} className="step-long" aria-hidden={!showLong}>{longText}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {svc.preparation && (
          <div className="service-preparation" style={{marginTop:28}}>
            <h4 className="info-card-title" style={{textAlign:'center', marginBottom:12}}>{t('service_prep_title')}</h4>
            <ul className="prep-list">
              {svc.preparation.map((p, idx) => (
                <li className="prep-item" key={idx}>
                  <strong className="prep-title">
                    {p.required ? <span className="prep-icon required" aria-hidden title={t('prep_required')}>!</span> : <span className="prep-icon" aria-hidden style={{visibility:'hidden'}} />}
                    {L(p.title)}
                  </strong>
                  <div className="prep-details">{L(p.details)}</div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="service-cta-row" style={{marginTop:20}}>
          <Link to="/appointment" className="btn btn-primary btn-with-icon">{t('cta_book')}</Link>
          <Link to="/" className="cta-btn cta-white">{t('cta_home')}</Link>
        </div>
      </div>

      <div className="faq-list">
          <h4 className="info-card-title" style={{textAlign:'center', marginBottom:12}}>{t('service_faq_title')}</h4>
        {svc.faq && svc.faq.map((f, idx) => (
          <details className="faq-item" key={idx}>
            <summary className="faq-question">{L(f.q)}</summary>
            <div className="faq-answer">{L(f.a)}</div>
          </details>
        ))}
  </div>

      <div className="related-doctors" style={{marginTop:36}}>
  <h4 className="info-card-title" style={{textAlign:'center', marginBottom:18}}>{t('service_related_doctors_title')}</h4>
        <div className="related-grid">
          {(() => {
            // find doctors whose specialties match any keyword from the service
            const keywords = (svc && svc.specialtiesKeywords) || [];
            const matched = doctors.filter(d => {
              if(!d.specialties || !keywords.length) return false;
              return d.specialties.some(s => keywords.some(k => s.toLowerCase().includes(k.toLowerCase())));
            });
            const list = matched.length ? matched.slice(0,3) : doctors.slice(0,3);
            return list.map(d => <DoctorCard key={d.slug} {...d} />);
          })()}
        </div>
      </div>
    </div>
  );
}

export default ServiceDetail;
