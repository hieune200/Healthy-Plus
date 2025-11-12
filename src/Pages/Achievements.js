import React, { useState, useEffect } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollTop from '../Components/ScrollTop';
import { useTranslation } from 'react-i18next';
import '../Styles/Achievements.css';
import group from '../Assets/doctor-group.png';
import badge1 from '../Assets/achievements/badge1.svg';
import badge2 from '../Assets/achievements/badge2.svg';
import badge3 from '../Assets/achievements/badge3.svg';
import badge4 from '../Assets/achievements/badge4.svg';
import AchievementModal from '../Components/AchievementModal';
import AwardsChart from '../Components/AwardsChart';

function Achievements(){
  const { t } = useTranslation();

  const laurels = [2016,2017,2018,2019,2023];
  const badges = [badge1,badge2,badge3,badge4];
  const locations = [
    'Bệnh viện Health Plus Sài Gòn',
    'Bệnh viện Health Plus Cửu Long',
    'Bệnh viện Health Plus Đà Nẵng',
    'Bệnh viện Health Plus Quốc tế Đồng Nai',
    'Bệnh viện Health Plus Quốc tế Thủ Đức'
  ];

  const achievements = [
    {
      id: 'am-2024',
      year: 2024,
      titleKey: 'achievements.am_2024.title',
      summaryKey: 'achievements.am_2024.summary',
      detailKey: 'achievements.am_2024.detail',
      impactKey: 'achievements.am_2024.impact',
      doc: 'https://example.com/telecare-plus',
      badge: badge2,
      category: 'Quản trị & Đổi mới',
    },
    {
      id: 'gh-2024',
      year: 2024,
      titleKey: 'achievements.gh_2024.title',
      summaryKey: 'achievements.gh_2024.summary',
      detailKey: 'achievements.gh_2024.detail',
      impactKey: 'achievements.gh_2024.impact',
      doc: 'https://example.com/healthy-communities',
      badge: badge3,
      category: 'Y tế cộng đồng',
    },
    {
      id: 'patient-exp-2023',
      year: 2023,
      titleKey: 'achievements.patient_exp_2023.title',
      summaryKey: 'achievements.patient_exp_2023.summary',
      detailKey: 'achievements.patient_exp_2023.detail',
      impactKey: 'achievements.patient_exp_2023.impact',
      doc: null,
      badge: badge1,
      category: 'Trải nghiệm bệnh nhân',
    }
  ];

  const [modalData, setModalData] = useState(null);
  const openModal = (a) => setModalData(a);
  const closeModal = () => setModalData(null);

  // add scroll reveal for achievement cards
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.achievement-card').forEach(el => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="achievements-page">
      <Navbar />

      <section className="ach-hero">
        <div className="ach-hero-inner container">
          <div className="ach-hero-left">
            <h1>{t('achievements_title')}</h1>
            <div className="laurels-row">
              {laurels.map((y, i) => (
                    <div className="laurel" key={y}>
                      <img src={badges[i % badges.length]} alt={`laurel-${y}`} />
                      <div className="laurel-year">{y}</div>
                    </div>
              ))}
            </div>
          </div>
          <div className="ach-hero-right">
            <div className="hero-frame">
              <img src={group} alt="team" />
            </div>
          </div>
        </div>
      </section>

      <section className="ach-intro container">
        <p className="lead">{t('achievements_desc')}</p>
        <div className="laurel-grid">
          {locations.map((loc, idx) => (
            <div className="laurel-card" key={idx}>
              <img src={badges[idx % badges.length]} alt="laurel" />
              <h4>{loc}</h4>
              <p className="meta">Khoa Xét Nghiệm</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ach-timeline">
        <div className="container">
          <div className="timeline-years">2012 &nbsp; 2016 &nbsp; 2017 &nbsp; 2018 &nbsp; 2019 &nbsp; 2020 &nbsp; 2021 &nbsp; 2022 &nbsp; 2023 &nbsp; 2024</div>
          <AwardsChart achievements={achievements} yearsRange={[2016,2017,2018,2019,2020,2021,2022,2023,2024]} />
          <div className="timeline-awards">
            <div className="award">
              <img src={badge2} alt="award" />
              <h3>2024</h3>
              <p className="award-title">Asian Management Excellence Awards 2024</p>
              <p className="award-desc">Bệnh viện Health Plus — Bệnh viện đổi mới sáng tạo của Năm</p>
            </div>
            <div className="award">
              <img src={badge3} alt="award" />
              <h3>2024</h3>
              <p className="award-title">GlobalHealth Asia-Pacific Award 2024</p>
              <p className="award-desc">Bệnh viện Health Plus — Bệnh viện Việt Nam của Năm</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ach-detailed container">
  <h2 className="section-title">{t('achievements_section_title')}</h2>
  <p className="section-sub">{t('achievements_section_sub')}</p>

        <div className="ach-grid">
          {achievements.map((a) => (
            <article className={`achievement-card`} key={a.id}>
          <div className="achievement-header">
            <img loading="lazy" className="achievement-badge" src={a.badge} alt={t(a.titleKey)} />
                <div className="achievement-meta">
                  <div className="ach-year">{a.year}</div>
                  <h3 className="ach-title">{t(a.titleKey)}</h3>
                  <div className="chips">
                    <span className="chip">{a.category}</span>
                    <span className="chip">{t(a.impactKey)}</span>
                  </div>
                </div>
              </div>

              <p className="ach-summary">{t(a.summaryKey)}</p>

              <div className="ach-actions">
                <button className="btn btn-primary btn-with-icon" onClick={() => openModal(a)}>
                  {t('view_details')}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ach-testimonial container">
        <div className="test-left">
          <blockquote>
            Bệnh viện thuộc hệ thống y khoa Health Plus luôn nằm trong số những nơi có chất lượng hàng đầu cả nước và nhận được nhiều giải thưởng uy tín. Hơn 5.000 nhân viên làm việc không ngừng nghỉ để đảm bảo rằng tất cả bệnh nhân của chúng tôi đều nhận được sự chăm sóc tốt nhất.
          </blockquote>
          <p className="cite">Ông Nguyễn Vinh Hiếu<br/><span>Tổng giám đốc Tập đoàn Y khoa Health Plus</span></p>
        </div>
        <div className="test-right">
          <img src={group} alt="award ceremony" />
        </div>
      </section>

      <AchievementModal open={!!modalData} onClose={closeModal} data={modalData} t={t} />
      <Footer />
      <ScrollTop />
    </div>
  );
}

export default Achievements;
