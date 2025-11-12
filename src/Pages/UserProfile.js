import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import storage from '../Utils/storage';
import '../Styles/UserProfile.css';
import { toast, ToastContainer } from 'react-toastify';
import PatientLayout from '../Components/PatientLayout';

function UserProfile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    dob: '',
    photo: null,
    phone: '',
    address: '',
    gender: '',
    bloodGroup: '',
    emergencyContact: '',
    card: '',
    medicalHistory: [],
    appointments: []
  });

  // Mock data for medical history and appointments
  const mockData = React.useMemo(() => ({
    medicalHistory: [
      {
        id: 1,
        date: '2025-10-15',
        diagnosis: 'Viêm họng cấp',
        treatment: 'Kháng sinh, thuốc giảm đau',
        doctor: 'Dr. Nguyễn Văn A',
        notes: 'Cần tái khám sau 1 tuần'
      },
      {
        id: 2,
        date: '2025-09-20',
        diagnosis: 'Đau lưng mãn tính',
        treatment: 'Vật lý trị liệu, thuốc giảm đau',
        doctor: 'Dr. Trần Thị B',
        notes: 'Theo dõi và tập vật lý trị liệu đều đặn'
      }
    ],
    appointments: [
      {
        id: 1,
        date: '2025-11-15',
        time: '09:30',
        department: 'Khoa Nội',
        doctor: 'Dr. Nguyễn Văn A',
        status: 'Đã xác nhận'
      },
      {
        id: 2,
        date: '2025-12-01',
        time: '14:00',
        department: 'Khoa Vật lý trị liệu',
        doctor: 'Dr. Trần Thị B',
        status: 'Chờ xác nhận'
      }
    ]
  }), []);

  const { t } = useTranslation();

  useEffect(() => {
    // Load user data from storage
    const user = storage.getJSON('hp_user');
    if (!user) {
      toast.error(t('userprofile_login_required', 'Please login to view your profile'));
      navigate('/login');
      return;
    }

    // Combine stored user data with mock medical data
    setUserData(prev => ({
      ...prev,
      name: user.name || '',
      email: user.email || '',
      dob: user.dob || '',
      photo: user.photo || null,
      card: user.card || '',
      medicalHistory: mockData.medicalHistory,
      appointments: mockData.appointments
    }));
  }, [navigate, mockData, t]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    // Use locale-neutral formatting; translations can localize further if needed
    return date.toLocaleDateString();
  };

  return (
    <PatientLayout>
      <div className="user-profile-container">
  <div className="profile-header">
        <div className="profile-photo">
          {userData.photo ? (
            <img src={userData.photo} alt={userData.name} />
          ) : (
            <div className="photo-placeholder">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#e5e7eb"/>
                <path d="M12 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 10c2.7 0 5.8 1.29 6 2H6c.23-.72 3.31-2 6-2z" fill="#9ca3af"/>
              </svg>
            </div>
          )}
        </div>
        <div className="profile-info">
          <h1>{userData.name || t('not_updated', 'Not updated')}</h1>
          <p>{t('profile_card_label','Card number')}: {userData.card || t('not_updated','Not updated')}</p>
        </div>
      </div>

      <div className="profile-sections">
        <section className="info-section">
          <h2>{t('userprofile_personal_info','Personal information')}</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>{t('label_full_name','Full name')}</label>
              <p>{userData.name}</p>
            </div>
            <div className="info-item">
              <label>{t('label_email','Email')}</label>
              <p>{userData.email}</p>
            </div>
            <div className="info-item">
              <label>{t('label_dob','Date of birth')}</label>
              <p>{formatDate(userData.dob)}</p>
            </div>
            <div className="info-item">
              <label>{t('label_phone','Phone')}</label>
              <p>{userData.phone || t('not_updated','Not updated')}</p>
            </div>
            <div className="info-item">
              <label>{t('label_address','Address')}</label>
              <p>{userData.address || t('not_updated','Not updated')}</p>
            </div>
            <div className="info-item">
              <label>{t('label_gender','Gender')}</label>
              <p>{userData.gender || t('not_updated','Not updated')}</p>
            </div>
            <div className="info-item">
              <label>{t('label_blood_group','Blood group')}</label>
              <p>{userData.bloodGroup || t('not_updated','Not updated')}</p>
            </div>
            <div className="info-item">
              <label>{t('label_emergency_contact','Emergency contact')}</label>
              <p>{userData.emergencyContact || t('not_updated','Not updated')}</p>
            </div>
          </div>
        </section>

        <section className="medical-history-section">
          <h2>Lịch sử khám bệnh</h2>
          <div className="medical-history-list">
            {userData.medicalHistory.map((record) => (
              <div key={record.id} className="medical-record">
                <div className="record-header">
                  <h3>{record.diagnosis}</h3>
                  <span className="record-date">{formatDate(record.date)}</span>
                </div>
                <div className="record-details">
                  <p><strong>Bác sĩ:</strong> {record.doctor}</p>
                  <p><strong>Điều trị:</strong> {record.treatment}</p>
                  <p><strong>Ghi chú:</strong> {record.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="appointments-section">
          <h2>Lịch hẹn khám</h2>
          <div className="appointments-list">
            {userData.appointments.map((appointment) => (
              <div key={appointment.id} className="appointment-card">
                <div className="appointment-header">
                  <div className="appointment-date">
                    <strong>{formatDate(appointment.date)}</strong>
                    <span>{appointment.time}</span>
                  </div>
                  <span className={`appointment-status status-${appointment.status.toLowerCase().replace(' ', '-')}`}>
                    {appointment.status}
                  </span>
                </div>
                <div className="appointment-details">
                  <p><strong>Khoa:</strong> {appointment.department}</p>
                  <p><strong>Bác sĩ:</strong> {appointment.doctor}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      
      <div className="profile-actions">
        <button 
          className="edit-profile-btn"
          onClick={() => navigate('/edit-profile')}
        >
          Chỉnh sửa thông tin
        </button>
      </div>

      <ToastContainer position="top-center" />
      </div>
    </PatientLayout>
  );
}

export default UserProfile;