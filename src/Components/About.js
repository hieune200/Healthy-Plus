import React from "react";
import Doctor from "../Assets/doctor-group.png";
import SolutionStep from "./SolutionStep";
import "../Styles/About.css";
import { useTranslation } from 'react-i18next';

function About() {
  const { t } = useTranslation();
  return (
    <div className="about-section" id="about">
      <div className="about-image-content">
        <img src={Doctor} alt="Doctor Group" className="about-image1" />
      </div>

      <div className="about-text-content">
        <h3 className="about-title">
          <span>{t('about')}</span>
        </h3>
        <p className="about-description">
          {t('about_description')}
        </p>

        <h4 className="about-text-title">{t('solutions_title')}</h4>

        <SolutionStep
          title={t('solution_choose_specialty_title')}
          description={t('solution_choose_specialty_desc')}
        />

        <SolutionStep
          title={t('solution_book_title')}
          description={t('solution_book_desc')}
        />

        <SolutionStep
          title={t('solution_receive_title')}
          description={t('solution_receive_desc')}
        />
        {/* Values section moved to its own component (rendered on About page) */}
      </div>
    </div>
  );
}

export default About;
