import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStethoscope } from "@fortawesome/free-solid-svg-icons";
import storage from '../Utils/storage';
// DoctorProfileDropdown is available but not used here; keep import commented for future use
// import DoctorProfileDropdown from './DoctorProfileDropdown';
import "../Styles/Navbar.clean.css";
import "../Styles/Footer.css";
import "../Styles/DoctorDropdown.css";

function DoctorHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [user, setUser] = React.useState(null);
  const lang = storage.getRaw("hp_lang", i18n.language || "vi");
  
  React.useEffect(() => {
    const userData = storage.getJSON("hp_user");
    const token = storage.getRaw("hp_token");
    
    if (!userData || !token || userData.role !== 'doctor') {
      storage.remove("hp_user");
      storage.remove("hp_token");
      navigate("/login");
      return;
    }
    
    setUser(userData);
  }, [navigate]);
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);
  const profileMenuRef = React.useRef(null);

  React.useEffect(() => {
    // Redirect patients to their profile page
    if (user?.role === 'patient' && location.pathname === '/doctor-profile') {
      navigate('/profile');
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

  const handleLogout = React.useCallback(() => {
    storage.remove("hp_user");
    storage.remove("hp_token");
    navigate("/login");
  }, [navigate]);

  const menuItems = [
    { path: "/doctor-profile", label: lang === "vi" ? "Bảng điều khiển" : "Dashboard" },
    { path: "/appointments", label: lang === "vi" ? "Lịch hẹn" : "Appointments" },
    { path: "/patients", label: lang === "vi" ? "Bệnh nhân" : "Patients" },
    { path: "/prescriptions", label: lang === "vi" ? "Đơn thuốc" : "Prescriptions" },
  ];

  return (
    <div className="navbar-section doctor-navbar">
      <div className="navbar-inner">
        <h1 className="navbar-title">
          <Link to="/doctor-profile">
            Health <span className="navbar-sign">+</span>
            <span className="doctor-portal">{t('doctor_portal')}</span>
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
                <span className="navbar-avatar-fallback">
                  <FontAwesomeIcon icon={faStethoscope} />
                </span>
              )}
              <span className="navbar-username">{user?.name || 'Doctor'}</span>
            </button>
            {showProfileMenu && (
              <div className="profile-dropdown doctor-dropdown">
                <div className="profile-dropdown-header">
                  <div className="doctor-avatar-wrapper">
                    {user?.photo ? (
                      <img src={user.photo} alt={user.name} className="dropdown-avatar" />
                    ) : (
                      <span className="dropdown-avatar-fallback">
                        <FontAwesomeIcon icon={faStethoscope} />
                      </span>
                    )}
                    <span className="doctor-status-badge online"></span>
                  </div>
                  <div className="dropdown-user-info">
                    <span className="dropdown-username">{user?.name || 'Doctor'}</span>
                    <span className="dropdown-speciality">{user?.speciality || t('specialty_loading')}</span>
                    <span className="dropdown-id">ID: {user?.cardNumber || 'DOC-***'}</span>
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                <div className="profile-dropdown-content">
                  <div className="dropdown-section">
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        // Prevent default navigation and use navigate function
                        navigate('/doctor-profile');
                      }}
                    >
                      <FontAwesomeIcon icon={faStethoscope} className="dropdown-icon" />
                      {t('dashboard')}
                    </button>
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate('/doctor-settings');
                      }}
                    >
                      <FontAwesomeIcon icon={faStethoscope} className="dropdown-icon" />
                      {t('settings')}
                    </button>
                  </div>
                  <div className="dropdown-divider"></div>
                  <div className="dropdown-section">
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate('/appointments');
                      }}
                    >
                      <FontAwesomeIcon icon={faStethoscope} className="dropdown-icon" />
                      {t('appointments')}
                    </button>
                    <button 
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate('/patients');
                      }}
                    >
                      <FontAwesomeIcon icon={faStethoscope} className="dropdown-icon" />
                      {t('patients')}
                    </button>
                  </div>
                  <div className="dropdown-divider"></div>
                  <div className="dropdown-section">
                    <button 
                      onClick={() => {
                        setShowProfileMenu(false);
                        handleLogout();
                      }} 
                      className="dropdown-item dropdown-logout"
                    >
                      <FontAwesomeIcon icon={faStethoscope} className="dropdown-icon" />
                      {t('logout')}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DoctorFooter() {
  const { t } = useTranslation();
  return (
    <div className="footer-section doctor-footer">
      <div className="ft-copyright">
        <p>© 2013-2023 Health+ Doctor Portal. All rights reserved.</p>
        <ul className="ft-social-links">
          <li>
            <Link to="/legal" className="footer-link">
              {t('privacy_policy')}
            </Link>
          </li>
          <li>
            <Link to="/legal" className="footer-link">
              {t('terms_of_service')}
            </Link>
          </li>
          <li>
            <a href="mailto:support@healthplus.com" className="footer-link">
              {t('contact_support')}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

function DoctorLayout({ children }) {
  return (
    <div className="doctor-layout">
      <DoctorHeader />
      <main className="main-content doctor-content">{children}</main>
      <DoctorFooter />
    </div>
  );
}

export default DoctorLayout;