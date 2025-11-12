import React, { useEffect } from 'react';
import '../Styles/Achievements.css';

export default function AchievementModal({ open, onClose, data, t }){
  useEffect(() => {
    if(!open) return;
    const onKey = (e) => { if(e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.activeElement;
    const focusable = document.querySelectorAll('.achievement-modal button, .achievement-modal a');
    if(focusable && focusable[0]) focusable[0].focus();
    return () => { document.removeEventListener('keydown', onKey); if(prev) prev.focus(); };
  }, [open, onClose]);

  if(!open || !data) return null;

  return (
    <div className="achievement-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="ach-modal-title">
      <div className="achievement-modal">
        <header className="ach-modal-header">
          <div className="ach-modal-badge"><img src={data.badge} alt={data.title} /></div>
          <div>
            <h2 id="ach-modal-title">{data.title}</h2>
            <div className="ach-modal-meta">{data.year} • {data.category}</div>
          </div>
          <button className="ach-modal-close" onClick={onClose} aria-label={t ? t('ap_close') : 'Close'}>×</button>
        </header>

        <div className="ach-modal-body">
          <p className="ach-summary">{data.summary}</p>
          <div className="ach-detail">{data.detail}</div>
          <p className="impact"><strong>{t ? t('ach_impact_label') : 'Impact:'}</strong> {data.impact}</p>
          {data.doc ? <p><a className="btn btn-outline" href={data.doc} target="_blank" rel="noreferrer">{t ? t('ach_documentation') : 'Documentation'}</a></p> : null}
        </div>
      </div>
    </div>
  );
}
