import React from 'react';
import { useTranslation } from 'react-i18next';
import '../Styles/About.css';

export default function AboutMission(){
  const { t } = useTranslation();
  return (
    <section className="about-mission">
      <div className="container mission-grid">
        <div className="mission-text">
          <h2>{t('about_mission_title')}</h2>
          <p>{t('about_mission_text')}</p>
          <ul className="mission-list">
            <li>{t('about_mission_item1')}</li>
            <li>{t('about_mission_item2')}</li>
            <li>{t('about_mission_item3')}</li>
          </ul>
        </div>
        <div className="mission-visual" aria-hidden>
          {/* Replace this image by placing your image at public/images/about-mission.jpg */}
          <img src="/images/bv2.jpg" alt="About visual" style={{width:'100%', borderRadius:12}} />
        </div>
      </div>
    </section>
  )
}
