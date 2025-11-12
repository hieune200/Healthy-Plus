import React, { useEffect, useRef, useState } from 'react';
import '../Styles/Values.css';
import CheckupIcon from '../Assets/icons/checkup.svg';
import SupportIcon from '../Assets/icons/support.svg';
import OutpatientIcon from '../Assets/icons/outpatient.svg';
import EmergencyIcon from '../Assets/icons/emergency.svg';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import storage from '../Utils/storage';

function Values() {
  const containerRef = useRef(null);
  const [icons, setIcons] = useState([CheckupIcon, SupportIcon, OutpatientIcon, EmergencyIcon]);

  useEffect(() => {
    const grid = containerRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll('.value-card');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          try { obs.unobserve(entry.target); } catch(e){}
        }
      });
    }, { threshold: 0.18 });

    cards.forEach((el, i) => {
      el.style.setProperty('--delay', `${i * 120}ms`);
      obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  const { t } = useTranslation();

  useEffect(() => {
    const saved = storage.getJSON('values_icons', null);
    if (saved && Array.isArray(saved)) {
      setIcons((prev) => prev.map((d, i) => saved[i] || d));
    }
  }, []);

  const handleFileChange = (e, index) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setIcons((prev) => {
        const next = [...prev];
        next[index] = dataUrl;
        try { storage.setJSON('values_icons', next); } catch (err) { /* ignore */ }
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="values-section">
      <h3 className="values-title">{t('values_title')}</h3>
      <p className="values-sub">{t('values_sub')}</p>

  <div className="values-grid" ref={containerRef}>
        <div className="value-card" data-index="0">
          <div className="value-hero" tabIndex="0" role="button" aria-label="Giá trị Cam kết">
            <span className="values-letter">C</span>
            <img src={icons[0]} className="value-icon icon-c" aria-hidden alt="" />
            <label className="icon-edit" title="Thay đổi hình ảnh">
              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 0)} />
              <FontAwesomeIcon icon={faPen} />
            </label>
            <svg className="spark s1" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#F9A9B2" />
            </svg>
            <svg className="spark s2" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#ADF3EA" />
            </svg>
            <svg className="spark s3" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#FFDFB9" />
            </svg>
          </div>
          <h4 className="value-name">{t('value_commitment_name')}</h4>
          <p className="value-desc">{t('value_commitment_desc')}</p>
        </div>

        <div className="value-card" data-index="1">
          <div className="value-hero" tabIndex="0" role="button" aria-label="Giá trị Trách nhiệm">
            <span className="values-letter">A</span>
            <img src={icons[1]} className="value-icon icon-a" aria-hidden alt="" />
            <label className="icon-edit" title="Thay đổi hình ảnh">
              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 1)} />
              <FontAwesomeIcon icon={faPen} />
            </label>
            <svg className="spark s1" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#F9A9B2" />
            </svg>
            <svg className="spark s2" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#ADF3EA" />
            </svg>
            <svg className="spark s3" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#FFDFB9" />
            </svg>
          </div>
          <h4 className="value-name">{t('value_responsibility_name')}</h4>
          <p className="value-desc">{t('value_responsibility_desc')}</p>
        </div>

        <div className="value-card" data-index="2">
          <div className="value-hero" tabIndex="0" role="button" aria-label="Giá trị Tôn trọng">
            <span className="values-letter">R</span>
            <img src={icons[2]} className="value-icon icon-r" aria-hidden alt="" />
            <label className="icon-edit" title="Thay đổi hình ảnh">
              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 2)} />
              <FontAwesomeIcon icon={faPen} />
            </label>
            <svg className="spark s1" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#F9A9B2" />
            </svg>
            <svg className="spark s2" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#ADF3EA" />
            </svg>
            <svg className="spark s3" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#FFDFB9" />
            </svg>
          </div>
          <h4 className="value-name">{t('value_respect_name')}</h4>
          <p className="value-desc">{t('value_respect_desc')}</p>
        </div>

        <div className="value-card" data-index="3">
          <div className="value-hero" tabIndex="0" role="button" aria-label="Giá trị Đồng cảm">
            <span className="values-letter">E</span>
            <img src={icons[3]} className="value-icon icon-e" aria-hidden alt="" />
            <label className="icon-edit" title="Thay đổi hình ảnh">
              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 3)} />
              <FontAwesomeIcon icon={faPen} />
            </label>
            <svg className="spark s1" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#F9A9B2" />
            </svg>
            <svg className="spark s2" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#ADF3EA" />
            </svg>
            <svg className="spark s3" viewBox="0 0 10 10" aria-hidden>
              <circle cx="5" cy="5" r="4" fill="#FFDFB9" />
            </svg>
          </div>
          <h4 className="value-name">{t('value_empathy_name')}</h4>
          <p className="value-desc">{t('value_empathy_desc')}</p>
        </div>
      </div>
    </div>
  );
}

export default Values;
