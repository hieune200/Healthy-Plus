import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import storage from '../Utils/storage';
import '../Styles/DoctorProfile.css';
import '../Styles/DoctorLayout.css';
import DoctorLayout from '../Components/DoctorLayout';

function DoctorProfile() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [stats, setStats] = useState({
    totalPatients: 0,
    consultationsThisMonth: 0,
    averageRating: 0,
    successRate: 0
  });
  const [recentPatients, setRecentPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    // Load doctor data from storage
    const user = storage.getJSON('hp_user');
    if (user?.role === 'doctor') {
      setDoctor(user);
      // In a real app, you would fetch these from your backend
      loadDoctorStats(user.id);
      loadRecentPatients(user.id);
      loadAppointments(user.id);
    }
  }, []);

  const loadDoctorStats = (doctorId) => {
    // Simulated data - replace with actual API calls
    setStats({
      totalPatients: 1248,
      consultationsThisMonth: 45,
      averageRating: 4.8,
      successRate: 98
    });
  };

  const loadRecentPatients = (doctorId) => {
    // Simulated data - replace with actual API calls
    setRecentPatients([
      {
        id: 'P001',
        name: 'Nguyễn Văn A',
        date: '2025-11-09',
        condition: 'Viêm phổi',
        status: 'Đang điều trị'
      },
      {
        id: 'P002',
        name: 'Trần Thị B',
        date: '2025-11-08',
        condition: 'Theo dõi sau phẫu thuật',
        status: 'Đã khỏi'
      }
      // Add more patient records here
    ]);
  };

  const loadAppointments = (doctorId) => {
    // Simulated data - replace with actual API calls
    setAppointments([
      {
        id: 'A001',
        patientName: 'Lê Văn C',
        date: '2025-11-11 09:00',
        type: 'Khám định kỳ',
        status: 'Đã xác nhận'
      },
      {
        id: 'A002',
        patientName: 'Phạm Thị D',
        date: '2025-11-11 10:30',
        type: 'Tư vấn',
        status: 'Chờ xác nhận'
      }
      // Add more appointments here
    ]);
  };

  if (!doctor) {
    return <div className="doctor-profile-loading">Loading...</div>;
  }

  return (
    <DoctorLayout>
      <div className="doctor-profile-container">
        {/* Header Section */}
      <div className="doctor-profile-header">
        <div className="doctor-profile-avatar">
          {doctor.photo ? (
            <img src={doctor.photo} alt={doctor.name} />
          ) : (
            <span className="doctor-avatar-fallback">
              {doctor.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div className="doctor-profile-info">
          <h1>{doctor.name}</h1>
          <p className="doctor-speciality">{doctor.speciality}</p>
          <p className="doctor-id">ID: {doctor.cardNumber}</p>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="doctor-stats-grid">
        <div className="stat-card">
          <h3>{t('Total Patients')}</h3>
          <p className="stat-number">{stats.totalPatients}</p>
        </div>
        <div className="stat-card">
          <h3>{t('Monthly Consultations')}</h3>
          <p className="stat-number">{stats.consultationsThisMonth}</p>
        </div>
        <div className="stat-card">
          <h3>{t('Average Rating')}</h3>
          <p className="stat-number">{stats.averageRating}/5.0</p>
        </div>
        <div className="stat-card">
          <h3>{t('Success Rate')}</h3>
          <p className="stat-number">{stats.successRate}%</p>
        </div>
      </div>

      {/* Recent Patients Section */}
      <section className="doctor-section">
        <h2>{t('Recent Patients')}</h2>
        <div className="recent-patients-table">
          <table>
            <thead>
              <tr>
                <th>{t('Patient ID')}</th>
                <th>{t('Name')}</th>
                <th>{t('Date')}</th>
                <th>{t('Condition')}</th>
                <th>{t('Status')}</th>
              </tr>
            </thead>
            <tbody>
              {recentPatients.map(patient => (
                <tr key={patient.id} 
                    onClick={() => navigate(`/patient-examination/${patient.id}`)}
                    className="patient-row"
                    style={{ cursor: 'pointer' }}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.date}</td>
                  <td>{patient.condition}</td>
                  <td>
                    <span className={`status-badge ${patient.status.toLowerCase()}`}>
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Upcoming Appointments Section */}
      <section className="doctor-section">
        <h2>{t('Upcoming Appointments')}</h2>
        <div className="appointments-grid">
          {appointments.map(appointment => (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-time">{appointment.date}</div>
              <div className="appointment-patient">{appointment.patientName}</div>
              <div className="appointment-type">{appointment.type}</div>
              <div className={`appointment-status ${appointment.status.toLowerCase()}`}>
                {appointment.status}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Information */}
      <section className="doctor-section">
        <h2>{t('Professional Information')}</h2>
        <div className="professional-info-grid">
          <div className="info-card">
            <h3>{t('Education')}</h3>
            <ul>
              {doctor.education?.map((edu, index) => (
                <li key={index}>{edu}</li>
              ))}
            </ul>
          </div>
          <div className="info-card">
            <h3>{t('Specializations')}</h3>
            <ul>
              {doctor.specializations?.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
          <div className="info-card">
            <h3>{t('Languages')}</h3>
            <ul>
              {doctor.languages?.map((lang, index) => (
                <li key={index}>{lang}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
    </DoctorLayout>
  );
}

export default DoctorProfile;