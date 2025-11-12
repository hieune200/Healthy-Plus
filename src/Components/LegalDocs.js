import React, { useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Styles/LegalDocs.css";
import { useTranslation } from 'react-i18next';

function LegalDocs() {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="legal-section">
      <Navbar />

      <div className="legal-hero" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/phaply.jpg)` }}>
        <div className="legal-hero-overlay">
          <div className="legal-hero-inner container">
            <h1 className="legal-hero-title">{t('legal')}</h1>
          
          </div>
        </div>
      </div>

      <div className="legal-content container">
        <main className="legal-main">
          <section id="general" className="legal-section-block">
            <h2 className="legal-title">{t('legal_general_title')}</h2>
            <p className="legal-description">{t('legal_general_desc')}</p>
          </section>

          <section id="privacy" className="legal-section-block">
            <h2 className="legal-title">{t('legal_privacy_title')}</h2>
            <p className="legal-description">{t('legal_privacy_desc')}</p>
          </section>

          <section id="terms" className="legal-section-block">
            <h2 className="legal-title">{t('legal_terms_title')}</h2>
            <p className="legal-description">{t('legal_terms_desc')}</p>
          </section>

          <section id="consult" className="legal-section-block">
            <h2 className="legal-title">{t('legal_consult_title')}</h2>
            <p className="legal-description">{t('legal_consult_desc')}</p>
          </section>

          <section id="how" className="legal-section-block">
            <h2 className="legal-title">{t('legal_how_title')}</h2>
            <p className="legal-description">{t('legal_how_desc')}</p>
          </section>
        </main>

        <aside className="legal-aside">
          <div className="legal-card">
            <nav className="legal-nav">
              <a href="#general">{t('legal_general_title')}</a>
              <a href="#privacy">{t('legal_privacy_title')}</a>
              <a href="#terms">{t('legal_terms_title')}</a>
              <a href="#consult">{t('legal_consult_title')}</a>
              <a href="#how">{t('legal_how_title')}</a>
            </nav>
          </div>

          <div className="legal-card legal-cta">
            <a className="btn btn-primary" href="/documents/privacy.pdf" target="_blank" rel="noreferrer">{t('legal_privacy_title')}</a>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

export default LegalDocs;
