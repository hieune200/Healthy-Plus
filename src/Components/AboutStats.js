import React from 'react';
import { useTranslation } from 'react-i18next';
import '../Styles/About.css';

// Use same numbers as homepage Hero
const stats = [
  { value: '145k+', key: 'patients_served' },
  { value: '50+', key: 'doctors_count' },
  { value: '10+', key: 'years_experience' }
];

export default function AboutStats(){
  const { t } = useTranslation();
  return (
    <section className="about-stats">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{t(s.key)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
