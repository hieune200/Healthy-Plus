import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faStethoscope, 
  faUserMd, 
  faPrescription, 
  faCog,
  faSignOutAlt,
  faUser,
  faClock,
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
  faNotesMedical
} from "@fortawesome/free-solid-svg-icons";

const DoctorProfileDropdown = ({ user, onClose, handleLogout }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('profile');
  const [stats, setStats] = useState({
    totalPatients: 0,
    consultationsToday: 0,
    pendingPrescriptions: 0
  });
  const [recentPatients, setRecentPatients] = useState([]);
  const [recentPrescriptions, setRecentPrescriptions] = useState([]);

  useEffect(() => {
    // Simulate loading stats
    setStats({
      totalPatients: 1248,
      consultationsToday: 8,
      pendingPrescriptions: 5
    });

    // Simulate loading recent patients
    setRecentPatients([
      {
        id: 'P001',
        name: 'Nguyễn Văn A',
        appointment: '09:00 AM',
        condition: 'Viêm phổi',
        status: 'Đang điều trị'
      },
      {
        id: 'P002',
        name: 'Trần Thị B',
        appointment: '10:30 AM',
        condition: 'Theo dõi sau phẫu thuật',
        status: 'Đã khỏi'
      },
      {
        id: 'P003',
        name: 'Lê Văn C',
        appointment: '02:00 PM',
        condition: 'Khám định kỳ',
        status: 'Chờ khám'
      }
    ]);

    // Simulate loading recent prescriptions
    setRecentPrescriptions([
      {
        id: 'RX001',
        patientName: 'Nguyễn Văn A',
        date: '10/11/2025',
        medications: ['Amoxicillin', 'Paracetamol'],
        status: 'Đang dùng'
      },
      {
        id: 'RX002',
        patientName: 'Trần Thị B',
        date: '09/11/2025',
        medications: ['Omeprazole', 'Vitamin C'],
        status: 'Hoàn thành'
      }
    ]);
  }, []);

  const renderProfileTab = () => (
    <div className="doctor-profile-tab">
      <div className="doctor-basic-info">
        <div className="info-row">
          <FontAwesomeIcon icon={faUserMd} />
          <span className="info-label">{t('Chuyên khoa')}:</span>
          <span className="info-value">{user?.speciality}</span>
        </div>
        <div className="info-row">
          <FontAwesomeIcon icon={faClock} />
          <span className="info-label">{t('Kinh nghiệm')}:</span>
          <span className="info-value">{user?.experience || '15 năm'}</span>
        </div>
        <div className="info-row">
          <FontAwesomeIcon icon={faPhoneAlt} />
          <span className="info-label">{t('Số điện thoại')}:</span>
          <span className="info-value">{user?.phone || '+84 *** *** ***'}</span>
        </div>
        <div className="info-row">
          <FontAwesomeIcon icon={faEnvelope} />
          <span className="info-label">Email:</span>
          <span className="info-value">{user?.email}</span>
        </div>
        <div className="info-row">
          <FontAwesomeIcon icon={faMapMarkerAlt} />
          <span className="info-label">{t('Phòng khám')}:</span>
          <span className="info-value">{user?.office || 'Phòng 301'}</span>
        </div>
      </div>

      <div className="doctor-stats">
        <div className="stat-item">
          <div className="stat-value">{stats.totalPatients}</div>
          <div className="stat-label">{t('Tổng số bệnh nhân')}</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.consultationsToday}</div>
          <div className="stat-label">{t('Lịch hẹn hôm nay')}</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.pendingPrescriptions}</div>
          <div className="stat-label">{t('Đơn thuốc chờ')}</div>
        </div>
      </div>
    </div>
  );

  const renderPatientsTab = () => (
    <div className="doctor-patients-tab">
      <div className="tab-header">
        <h4>{t('Bệnh nhân gần đây')}</h4>
      </div>
      <div className="patients-list">
        {recentPatients.map(patient => (
          <div key={patient.id} className="patient-card">
            <div className="patient-info">
              <div className="patient-name">
                <FontAwesomeIcon icon={faUser} className="patient-icon" />
                {patient.name}
              </div>
              <div className="patient-details">
                <span className="patient-id">{patient.id}</span>
                <span className="patient-time">{patient.appointment}</span>
              </div>
            </div>
            <div className="patient-condition">
              <span className={`status-badge ${patient.status.toLowerCase().replace(' ', '-')}`}>
                {patient.status}
              </span>
              <div className="condition-text">{patient.condition}</div>
            </div>
          </div>
        ))}
      </div>
      <Link to="/doctor-profile" className="view-all-link" onClick={onClose}>
        {t('Xem tất cả bệnh nhân')}
      </Link>
    </div>
  );

  const renderPrescriptionsTab = () => (
    <div className="doctor-prescriptions-tab">
      <div className="tab-header">
        <h4>{t('Đơn thuốc gần đây')}</h4>
      </div>
      <div className="prescriptions-list">
        {recentPrescriptions.map(prescription => (
          <div key={prescription.id} className="prescription-card">
            <div className="prescription-header">
              <div className="prescription-id">
                <FontAwesomeIcon icon={faNotesMedical} className="prescription-icon" />
                {prescription.id}
              </div>
              <span className={`status-badge ${prescription.status.toLowerCase().replace(' ', '-')}`}>
                {prescription.status}
              </span>
            </div>
            <div className="prescription-content">
              <div className="prescription-patient">{prescription.patientName}</div>
              <div className="prescription-date">{prescription.date}</div>
              <div className="prescription-meds">
                {prescription.medications.join(', ')}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Link to="/prescriptions" className="view-all-link" onClick={onClose}>
        {t('Xem tất cả đơn thuốc')}
      </Link>
    </div>
  );

  return (
    <div className="doctor-expanded-dropdown">
      <div className="dropdown-header">
        <div className="doctor-avatar-wrapper">
          {user?.photo ? (
            <img src={user.photo} alt={user.name} className="dropdown-avatar" />
          ) : (
            <span className="dropdown-avatar-fallback">
              <FontAwesomeIcon icon={faStethoscope} />
            </span>
          )}
          <span className="doctor-status-badge online"></span>
        </div>
        <div className="dropdown-user-info">
          <span className="dropdown-username">{user?.name || 'Doctor'}</span>
          <span className="dropdown-speciality">{user?.speciality || t('specialty_loading')}</span>
          <span className="dropdown-id">ID: {user?.cardNumber || 'DOC-***'}</span>
        </div>
      </div>

      <div className="dropdown-tabs">
        <button
          className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <FontAwesomeIcon icon={faUserMd} />
          {t('Hồ sơ')}
        </button>
        <button
          className={`tab-button ${activeTab === 'patients' ? 'active' : ''}`}
          onClick={() => setActiveTab('patients')}
        >
          <FontAwesomeIcon icon={faUser} />
          {t('Bệnh nhân')}
        </button>
        <button
          className={`tab-button ${activeTab === 'prescriptions' ? 'active' : ''}`}
          onClick={() => setActiveTab('prescriptions')}
        >
          <FontAwesomeIcon icon={faPrescription} />
          {t('Đơn thuốc')}
        </button>
      </div>

      <div className="dropdown-content">
        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'patients' && renderPatientsTab()}
        {activeTab === 'prescriptions' && renderPrescriptionsTab()}
      </div>

      <div className="dropdown-footer">
        <Link to="/doctor-settings" className="footer-button settings-button" onClick={onClose}>
          <FontAwesomeIcon icon={faCog} />
          {t('Cài đặt')}
        </Link>
        <button className="footer-button logout-button" onClick={handleLogout}>
          <FontAwesomeIcon icon={faSignOutAlt} />
          {t('Đăng xuất')}
        </button>
      </div>
    </div>
  );
};

export default DoctorProfileDropdown;