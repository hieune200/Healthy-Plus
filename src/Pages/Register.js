import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import storage from '../Utils/storage';
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CardModal from '../Components/CardModal';

function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [photoData, setPhotoData] = useState(null);
  const [photoName, setPhotoName] = useState('');
  const [loading, setLoading] = useState(false);
  const [createdCard, setCreatedCard] = useState('');
  const [showCardPanel, setShowCardPanel] = useState(false);
  const { t } = useTranslation();

  // helper: convert dataURL to Blob
  function dataURLToBlob(dataURL) {
    const parts = dataURL.split(',');
    const meta = parts[0].match(/:(.*?);/);
    const mime = meta ? meta[1] : '';
    const binary = atob(parts[1]);
    const len = binary.length;
    const buf = new Uint8Array(len);
    for (let i = 0; i < len; i++) buf[i] = binary.charCodeAt(i);
    return new Blob([buf], { type: mime });
  }

  // helper: resize image client-side to fit within max dims and return dataURL
  function resizeImageFile(file, maxWidth = 1024, maxHeight = 1024, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.onload = (ev) => {
        const img = new Image();
        img.onerror = () => reject(new Error('Failed to load image'));
        img.onload = () => {
          let { width, height } = img;
          // compute target size while preserving aspect ratio
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          // draw with white background for JPEG to avoid transparent black
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          // choose output type: preserve png if original has alpha
          const hasAlpha = file.type === 'image/png' || file.type === 'image/webp';
          const outType = hasAlpha ? 'image/png' : 'image/jpeg';
          const dataURL = canvas.toDataURL(outType, quality);
          resolve(dataURL);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }



  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      toast.error(t('register_toast_missing_fields'));
      return;
    }
    setLoading(true);
    
    try {
      // Tạo số thẻ ngẫu nhiên 12 chữ số
      const randomCard = Array(12).fill(0).map(() => Math.floor(Math.random() * 10)).join('');
      
      // Lưu thông tin user vào local storage
      const localUser = {
        name: fullName.trim(),
        email: email.trim(),
        photo: photoData,
        card: randomCard
      };
      
      try { 
        storage.setJSON('hp_user', { ...localUser, role: 'patient' }); 
        storage.setRaw('hp_token', 'dummy-token'); // Thêm token giả lập
      } catch (err) {
        console.error('Failed to save to storage:', err);
      }

      setCreatedCard(randomCard);
      setShowCardPanel(true);
      toast.success(t('register_toast_created', { display: localUser.name }));
    } catch (err) {
      console.error(err);
      toast.error('Đăng ký thất bại. Vui lòng thử lại');
    } finally {
      setLoading(false);
    }
  }

  function autoLogin() {
    if (!createdCard) return;
    try {
      // Lấy thông tin user từ local storage
      const localUser = storage.getJSON('hp_user');
      if (!localUser) throw new Error('User not found');
      
      // Dispatch event để cập nhật UI
      window.dispatchEvent(new Event('hp_auth_changed'));
      
      toast.success('Đăng nhập thành công');
      setShowCardPanel(false);
      navigate('/');
    } catch (err) {
      console.error(err);
      toast.error('Đăng nhập tự động thất bại');
    }
  }

  async function handleFileChange(e){
    const f = (e && e.target && e.target.files && e.target.files[0]) || null;
    if(!f) return;
    if(!f.type.startsWith('image/')){ toast.error('Vui lòng chọn file hình ảnh'); return }
    // initial client-side cap: 8MB original
    if(f.size > 8 * 1024 * 1024){ toast.error('Kích thước ảnh tối đa 8MB'); return }
    setPhotoName(f.name);
    try{
      const resized = await resizeImageFile(f, 1024, 1024, 0.85);
      const blob = dataURLToBlob(resized);
      if(blob.size > 5 * 1024 * 1024){ toast.error('Ảnh sau khi nén vẫn lớn hơn 5MB, vui lòng chọn ảnh nhỏ hơn'); return }
      setPhotoData(resized);
    }catch(err){
      console.error(err);
      toast.error('Không thể xử lý ảnh. Vui lòng thử lại.');
    }
  }

  // drag & drop handlers
  function handleDragOver(ev){ ev.preventDefault(); ev.stopPropagation(); ev.currentTarget.classList.add('drag-over'); }
  function handleDragLeave(ev){ ev.preventDefault(); ev.stopPropagation(); ev.currentTarget.classList.remove('drag-over'); }
  async function handleDrop(ev){
    ev.preventDefault(); ev.stopPropagation();
    const input = ev.currentTarget;
    input.classList.remove('drag-over');
    const f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if(!f) return;
    // delegate to the same handler by creating a fake event-like object
    await handleFileChange({ target: { files: [f] } });
  }

  function removePhoto(){ setPhotoData(null); setPhotoName(''); }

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
        alignItems: 'stretch',
        gap: '40px',
        background: '#ffffff',
        borderRadius: '20px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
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
          borderRadius: '16px'
        }}>
          <div className="login-header">
            
          <div className="login-header-text">
            <h2>{t('register_page_title')}</h2>
            <p className="login-subtitle">{t('register_page_subtitle')}</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-label">
            <span className="label-text">{t('register_label_name')}</span>
            <input className="login-input" value={fullName} onChange={(e) => setFullName(e.target.value)} required aria-label={t('register_label_name')} />
          </label>

          <label className="login-label">
            <span className="label-text">{t('register_label_email')}</span>
            <input className="login-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required aria-label={t('register_label_email')} />
          </label>

          <label className="login-label">
            <span className="label-text">{t('register_label_dob')}</span>
            <input className="login-input" type="date" value={dob} onChange={(e) => setDob(e.target.value)} aria-label={t('register_label_dob')} />
          </label>

          <label className="login-label">
            <span className="label-text">Hình ảnh (ảnh chân dung)</span>
            <div className="image-uploader" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
              {!photoData ? (
                <>
                  <label className="upload-placeholder" htmlFor="photo-input">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M12 5v14" stroke="#0b6b74" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M5 12h14" stroke="#0b6b74" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="upload-text">Chọn ảnh hoặc kéo vào đây</div>
                  </label>
                  <input id="photo-input" type="file" accept="image/*" onChange={handleFileChange} style={{display:'none'}} />
                </>
              ) : (
                <div className="upload-preview">
                  <img src={photoData} alt={photoName || 'preview'} />
                  <div className="upload-actions">
                    <button type="button" className="remove-photo" onClick={removePhoto}>Xóa</button>
                  </div>
                </div>
              )}
            </div>
          </label>

          <div className="login-actions">
            <button className="login-btn" type="submit" disabled={loading}>{loading ? t('register_btn_creating') : t('register_btn_create')}</button>
          </div>
        </form>
        <ToastContainer position="top-center" />

        {showCardPanel && (
          <CardModal 
            cardNumber={createdCard}
            onCopy={() => { navigator.clipboard && navigator.clipboard.writeText(createdCard); toast.success('Đã sao chép mã thẻ'); }}
            onNavigateToLogin={() => navigate('/login')}
            onAutoLogin={autoLogin}
            isOpen={showCardPanel}
            onClose={() => setShowCardPanel(false)}
          />
        )}
        </div>
      </div>
    </div>
  );
}

export default Register;
