import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { t } = useTranslation();

  function validEmail(e) {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(e);
  }

  const handleSubmit = (ev) => {
    ev.preventDefault();
  if (!validEmail(email)) { toast.error(t('forgot_toast_invalid_email')); return }
    // simulate send
    setTimeout(() => {
      setSent(true);
      toast.success(t('forgot_toast_sent'));
    }, 700);
  }

  return (
    <div className="login-section">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="currentColor"/>
              <path d="M15 11h-2V9a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z" fill="#fff"/>
            </svg>
          </div>
          <div className="login-header-text">
            <h2>{t('forgot_title')}</h2>
            <p className="login-subtitle">{t('forgot_subtitle')}</p>
          </div>
        </div>

        {!sent ? (
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label">
              <span className="label-text">{t('forgot_label_email')}</span>
              <input className="login-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required aria-label={t('forgot_label_email')} />
            </label>

            <div className="login-actions">
              <button className="login-btn" type="submit">{t('forgot_btn_send')}</button>
            </div>
          </form>
        ) : (
          <div style={{ paddingTop: 8 }}>
            <p>{t('forgot_sent_message_prefix')} <strong>{email}</strong>. {t('forgot_sent_message_suffix')}</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
              <button className="login-btn" onClick={() => navigate('/login')}>{t('forgot_back_to_login')}</button>
            </div>
          </div>
        )}

        <ToastContainer position="top-center" />
      </div>
    </div>
  );
}

export default ForgotPassword;
