import React from 'react';
import { useTranslation } from 'react-i18next';
import '../Styles/About.css';

export default function AboutHero() {
  const { t } = useTranslation();
  return (
    <section className="about-hero">
      <div className="container">
        <div className="hero-inner">
          <h1 className="hero-title">{t('about_hero_title')}</h1>
          <p className="hero-sub">{t('about_hero_sub')}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="/services">{t('about_hero_services')}</a>
            <a className="btn btn-ghost" href="/contact">{t('about_hero_contact')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
