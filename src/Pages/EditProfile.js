import React, { useState, useEffect } from "react";
import storage from '../Utils/storage';
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";
import "../Styles/EditProfile.css";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function EditProfile() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [photoData, setPhotoData] = useState(null);
  const [photoName, setPhotoName] = useState('');
  const [loading, setLoading] = useState(false);
  

  // Load user data when component mounts
  useEffect(() => {
    const user = storage.getJSON('hp_user');
    if (!user) {
      toast.error('Vui lòng đăng nhập');
      navigate('/login');
      return;
    }
    setFullName(user.name || '');
    setEmail(user.email || '');
    setDob(user.dob || '');
    setPhone(user.phone || '');
    setAddress(user.address || '');
    setGender(user.gender || '');
    setBloodGroup(user.bloodGroup || '');
    setEmergencyContact(user.emergencyContact || '');
    setPhotoData(user.photo || null);
  }, [navigate]);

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

  // helper: resize image
  function resizeImageFile(file, maxWidth = 1024, maxHeight = 1024, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.onload = (ev) => {
        const img = new Image();
        img.onerror = () => reject(new Error('Failed to load image'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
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
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }
    setLoading(true);
    
    try {
      // Get existing user data
      const existingUser = storage.getJSON('hp_user');
      if (!existingUser) throw new Error('User not found');

      // Update user info
      const updatedUser = {
        ...existingUser,
        name: fullName.trim(),
        email: email.trim(),
        dob: dob,
        phone: phone.trim(),
        address: address.trim(),
        gender: gender.trim(),
        bloodGroup: bloodGroup.trim(),
        emergencyContact: emergencyContact.trim(),
        photo: photoData
      };
      
      // Save to storage
      storage.setJSON('hp_user', updatedUser);
      
      // Update UI
      window.dispatchEvent(new Event('hp_auth_changed'));
      
      toast.success('Cập nhật thông tin thành công');
      navigate('/');
    } catch (err) {
      console.error(err);
      toast.error('Cập nhật thất bại. Vui lòng thử lại');
    } finally {
      setLoading(false);
    }
  }

  async function handleFileChange(e) {
    const f = (e && e.target && e.target.files && e.target.files[0]) || null;
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      toast.error('Vui lòng chọn file hình ảnh');
      return;
    }
    if (f.size > 8 * 1024 * 1024) {
      toast.error('Kích thước ảnh tối đa 8MB');
      return;
    }
    setPhotoName(f.name);
    try {
      const resized = await resizeImageFile(f, 1024, 1024, 0.85);
      const blob = dataURLToBlob(resized);
      if (blob.size > 5 * 1024 * 1024) {
        toast.error('Ảnh sau khi nén vẫn lớn hơn 5MB, vui lòng chọn ảnh nhỏ hơn');
        return;
      }
      setPhotoData(resized);
    } catch (err) {
      console.error(err);
      toast.error('Không thể xử lý ảnh. Vui lòng thử lại.');
    }
  }

  // drag & drop handlers
  function handleDragOver(ev) {
    ev.preventDefault();
    ev.stopPropagation();
    ev.currentTarget.classList.add('drag-over');
  }
  
  function handleDragLeave(ev) {
    ev.preventDefault();
    ev.stopPropagation();
    ev.currentTarget.classList.remove('drag-over');
  }
  
  async function handleDrop(ev) {
    ev.preventDefault();
    ev.stopPropagation();
    const input = ev.currentTarget;
    input.classList.remove('drag-over');
    const f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if (!f) return;
    await handleFileChange({ target: { files: [f] } });
  }

  function removePhoto() {
    setPhotoData(null);
    setPhotoName('');
  }

  return (
    <div className="login-section">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="currentColor"/>
              <path d="M12 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 10c2.7 0 5.8 1.29 6 2H6c.23-.72 3.31-2 6-2zm0-2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="#fff"/>
            </svg>
          </div>
          <div className="login-header-text">
            <h2>Chỉnh sửa thông tin</h2>
            <p className="login-subtitle">Cập nhật thông tin cá nhân của bạn</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="profile-photo-section">
            <div className="profile-photo-container">
              <div
                className="profile-photo-upload"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {photoData ? (
                  <img src={photoData} alt={photoName || 'preview'} className="profile-photo" />
                ) : (
                  <div className="profile-photo-placeholder">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#e5e7eb"/>
                      <path d="M12 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 10c2.7 0 5.8 1.29 6 2H6c.23-.72 3.31-2 6-2z" fill="#9ca3af"/>
                    </svg>
                  </div>
                )}
                <input
                  id="photo-input"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="photo-input"
                />
                <div className="photo-upload-overlay">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              {photoData && (
                <button type="button" className="remove-photo-btn" onClick={removePhoto}>
                  Xóa ảnh
                </button>
              )}
            </div>
          </div>

          <div className="form-grid">
            <label className="login-label">
              <span className="label-text">Họ và tên</span>
              <input
                className="login-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </label>

            <label className="login-label">
              <span className="label-text">Email</span>
              <input
                className="login-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="login-label">
              <span className="label-text">Ngày sinh</span>
              <input
                className="login-input"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </label>

            <label className="login-label">
              <span className="label-text">Số điện thoại</span>
              <input
                className="login-input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>

            <label className="login-label">
              <span className="label-text">Địa chỉ</span>
              <input
                className="login-input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </label>

            <label className="login-label">
              <span className="label-text">Giới tính</span>
              <select
                className="login-input"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Chọn giới tính</option>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
                <option value="Khác">Khác</option>
              </select>
            </label>

            <label className="login-label">
              <span className="label-text">Nhóm máu</span>
              <select
                className="login-input"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              >
                <option value="">Chọn nhóm máu</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </label>

            <label className="login-label">
              <span className="label-text">Liên hệ khẩn cấp</span>
              <input
                className="login-input"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                placeholder="Tên & Số điện thoại"
              />
            </label>
          </div>

          <div className="login-actions">
            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? 'Đang cập nhật...' : 'Cập nhật thông tin'}
            </button>
          </div>
        </form>
        <ToastContainer position="top-center" />
      </div>
    </div>
  );
}

export default EditProfile;