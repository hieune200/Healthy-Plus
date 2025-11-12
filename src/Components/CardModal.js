import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import storage from '../Utils/storage';
import '../Styles/CardModal.css';

function CardModal({ cardNumber }) {
  const [showCopySuccess, setShowCopySuccess] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Lưu số thẻ vào localStorage khi component được tạo
  useEffect(() => {
    if (cardNumber) {
      const savedCards = storage.getRaw('healthplus_cards', []);
      if (!savedCards.includes(cardNumber)) {
        storage.setRaw('healthplus_cards', [...savedCards, cardNumber]);
      }
    }
  }, [cardNumber]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cardNumber);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const goToLogin = () => {
    navigate('/login');
  };

  const goToEditProfile = () => {
    navigate('/edit-profile');
  };

  return (
    <div className="card-modal">
      <h2>{t('card_title', 'Mã thẻ của bạn')}</h2>
      <p>{t('card_description', 'Ghi lại mã thẻ sau để dùng cho thao tác đăng nhập tại trang Đăng nhập.')}</p>
      
      <div className="card-number">{cardNumber}</div>
      
      <div className="card-actions">
        <button className="card-btn btn-copy" onClick={handleCopy}>
          {t('copy_card_number', 'Sao chép')}
        </button>
        <button className="card-btn btn-goto-login" onClick={goToLogin}>
          {t('goto_login', 'Đi tới Đăng nhập')}
        </button>
        <button className="card-btn btn-register" onClick={() => navigate('/profile')}>
          {t('view_profile', 'Xem thông tin chi tiết')}
        </button>
        <button className="card-btn btn-edit" onClick={goToEditProfile}>
          {t('edit_profile', 'Sửa thông tin')}
        </button>
      </div>

      <div className={`success-message ${showCopySuccess ? 'show' : ''}`}>
        {t('copy_success', 'Đã sao chép thành công!')}
      </div>
    </div>
  );
}

export default CardModal;