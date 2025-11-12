import React, { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
import Doctor from "../Assets/doctor-picture.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faAngleUp, faPhone } from "@fortawesome/free-solid-svg-icons";
import { useNavigate  } from "react-router-dom";
import "../Styles/Hero.css";

function Hero() {
  const navigate = useNavigate();
  const [goUp, setGoUp] = useState(false);
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookAppointmentClick = () => {
    // primary booking CTA — navigate to appointment flow
    navigate("/appointment");
  };

  const handleContactClick = () => {
    // secondary CTA — open contact page
    navigate("/contact");
  };

  useEffect(() => {
    const onPageScroll = () => {
      if (window.scrollY > 600) {
        setGoUp(true);
      } else {
        setGoUp(false);
      }
    };
    window.addEventListener("scroll", onPageScroll);

    return () => {
      window.removeEventListener("scroll", onPageScroll);
    };
  }, []);

  return (
    <div className="section-container">
      <div className="hero-section">
        <div className="text-section">
          <p className="text-headline">❤️ {t('patients_served')}</p>
          <h2 className="text-title">{t('book_appointment')}</h2>
          <p className="text-descritpion">
            {t('consultation')} {t('contact')}
          </p>
          <div className="hero-ctas">
            <button
              className="text-appointment-btn"
              type="button"
              onClick={handleBookAppointmentClick}
            >
              <FontAwesomeIcon icon={faCalendarCheck} /> {t('book_appointment')}
            </button>

            <button
              className="text-contact-btn"
              type="button"
              onClick={handleContactClick}
            >
              <FontAwesomeIcon icon={faPhone} /> {t('contact')}
            </button>
          </div>
          <div className="text-stats">
            <div className="text-stats-container">
              <p>145k+</p>
                  <p>{t('patients_served')}</p>
            </div>

            <div className="text-stats-container">
              <p>50+</p>
        <p>{t('doctors_count')}</p>
            </div>

            <div className="text-stats-container">
              <p>10+</p>
        <p>{t('years_experience')}</p>
            </div>
          </div>
        </div>

        <div className="hero-image-section">
          <img className="hero-image1" src={Doctor} alt="Doctor" />
        </div>
      </div>

      <div
        onClick={scrollToTop}
        className={`scroll-up ${goUp ? "show-scroll" : ""}`}
      >
            <FontAwesomeIcon icon={faAngleUp} />
      </div>
    </div>
  );
}

export default Hero;
