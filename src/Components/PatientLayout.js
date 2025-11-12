import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCommentDots } from "@fortawesome/free-solid-svg-icons";
import SubscribeNewsletter from "./SubscribeNewsletter";
import storage from '../Utils/storage';
import LiveChat from './LiveChat';
import DoctorDropdown from './DoctorDropdown';
import "../Styles/Navbar.clean.css";
import "../Styles/Footer.css";

function PatientHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const user = storage.getJSON("hp_user");
  const lang = storage.getRaw("hp_lang", i18n.language || "vi");
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);
  const profileMenuRef = React.useRef(null);

  React.useEffect(() => {
    // Only redirect doctors to their profile page when accessing patient profile
    if (user?.role === 'doctor' && location.pathname === '/profile') {
      navigate('/doctor-profile');
    }
  }, [user, location.pathname, navigate]);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLangChange = () => {
    const next = lang === "vi" ? "en" : "vi";
    storage.setRaw("hp_lang", next);
    i18n.changeLanguage(next);
    window.dispatchEvent(new Event("hp_lang_changed"));
  };

  const handleLogout = () => {
    storage.remove("hp_user");
    storage.remove("hp_token");
    navigate("/login");
  };

  const menuItems = [
    { path: "/", label: lang === "vi" ? "Trang chủ" : "Home" },
    { path: "/services", label: lang === "vi" ? "Dịch vụ" : "Services" },
    { path: "/about", label: lang === "vi" ? "Về chúng tôi" : "About" },
    { path: "/achievements", label: lang === "vi" ? "Thành tựu" : "Achievements" },
    { path: "/news", label: lang === "vi" ? "Tin tức" : "News" },
    { path: "/doctors", label: lang === "vi" ? "Bác sĩ" : "Doctors" }
  ];

  return (
    <div className="navbar-section">
      <div className="navbar-inner">
        <h1 className="navbar-title">
          <Link to="/">
            Health <span className="navbar-sign">+</span>
          </Link>
        </h1>

        <ul className="navbar-items">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={"navbar-links" + (location.pathname === item.path ? " active" : "")}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button
            className="navbar-links lang-toggle"
            onClick={handleLangChange}
            title={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}
          >
            <span className="lang-label">{lang === "vi" ? "VN" : "EN"}</span>
          </button>

          <div className="navbar-profile-menu" ref={profileMenuRef}>
            <button 
              className="navbar-user-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              title={user?.name}
            >
              {user?.photo ? (
                <img src={user.photo} alt={user.name} className="navbar-avatar" />
              ) : (
                <span className="navbar-avatar-fallback">{(user?.name || 'U').charAt(0).toUpperCase()}</span>
              )}
              <span className="navbar-username">FAM ****3673</span>
            </button>
            {showProfileMenu && (
              user?.role === 'doctor' ? (
                <DoctorDropdown 
                  user={user}
                  onClose={() => setShowProfileMenu(false)}
                  handleLogout={handleLogout}
                />
              ) : (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-header">
                    {user?.photo ? (
                      <img src={user.photo} alt={user.name} className="dropdown-avatar" />
                    ) : (
                      <span className="dropdown-avatar-fallback">{(user?.name || 'U').charAt(0).toUpperCase()}</span>
                    )}
                    <div className="dropdown-user-info">
                      <span className="dropdown-username">{user?.name || 'User'}</span>
                      <span className="dropdown-id">FAM ****3673</span>
                    </div>
                  </div>
                  <div className="profile-dropdown-content">
                    <Link 
                      to="/profile" 
                      className="dropdown-item" 
                      onClick={() => setShowProfileMenu(false)}
                    >
                      {t('view_profile')}
                    </Link>
                    <button onClick={handleLogout} className="dropdown-item dropdown-logout">
                      {t('logout')}
                    </button>
                  </div>
                </div>
              )
            )}
          </div>

          <button className="navbar-btn">
            <FontAwesomeIcon icon={faCommentDots} />
            {lang === "vi" ? " Tư vấn" : " Consultation"}
          </button>
        </div>
      </div>
    </div>
  );
}

function PatientFooter() {
  const { t } = useTranslation();
  return (
    <div className="footer-section">
      <div className="footer-container">
        <div className="ft-info">
          <div className="ft-info-p1">
            <p className="ft-title">
              Health <span className="ft-sign">+</span>
            </p>
            <p className="ft-description">{t("ft_description")}</p>
          </div>
          <SubscribeNewsletter />
        </div>

        <div className="ft-list">
          <p className="ft-list-title">{t("services")}</p>
          <ul className="ft-list-items">
            <li>
              <Link to="/emergency">{t("ft_service_emergency")}</Link>
            </li>
            <li>
              <Link to="/cardiology">{t("ft_service_cardiology")}</Link>
            </li>
            <li>
              <Link to="/dental">{t("ft_service_dental")}</Link>
            </li>
            <li>
              <Link to="/prescriptions">{t("ft_service_prescriptions")}</Link>
            </li>
            <li>
              <Link to="/doctor-info">{t("ft_service_for_doctors")}</Link>
            </li>
          </ul>
        </div>

        <div className="ft-list">
          <p className="ft-list-title">{t("legal")}</p>
          <ul className="ft-list-items">
            <li>
              <Link to="/legal">{t("legal_info")}</Link>
            </li>
            <li>
              <Link to="/legal">{t("privacy_policy")}</Link>
            </li>
            <li>
              <Link to="/legal">{t("terms_of_service")}</Link>
            </li>
            <li>
              <Link to="/legal">{t("consultation")}</Link>
            </li>
            <li>
              <Link to="/legal">{t("how_it_works")}</Link>
            </li>
          </ul>
        </div>

        <div className="ft-list" id="contact">
          <p className="ft-list-title">{t("contact")}</p>
          <ul className="ft-list-items">
            <li>
              <a href="mailto:support@healthplus.com">support@healthplus.com</a>
            </li>
            <li>
              <a href="mailto:nvhieu.20it10@vku.udn.vn">nvhieu.20it10@vku.udn.vn</a>
            </li>
            <li>
              <a href="tel:+84869600976">+0869 600 976</a>
            </li>
            <li>
              <a href="tel:+84356361371">+0356 361 371</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="ft-copyright">
        <p>© 2013-2023 Health+. All rights reserved.</p>
        <ul className="ft-social-links">
          <li>
            <a
              href="https://linkedin.com/in/VinhHieu/"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 448 512">
                <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="https://facebook.com/"
              title="FaceBook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 320 512">
                <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="https://twitter.com/VinhHieu/"
              title="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512">
                <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

function PatientLayout({ children }) {
  return (
    <div className="patient-layout">
      <PatientHeader />
      <main className="main-content">{children}</main>
      <PatientFooter />
      <LiveChat />
    </div>
  );
}

export default PatientLayout;