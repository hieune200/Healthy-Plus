import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../Styles/PatientExamination.css';

function PatientExamination() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const [examination, setExamination] = useState({
    diagnosis: '',
    symptoms: '',
    notes: '',
    prescriptions: [{ medicine: '', dosage: '', duration: '', instructions: '' }]
  });

  const [patientInfo, setPatientInfo] = useState(null);

  useEffect(() => {
    // Load patient information
    // In a real app, this would be an API call
    loadPatientInfo(patientId);
  }, [patientId]);

  const loadPatientInfo = (id) => {
    // Simulated data - replace with actual API call
    setPatientInfo({
      id: id,
      name: 'Nguyễn Văn A',
      age: 45,
      gender: 'Nam',
      medicalHistory: [
        {
          date: '2025-10-15',
          condition: 'Viêm phổi',
          treatment: 'Kháng sinh + Nghỉ ngơi'
        }
      ]
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setExamination(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePrescriptionChange = (index, field, value) => {
    setExamination(prev => {
      const newPrescriptions = [...prev.prescriptions];
      newPrescriptions[index] = {
        ...newPrescriptions[index],
        [field]: value
      };
      return {
        ...prev,
        prescriptions: newPrescriptions
      };
    });
  };

  const addPrescription = () => {
    setExamination(prev => ({
      ...prev,
      prescriptions: [...prev.prescriptions, { medicine: '', dosage: '', duration: '', instructions: '' }]
    }));
  };

  const removePrescription = (index) => {
    setExamination(prev => ({
      ...prev,
      prescriptions: prev.prescriptions.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // In a real app, this would be an API call to save the examination data
      console.log('Saving examination:', {
        patientId,
        ...examination,
        date: new Date().toISOString()
      });
      
      // Redirect back to the patient list or doctor profile
      navigate('/doctor-profile');
    } catch (error) {
      console.error('Error saving examination:', error);
      // Show error message to user
    }
  };

  if (!patientInfo) {
    return <div className="loading">Loading patient information...</div>;
  }

  return (
    <div className="examination-container">
      <div className="patient-info-header">
        <h1>{t('Patient Examination')}</h1>
        <div className="patient-details">
          <p><strong>{t('Patient')}:</strong> {patientInfo.name}</p>
          <p><strong>{t('ID')}:</strong> {patientInfo.id}</p>
          <p><strong>{t('Age')}:</strong> {patientInfo.age}</p>
          <p><strong>{t('Gender')}:</strong> {patientInfo.gender}</p>
        </div>
      </div>

      <div className="medical-history">
        <h2>{t('Medical History')}</h2>
        <table>
          <thead>
            <tr>
              <th>{t('Date')}</th>
              <th>{t('Condition')}</th>
              <th>{t('Treatment')}</th>
            </tr>
          </thead>
          <tbody>
            {patientInfo.medicalHistory.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>{record.condition}</td>
                <td>{record.treatment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleSubmit} className="examination-form">
        <div className="form-group">
          <label htmlFor="symptoms">{t('Symptoms')}</label>
          <textarea
            id="symptoms"
            name="symptoms"
            value={examination.symptoms}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="diagnosis">{t('Diagnosis')}</label>
          <textarea
            id="diagnosis"
            name="diagnosis"
            value={examination.diagnosis}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="notes">{t('Notes')}</label>
          <textarea
            id="notes"
            name="notes"
            value={examination.notes}
            onChange={handleInputChange}
          />
        </div>

        <div className="prescriptions-section">
          <h3>{t('Prescriptions')}</h3>
          {examination.prescriptions.map((prescription, index) => (
            <div key={index} className="prescription-item">
              <div className="prescription-inputs">
                <input
                  type="text"
                  placeholder={t('Medicine Name')}
                  value={prescription.medicine}
                  onChange={(e) => handlePrescriptionChange(index, 'medicine', e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder={t('Dosage')}
                  value={prescription.dosage}
                  onChange={(e) => handlePrescriptionChange(index, 'dosage', e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder={t('Duration')}
                  value={prescription.duration}
                  onChange={(e) => handlePrescriptionChange(index, 'duration', e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder={t('Instructions')}
                  value={prescription.instructions}
                  onChange={(e) => handlePrescriptionChange(index, 'instructions', e.target.value)}
                  required
                />
              </div>
              {examination.prescriptions.length > 1 && (
                <button
                  type="button"
                  className="remove-prescription"
                  onClick={() => removePrescription(index)}
                >
                  {t('Remove')}
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-prescription" onClick={addPrescription}>
            {t('Add Prescription')}
          </button>
        </div>

        <div className="form-actions">
          <button type="submit" className="save-examination">
            {t('Save Examination')}
          </button>
          <button type="button" className="cancel" onClick={() => navigate('/doctor-profile')}>
            {t('Cancel')}
          </button>
        </div>
      </form>
    </div>
  );
}

export default PatientExamination;