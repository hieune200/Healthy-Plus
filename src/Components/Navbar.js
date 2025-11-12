import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCommentDots,
  faBars,
  faXmark,
  faUser,
  faSignOutAlt,
} from "@fortawesome/free-solid-svg-icons";
import "../Styles/Navbar.clean.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import LiveChat from "./LiveChat";
import storage from '../Utils/storage';

function Navbar() {
  const [nav, setNav] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = React.useRef(null);

  // Handle click outside to close profile menu
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [lang, setLang] = useState(() => {
    return storage.getRaw('hp_lang', i18n.language || 'vi');
  });

  // keep local lang state in sync with i18n (handles changes from other tabs/events)
  useEffect(() => {
    function onLangChanged(l){
      setLang(l);
    }
    i18n.on && i18n.on('languageChanged', onLangChanged);
    return () => {
      i18n.off && i18n.off('languageChanged', onLangChanged);
    };
  }, [i18n]);

  const openNav = () => {
    setNav(!nav);
  };

  // load user from localStorage and listen for auth changes
  useEffect(() => {
    function loadUser() {
      try {
        const raw = storage.getRaw('hp_user');
        if (raw) setUser(JSON.parse(raw));
        else setUser(null);
      } catch (e) {
        setUser(null);
      }
    }

    loadUser();

    function onAuth() {
      loadUser();
    }

    window.addEventListener('hp_auth_changed', onAuth);
    window.addEventListener('storage', onAuth);
    return () => {
      window.removeEventListener('hp_auth_changed', onAuth);
      window.removeEventListener('storage', onAuth);
    };
  }, []);

  function handleLogout() {
    // explicit logout should remove stored user only
    storage.remove('hp_user');
    window.dispatchEvent(new Event('hp_auth_changed'));
    setUser(null);
  }

  const handleChatBtnClick = () => {
    // open chat modal (also show a toast for rate-limit-like behaviour)
    if (!isButtonDisabled) {
      setShowChat(true);
      toast.info(t('chat_connecting'), {
        position: toast.POSITION.TOP_CENTER,
        onOpen: () => setIsButtonDisabled(true),
        onClose: () => setIsButtonDisabled(false),
      });
    }
  };

  return (
    <div className="navbar-section">
      <div className="navbar-inner">
      <h1 className="navbar-title">
        <Link to="/">
          Health <span className="navbar-sign">+</span>
        </Link>
      </h1>

      {/* Desktop */}
      <ul className="navbar-items">
        <li className="nav-item nav-item-home">
          <Link to="/" className={"navbar-links" + (location.pathname === '/' ? ' active' : '')}>
            {t('home')}
          </Link>
        </li>
        <li className="nav-item nav-item-services">
          <Link to="/services" className={"navbar-links" + (location.pathname === '/services' ? ' active' : '')}>
            {t('services')}
          </Link>
        </li>
        <li>
          <Link to="/about" className={"navbar-links" + (location.pathname === '/about' ? ' active' : '')}>
            {t('about')}
          </Link>
        </li>
        <li>
          <Link to="/achievements" className={"navbar-links" + (location.pathname === '/achievements' ? ' active' : '')}>
            {t('achievements')}
          </Link>
        </li>
        <li>
          <Link to="/tin-tuc" className={"navbar-links" + (location.pathname === '/tin-tuc' ? ' active' : '')}>
            {t('news','Tin tức')}
          </Link>
        </li>
        <li>
          <Link to="/specialties" className={"navbar-links" + (location.pathname === '/specialties' ? ' active' : '')}>
            {t('doctors_specialties_short','Chuyên khoa')}
          </Link>
        </li>
        <li>
          <Link to="/doctors" className={"navbar-links" + (location.pathname === '/doctors' ? ' active' : '')}>
            {t('doctors')}
          </Link>
        </li>
        {/* News link removed */}
        {/* language toggle placed before auth links */}
      </ul>

      <div className="navbar-actions">
        <button
          className="navbar-links lang-toggle"
          onClick={() => {
            const next = lang === 'vi' ? 'en' : 'vi';
            storage.setRaw('hp_lang', next);
            setLang(next);
            i18n.changeLanguage(next);
            window.dispatchEvent(new Event('hp_lang_changed'));
          }}
          title={lang === 'vi' ? t('switch_to_en') : t('switch_to_vi')}
          aria-label={lang === 'vi' ? t('switch_to_en') : t('switch_to_vi')}
        >
          <span className="lang-label">{lang === 'vi' ? 'VN' : 'EN'}</span>
        </button>

        {!user ? (
          <Link to="/login" className="navbar-links navbar-link-login">
            {t('login')}
          </Link>
        ) : (
          <div className="navbar-profile-menu" ref={profileMenuRef}>
            <button 
              className="navbar-user-btn"
              onClick={() => setProfileOpen(!profileOpen)}
              title={user.name}
            >
              {user.photo ? (
                <img src={user.photo} alt={user.name} className="navbar-avatar" />
              ) : (
                <span className="navbar-avatar-fallback">{(user.name || '').charAt(0).toUpperCase()}</span>
              )}
              <span className="navbar-username">{user.name}</span>
            </button>
            {profileOpen && (
              <div className="profile-dropdown">
                <div className="profile-dropdown-header">
                  {user.photo ? (
                    <img src={user.photo} alt={user.name} className="dropdown-avatar" />
                  ) : (
                    <span className="dropdown-avatar-fallback">{(user.name || '').charAt(0).toUpperCase()}</span>
                  )}
                  <div className="dropdown-user-info">
                    <span className="dropdown-username">{user.name}</span>
                    <span className="dropdown-id">FAM ****3673</span>
                  </div>
                </div>
                <div className="profile-dropdown-content">
                  <Link to="/profile" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                    <FontAwesomeIcon icon={faUser} />
                    {t('view_profile')}
                  </Link>
                  <button onClick={handleLogout} className="dropdown-item dropdown-logout">
                    <FontAwesomeIcon icon={faSignOutAlt} />
                    {t('logout')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <button
          className="navbar-btn"
          type="button"
          disabled={isButtonDisabled}
          onClick={handleChatBtnClick}
        >
          <FontAwesomeIcon icon={faCommentDots} /> {t('consultation')}
        </button>
      </div>

      {/* Mobile */}
      <div className={`mobile-navbar ${nav ? "open-nav" : ""}`}>
        <div onClick={openNav} className="mobile-navbar-close">
          <FontAwesomeIcon icon={faXmark} className="hamb-icon" />
        </div>

        <ul className="mobile-navbar-links">
            <li>
              <Link onClick={openNav} to="/">{t('home')}</Link>
            </li>
          <li>
            <Link onClick={openNav} to="/services" className={"navbar-links" + (location.pathname === '/services' ? ' active' : '')}>{t('services')}</Link>
          </li>
          <li>
            <Link onClick={openNav} to="/about" className={"navbar-links" + (location.pathname === '/about' ? ' active' : '')}>{t('about')}</Link>
          </li>
          <li>
            <Link onClick={openNav} to="/achievements" className={"navbar-links" + (location.pathname === '/achievements' ? ' active' : '')}>{t('achievements')}</Link>
          </li>
          <li>
            <Link onClick={openNav} to="/tin-tuc" className={"navbar-links" + (location.pathname === '/tin-tuc' ? ' active' : '')}>{t('news','Tin tức')}</Link>
          </li>
          <li>
            <Link onClick={openNav} to="/specialties" className={"navbar-links" + (location.pathname === '/specialties' ? ' active' : '')}>{t('doctors_specialties_short','Chuyên khoa')}</Link>
          </li>
          <li>
            <Link onClick={openNav} to="/doctors" className={"navbar-links" + (location.pathname === '/doctors' ? ' active' : '')}>{t('doctors')}</Link>
          </li>
          {/* News link removed from mobile menu */}
          {!user ? (
            <li>
              <Link onClick={openNav} to="/login">{t('login')}</Link>
            </li>
          ) : (
            <>
              <li>
                <Link to="/profile" onClick={openNav} className="navbar-links navbar-mobile-user" style={{ textDecoration: 'none' }}>
                  {user.photo ? <img src={user.photo} alt={user.name} className="navbar-avatar" /> : <span className="navbar-avatar-fallback">{(user.name || '').charAt(0).toUpperCase()}</span>}
                  <span style={{ marginLeft: 8 }}>{user.name}</span>
                </Link>
              </li>
              <li>
                <button onClick={() => { storage.remove('hp_user'); window.dispatchEvent(new Event('hp_auth_changed')); openNav(); }} className="navbar-links" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>{t('logout')}</button>
              </li>
            </>
          )}
          <li>
            <Link onClick={openNav} to={{ pathname: '/', hash: '#contact' }}>{t('contact')}</Link>
          </li>
        </ul>
      </div>

      {/* Hamburger Icon */}
      <div className="mobile-nav">
        <FontAwesomeIcon
          icon={faBars}
          onClick={openNav}
          className="hamb-icon"
        />
      </div>

      </div>
      <LiveChat show={showChat} onClose={() => setShowChat(false)} />
    </div>
  );
}

export default Navbar;
