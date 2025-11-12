import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../Utils/storage';
import { toast } from 'react-toastify';
import '../Styles/Profile.css';

export default function Profile() {
  const navigate = useNavigate();
  const [user] = useState(() => {
    try {
      return storage.getJSON('hp_user') || null;
    } catch (e) {
      return null;
    }
  });
  
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [photoData, setPhotoData] = useState(user?.photo || null);
  const [photoName, setPhotoName] = useState('');
  const [saving, setSaving] = useState(false);

  // Redirect to login if no user
  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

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

  async function handleSave() {
    try {
      setSaving(true);
      if (!user || !user.card) { 
        toast.error('Không tìm thấy thông tin người dùng'); 
        return; 
      }
      const fd = new FormData();
      fd.append('name', name);
      fd.append('email', email || '');
      if (photoData && typeof photoData === 'string' && photoData.startsWith('data:')) {
        const blob = dataURLToBlob(photoData);
        fd.append('photo', blob, `avatar.${photoName || 'png'}`);
      }
      const resp = await fetch(`/api/users/${user.card}`, { method: 'PUT', body: fd });
      const j = await resp.json();
      if (!resp.ok) throw new Error(j.error || 'Update failed');
      const updated = j.user;
      const localUser = { name: updated.name, email: updated.email, photo: updated.photoUrl || user.photo || null, card: user.card };
      storage.setJSON('hp_user', localUser);
      window.dispatchEvent(new Event('hp_auth_changed'));
      toast.success('Cập nhật thành công');
    } catch (err) {
      console.error(err);
      toast.error('Cập nhật thất bại');
    } finally { 
      setSaving(false); 
    }
  }

  function handleFileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) { 
      toast.error('Vui lòng chọn file hình ảnh'); 
      return; 
    }
    setPhotoName(f.name);
    const reader = new FileReader();
    reader.onload = (ev) => setPhotoData(ev.target.result);
    reader.readAsDataURL(f);
  }

  function handleLogout() {
    storage.remove('hp_user');
    window.dispatchEvent(new Event('hp_auth_changed'));
    navigate('/login');
  }

  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h2>Thông tin tài khoản</h2>
        
        <div className="profile-avatar">
          {photoData ? (
            <img src={photoData} alt={name} />
          ) : (
            <div className="avatar-placeholder">
              {(name || '').charAt(0).toUpperCase()}
            </div>
          )}
          <div className="avatar-upload">
            <input type="file" accept="image/*" onChange={handleFileChange} id="avatar-input" />
            <label htmlFor="avatar-input">Thay đổi ảnh</label>
          </div>
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label>Họ và tên</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập họ và tên"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email"
            />
          </div>

          <div className="form-group">
            <label>Mã thẻ</label>
            <input
              type="text"
              value={user.card}
              disabled
              className="card-number"
            />
          </div>

          <div className="profile-actions">
            <button className="btn-save" onClick={handleSave} disabled={saving}>
              {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
            <button className="btn-logout" onClick={handleLogout}>
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}