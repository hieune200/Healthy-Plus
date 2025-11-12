import React from 'react';
import { useTranslation } from 'react-i18next';
import '../Styles/About.css';

const team = [
  {name: 'Dr. Lan Nguyen', role: 'Chief Medical Officer'},
  {name: 'Mr. Minh Tran', role: 'Head of Operations'},
  {name: 'Ms. Hoa Le', role: 'Patient Experience Lead'},
  {name: 'Dr. Tu Pham', role: 'Senior GP'}
];

export default function AboutTeam(){
  const { t } = useTranslation();
  return (
    <section className="about-team">
      <div className="container team-header">
        <h2>{t('about_team_title')}</h2>
        <p>{t('about_team_sub')}</p>
      </div>
      <div className="container team-grid">
        {team.map((m, i) => (
          <div className="team-card" key={i}>
            <div className="avatar" aria-hidden>{m.name.charAt(0)}</div>
            <div className="member-name">{m.name}</div>
            <div className="member-role">{m.role}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
