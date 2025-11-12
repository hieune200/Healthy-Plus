import React from "react";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Info from "../Components/Info";
import About from "../Components/About";
import '../Styles/Services.css';
import { useTranslation } from 'react-i18next';
import BookAppointment from "../Components/BookAppointment";
import Reviews from "../Components/Reviews";
import Doctors from "../Components/Doctors";
import Footer from "../Components/Footer";

function Home() {
  const { t } = useTranslation();

  return (
    <div className="home-section">
      <Navbar />
      <Hero />
      {/* Full-width info strip (hotline / hours / address) - same style as Services page */}
      <div className="hero-info-strip">
        <div className="hero-info container">
          <div className="info-panel">
            <div className="info-icon" aria-hidden>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.12 1.21.38 2.39.76 3.5a2 2 0 0 1-.45 2.11L9.91 11.09a16 16 0 0 0 6 6l1.76-1.42a2 2 0 0 1 2.11-.45c1.11.38 2.29.64 3.5.76A2 2 0 0 1 22 16.92z" fill="#fff"/></svg>
            </div>
            <div className="info-copy">
              <div className="info-label">{t('hotline_label')}</div>
              <div className="info-value">0869600976</div>
            </div>
          </div>

          <div className="info-panel info-center">
            <div className="info-icon" aria-hidden>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 1v11l3 3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="#fff" strokeWidth="1.6"/></svg>
            </div>
            <div className="info-copy">
              <div className="info-label">{t('working_hours_label')}</div>
              <div className="info-value">Thứ 2 - Thứ 6<br/><span className="info-sub">Sáng: 7h00 - 11h00 ; Chiều: 13h30 - 16h30</span></div>
            </div>
          </div>

          <div className="info-panel info-right">
            <div className="info-icon" aria-hidden>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 10c0 6-9 13-9 13s-9-7-9-13a9 9 0 0 1 18 0z" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>
            </div>
            <div className="info-copy">
              <div className="info-label">{t('address_label')}</div>
              <div className="info-value">242 Điện Biên Phủ<br/><span className="info-sub">Thanh Khê, TP Đà Nẵng</span></div>
            </div>
          </div>
        </div>
      </div>
      <Info />
      <About />
      <BookAppointment />
      <Reviews />
      <Doctors />
      <Footer />
    </div>
  );
}

export default Home;
