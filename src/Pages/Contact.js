import React from 'react';
import '../Styles/Contact.css';
import ContactForm from '../Components/ContactForm';
import { useTranslation } from 'react-i18next';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

export default function ContactPage(){
  const { t } = useTranslation();
  return (
    <div className="contact-page">
      <Navbar />
      <div className="container contact-hero">
        <div className="contact-hero-inner">
          <h1>{t('contact_title')}</h1>
          <p className="lead">{t('contact_sub')}</p>
        </div>
      </div>

      <div className="container contact-grid">
        <div className="contact-left">
          <div className="contact-info-card">
            <h3>{t('contact_info_title')}</h3>
            <p className="muted">{t('contact_address')}<br />{t('contact_city')}</p>
            <p className="muted">{t('contact_open_hours')}</p>
            <h4 style={{marginTop:18}}>{t('contact_other')}</h4>
            <ul className="contact-list">
              <li><strong>{t('contact_phone_label')}:</strong> <a href="tel:+8469600976">(+84) 696 009 76</a></li>
              <li><strong>{t('contact_email_label')}:</strong> <a href="mailto:nvhieu.20it10@vku.udn.vn">nvhieu.20i t10@vku.udn.vn</a></li>
            </ul>
          </div>
        </div>

        <div className="contact-right">
          <ContactForm />
        </div>
      </div>
      <Footer />
    </div>
  )
}
