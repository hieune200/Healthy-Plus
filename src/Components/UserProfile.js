import React, { useState } from 'react';
import storage from '../Utils/storage';
import { toast } from 'react-toastify';

export default function UserProfile({ user, onClose }) {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [photoData, setPhotoData] = useState(user?.photo || null);
  const [photoName, setPhotoName] = useState('');
  const [saving, setSaving] = useState(false);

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
      const raw = storage.getRaw('hp_user');
      const u = raw ? JSON.parse(raw) : null;
      if (!u || !u.card) { toast.error('Không tìm thấy thông tin người dùng'); return; }
      const fd = new FormData();
      fd.append('name', name);
      fd.append('email', email || '');
      if (photoData && typeof photoData === 'string' && photoData.startsWith('data:')) {
        const blob = dataURLToBlob(photoData);
        fd.append('photo', blob, `avatar.${photoName || 'png'}`);
      }
      const resp = await fetch(`/api/users/${u.card}`, { method: 'PUT', body: fd });
      const j = await resp.json();
      if (!resp.ok) throw new Error(j.error || 'Update failed');
      const updated = j.user;
      const localUser = { name: updated.name, email: updated.email, photo: updated.photoUrl || u.photo || null, card: u.card };
      storage.setJSON('hp_user', localUser);
      window.dispatchEvent(new Event('hp_auth_changed'));
      toast.success('Cập nhật thành công');
      onClose && onClose();
    } catch (err) {
      console.error(err);
      toast.error('Cập nhật thất bại');
    } finally { setSaving(false); }
  }

  function handleFileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) { toast.error('Vui lòng chọn file hình ảnh'); return; }
    setPhotoName(f.name);
    const reader = new FileReader();
    reader.onload = (ev) => setPhotoData(ev.target.result);
    reader.readAsDataURL(f);
  }

  function handleLogout() {
    storage.remove('hp_user');
    window.dispatchEvent(new Event('hp_auth_changed'));
    onClose && onClose();
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <h3>Thông tin tài khoản</h3>
        <label className="login-label"><span className="label-text">Họ và tên</span>
          <input className="login-input" value={name} onChange={(e)=>setName(e.target.value)} />
        </label>
        <label className="login-label"><span className="label-text">Email</span>
          <input className="login-input" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </label>
        <label className="login-label"><span className="label-text">Ảnh đại diện</span>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {photoData && <div style={{ marginTop:8 }}><img src={photoData} alt="preview" style={{ width:88, height:88, objectFit:'cover', borderRadius:8 }} /></div> }
        </label>
        <div style={{ display:'flex', gap:8, justifyContent:'flex-end', marginTop:12 }}>
          <button className="login-btn" onClick={handleLogout} style={{ background:'#fff', color:'#111', border:'1px solid #eee' }}>Đăng xuất</button>
          <button className="login-btn" onClick={handleSave} disabled={saving}>{saving ? 'Đang lưu...' : 'Lưu'}</button>
          <button className="login-btn" onClick={onClose} style={{ background:'transparent', border:'1px solid #eee' }}>Đóng</button>
        </div>
      </div>
    </div>
  );
}

