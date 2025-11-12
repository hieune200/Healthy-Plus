import React from 'react';
import { Link } from 'react-router-dom';
function DoctorDropdown({ user, onClose, handleLogout }) {
  
  return (
    <div className="profile-dropdown">
      <div className="profile-dropdown-header">
        {user?.photo ? (
          <img src={user.photo} alt={user.name} className="dropdown-avatar" />
        ) : (
          <span className="dropdown-avatar-fallback">
            {(user?.name || 'D').charAt(0).toUpperCase()}
          </span>
        )}
        <div className="dropdown-user-info">
          <span className="dropdown-username">{user?.name || 'Doctor'}</span>
          <span className="dropdown-role">Bác sĩ</span>
        </div>
      </div>
      <div className="profile-dropdown-content">
        <Link 
          to="/doctor-profile" 
          className="dropdown-item" 
          onClick={onClose}
        >
          Thông tin cá nhân
        </Link>
        <Link 
          to="/doctor-patients" 
          className="dropdown-item" 
          onClick={onClose}
        >
          Bệnh nhân của tôi
        </Link>
        <Link 
          to="/doctor-appointments" 
          className="dropdown-item" 
          onClick={onClose}
        >
          Lịch hẹn
        </Link>
        <Link 
          to="/doctor-settings" 
          className="dropdown-item" 
          onClick={onClose}
        >
          Cài đặt
        </Link>
        <button onClick={handleLogout} className="dropdown-item dropdown-logout">
          Đăng xuất
        </button>
      </div>
    </div>
  );
}

export default DoctorDropdown;