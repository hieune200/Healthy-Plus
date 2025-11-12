import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import storage from '../Utils/storage';
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";
// no external image required; we'll render a small inline SVG icon

function Login() {
  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState("");
  const [error, setError] = useState("");
  const { t } = useTranslation();

  function validateCard(num) {
    const digits = (num || '').replace(/\D/g, '');
    if (!digits) return t('login_error_card_required');
    if (digits.length < 6) return t('login_error_card_short');
    if (digits.length > 20) return t('login_error_card_long');
    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validateCard(cardNumber);
    if (v) {
      setError(v);
      return;
    }

    const digits = cardNumber.replace(/\D/g, '');
    // Create a basic user object for testing
    const last4 = digits.slice(-4).padStart(4, '*');
    const display = `FAM ****${last4.slice(-4)}`;
    const user = {
      name: display,
      cardLast4: last4,
      email: 'test@example.com',
      photo: null,
      role: digits === '123456' ? 'doctor' : 'patient' // If card number is 123456, login as doctor, otherwise as patient
    };
    
    try {
      storage.setJSON('hp_user', user);
      storage.setRaw('hp_token', 'dummy-token'); // Thêm token giả lập
      window.dispatchEvent(new Event('hp_auth_changed'));
      // Navigate based on role
      if (user.role === 'doctor') {
        navigate('/doctor-profile');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('Could not save user to localStorage', err);
      setError(t('login_error_generic'));
    }
  }

  return (
    <div className="login-section" style={{
        minHeight: '100vh',
        background: '#ffffff',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
      {/* Logo để về trang chủ */}
      <div style={{
        cursor: 'pointer',
        marginBottom: '3rem',
        marginTop: '2rem'
      }} onClick={() => navigate('/')}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '38px',
          fontWeight: 'bold',
          color: '#2563eb'
        }}>
          Health <span style={{ color: '#22c55e' }}>+</span>
        </div>
      </div>

      <div className="login-container" style={{
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        gap: '40px',
        background: 'rgba(255, 255, 255, 0.9)',
        borderRadius: '20px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '40px'
      }}>
        <div className="login-illustration" aria-hidden="true" style={{
          flex: '1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <img 
            src="/images/logobv.jpg" 
            alt="Hospital Logo" 
            style={{
              width: '100%',
              maxWidth: '400px',
              height: 'auto',
              borderRadius: '20px',
              objectFit: 'cover',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
            }}
          />
        </div>

        <div className="login-card" style={{
          flex: '1',
          background: 'white',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
        }}>
          <div className="login-header" style={{ marginBottom: '30px' }}>
          
          <div className="login-header-text" style={{ textAlign: 'center' }}>
            <h2 style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#1e293b',
              marginBottom: '12px'
            }}>{t('login_page_title')}</h2>
            <p className="login-subtitle" style={{
              color: '#64748b',
              fontSize: '16px'
            }}>{t('login_page_subtitle')}</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
          <label className="login-label" style={{ display: 'block', marginBottom: '24px' }}>
            <span className="label-text" style={{
              display: 'block',
              marginBottom: '8px',
              color: '#475569',
              fontSize: '14px',
              fontWeight: '500'
            }}>{t('login_label_card')}</span>
            <div className="input-with-prefix" style={{
              display: 'flex',
              alignItems: 'center',
              border: '2px solid #e2e8f0',
              borderRadius: '10px',
              overflow: 'hidden',
              transition: 'all 0.2s'
            }}>
              <span className="prefix" style={{
                background: '#f8fafc',
                padding: '12px 16px',
                color: '#64748b',
                fontWeight: '500',
                borderRight: '2px solid #e2e8f0'
              }}>FAM</span>
              <input
                className="login-input with-prefix"
                type="text"
                inputMode="numeric"
                placeholder={t('login_placeholder_card')}
                value={cardNumber}
                onChange={(e) => { setCardNumber(e.target.value); if (error) setError(''); }}
                required
                aria-label={t('login_aria_card')}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  border: 'none',
                  outline: 'none',
                  fontSize: '16px'
                }}
              />
            </div>
            {error && <div className="input-error" style={{
              color: '#ef4444',
              fontSize: '14px',
              marginTop: '8px'
            }}>{error}</div>}
          </label>

          <div className="login-actions" style={{ marginTop: '32px' }}>
            <button type="submit" className="login-btn" style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 4px 6px rgba(37, 99, 235, 0.2)',
              ':hover': {
                transform: 'translateY(-1px)',
                boxShadow: '0 6px 8px rgba(37, 99, 235, 0.3)'
              }
            }}>
              {t('login')}
            </button>
          </div>

          <div className="login-footer" style={{
            marginTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px'
          }}>
            <button 
              type="button" 
              className="login-link"
              onClick={() => navigate('/forgot-password')}
              style={{
                color: '#2563eb',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                ':hover': {
                  textDecoration: 'underline'
                }
              }}
            >{t('forgot_card')}</button>
            <span className="login-sep" style={{ color: '#94a3b8' }}>·</span>
            <button 
              type="button" 
              className="login-link" 
              onClick={() => navigate('/register')}
              style={{
                color: '#2563eb',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                ':hover': {
                  textDecoration: 'underline'
                }
              }}
            >{t('register_new_card')}</button>
          </div>
        </form>
      </div>
      </div>
    </div>
  );
}

export default Login;
