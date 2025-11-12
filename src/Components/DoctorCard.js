import React from "react";
import { Link } from 'react-router-dom';
import { PhoneIcon, MailIcon, LanguageIcon, ClockIcon } from './ui/Icons';
import { useTranslation } from 'react-i18next';

// Helper to pick localized field
function L(field, lang){
  if(!field) return '';
  if(typeof field === 'string') return field;
  return field[lang] || field.en || field.vi || '';
}

function DoctorCard(props) {
  const { i18n, t } = useTranslation();
  const lang = i18n.language || 'vi';
  const baseName = (typeof props.name === 'string') ? props.name : ((props.name && (props.name.en || props.name.vi)) || 'doctor');
  const slug = props.slug || encodeURIComponent(baseName.replace(/\s+/g,'-').toLowerCase());

  const name = L(props.name, lang);
  const title = L(props.title, lang);
  const bio = L(props.bio, lang) || t('doctors_no_info');
  // initial for avatar fallback
  const initial = (baseName && baseName.trim().charAt(0)) ? baseName.trim().charAt(0).toUpperCase() : 'D';

  return (
    <div className="dt-card">
      <div className="dt-image-wrap">
        <div className="dt-avatar">
          {props.img ? (
            <img src={props.img} alt={name} className="dt-avatar-photo" />
          ) : (
            <div className="dt-avatar-circle" aria-hidden>
              <span className="dt-avatar-initial">{initial}</span>
            </div>
          )}
        </div>

        {/* Hover overlay with details */}
        <div className="dt-card-overlay">
          <div className="dt-overlay-inner">
            <div className="dt-overlay-top">
              <p className="dt-overlay-bio">{bio}</p>
              <ul className="dt-overlay-list">
                {props.languages && (
                  <li className="spec-item"><span className="icon-circle" aria-hidden><LanguageIcon size={14} /></span><strong>{t('doctors_languages_label')}:</strong> {props.languages}</li>
                )}
                {props.phone && (
                  <li className="spec-item"><span className="icon-circle" aria-hidden><PhoneIcon size={14} /></span><strong>{t('af_label_phone')}:</strong> <a href={`tel:${props.phone}`}>{props.phone}</a></li>
                )}
                {props.email && (
                  <li className="spec-item"><span className="icon-circle" aria-hidden><MailIcon size={14} /></span><strong>Email:</strong> <a href={`mailto:${props.email}`}>{props.email}</a></li>
                )}
                {props.experience && (
                  <li className="spec-item"><span className="icon-circle" aria-hidden><ClockIcon size={14} /></span><strong>{t('ba_check_professional')}:</strong> {props.experience}</li>
                )}
              </ul>
            </div>
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center' }}>
              <Link className="dt-overlay-cta" to={`/doctor/${slug}`}>{t('doctors_expand')}</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="dt-card-body">
        <p className="dt-card-name">{name}</p>
        <p className="dt-card-title">{title}</p>
        {/* minimal info in list view: CTA removed (overlay contains full 'Tìm hiểu thêm') */}
      </div>
    </div>
  );
}

export default DoctorCard;
