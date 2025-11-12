import React from "react";
import InformationCard from "./InformationCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeartPulse,
  faTruckMedical,
  faTooth,
  faHospital,
  faBed,
  faHandsHelping,
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import "../Styles/Info.css";
import { useTranslation } from 'react-i18next';

function Info() {
  const { t } = useTranslation();
  return (
    <div className="info-section" id="services">

      {/* Contact / About panel above services */}
      <div className="contact-panel">
        <div className="contact-desc">
          <p>{t('info_about_p1')}</p>
          <p>{t('info_about_p2')}</p>
        </div>

        <aside className="contact-card">
          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-icon"><FontAwesomeIcon icon={faMapMarkerAlt} /></span>
              <div>
                <strong>{t('contact_address_line1')}</strong>
                <div className="muted">{t('contact_city')}</div>
              </div>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FontAwesomeIcon icon={faPhone} /></span>
              <div>
                <a href="tel:+02363650676">0869 600 976</a>
              </div>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FontAwesomeIcon icon={faEnvelope} /></span>
              <div>
                <a href="mailto:contactus.danang@hieu.com">contactus.danang@hieu.com</a>
              </div>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FontAwesomeIcon icon={faClock} /></span>
              <div>
                <div className="muted">{t('contact_open_hours')}</div>
              </div>
            </li>
          </ul>

          <div className="contact-cta">
            <Link className="btn btn-primary btn-with-icon" to="/legal">{t('contact_cta')}</Link>
          </div>
        </aside>
      </div>

      {/* end contact panel */}

      <div className="info-title-content">
        <h3 className="info-title">
          <span>{t('services_title')}</span>
        </h3>
      </div>

      <div className="info-cards-content">
        <InformationCard
          title={t('service_emergency_title')}
          description={t('service_emergency_desc')}
          icon={faTruckMedical}
          to="/services/cap-cuu"
        />

        <InformationCard
          title={t('service_checkup_title')}
          description={t('service_checkup_desc')}
          icon={faHeartPulse}
          to="/services/kham-suc-khoe-dinh-ky"
        />

        <InformationCard
          title={t('service_dental_title')}
          description={t('service_dental_desc')}
          icon={faTooth}
          to="/services/cham-soc-nha-khoa"
        />

        {/* New service cards requested by user */}

        <InformationCard
          title={t('service_inpatient_title')}
          description={t('service_inpatient_desc')}
          icon={faBed}
          to="/services/dieu-tri-noi-tru"
        />

        <InformationCard
          title={t('service_outpatient_title')}
          description={t('service_outpatient_desc')}
          icon={faHospital}
          to="/services/dieu-tri-ngoai-tru"
        />

        <InformationCard
          title={t('service_support_title')}
          description={t('service_support_desc')}
          icon={faHandsHelping}
          to="/services/dich-vu-ho-tro"
        />
      </div>
    </div>
  );
}

export default Info;
