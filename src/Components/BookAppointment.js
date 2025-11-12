import React from "react";
import Doctor from "../Assets/doctor-book-appointment.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate  } from "react-router-dom";
import "../Styles/BookAppointment.css";
import { useTranslation } from 'react-i18next';

function BookAppointment() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleBookAppointmentClick = () => {
    navigate("/appointment");
  };

  return (
    <div className="ba-section">
      <div className="ba-image-content">
        <img src={Doctor} alt="Doctor Group" className="ba-image1" />
      </div>

      <div className="ba-text-content">
        <h3 className="ba-title">
          <span>{t('ba_title')}</span>
        </h3>
        <p className="ba-description">
          {t('ba_description')}
        </p>

        <p className="ba-checks ba-check-first">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: 'var(--brand-500)' }} /> {t('ba_check_professional')}
        </p>
        <p className="ba-checks">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: 'var(--brand-500)' }} /> {t('ba_check_emergency')}
        </p>
        <p className="ba-checks">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: 'var(--brand-500)' }} /> {t('ba_check_support')}
        </p>
        <p className="ba-checks ba-check-last">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: 'var(--brand-500)' }} /> {t('ba_check_easy')}
        </p>

        <button
          className="text-appointment-btn"
          type="button"
          onClick={handleBookAppointmentClick}
        >
          <FontAwesomeIcon icon={faCalendarCheck} /> {t('ba_button')}
        </button>
      </div>
    </div>
  );
}

export default BookAppointment;
