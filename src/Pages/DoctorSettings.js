import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import DoctorLayout from '../Components/DoctorLayout';
import storage from '../Utils/storage';
import '../Styles/DoctorSettings.css';

function DoctorSettings() {
  const { t } = useTranslation();
  const [doctor, setDoctor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    speciality: '',
    education: [''],
    specializations: [''],
    languages: [''],
    bio: '',
    consultationFee: '',
    availableHours: {
      monday: { start: '09:00', end: '17:00', enabled: true },
      tuesday: { start: '09:00', end: '17:00', enabled: true },
      wednesday: { start: '09:00', end: '17:00', enabled: true },
      thursday: { start: '09:00', end: '17:00', enabled: true },
      friday: { start: '09:00', end: '17:00', enabled: true },
      saturday: { start: '09:00', end: '13:00', enabled: true },
      sunday: { start: '00:00', end: '00:00', enabled: false }
    }
  });

  useEffect(() => {
    const user = storage.getJSON('hp_user');
    if (user?.role === 'doctor') {
      setDoctor(user);
      setFormData((prev) => ({
        ...prev,
        name: user.name || '',
        speciality: user.speciality || '',
        education: user.education || [''],
        specializations: user.specializations || [''],
        languages: user.languages || [''],
      }));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayInputChange = (field, index, value) => {
    setFormData(prev => {
      const newArray = [...prev[field]];
      newArray[index] = value;
      return {
        ...prev,
        [field]: newArray
      };
    });
  };

  const addArrayItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleScheduleChange = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      availableHours: {
        ...prev.availableHours,
        [day]: {
          ...prev.availableHours[day],
          [field]: value
        }
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // In a real app, this would be an API call to update the doctor's profile
      const updatedDoctor = {
        ...doctor,
        ...formData
      };
      storage.setJSON('hp_user', updatedDoctor);
      setDoctor(updatedDoctor);
      alert(t('profile_updated_successfully'));
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(t('error_updating_profile'));
    }
  };

  if (!doctor) {
    return <div>Loading...</div>;
  }

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <DoctorLayout>
      <div className="doctor-settings-container">
        <h1>{t('profile_settings')}</h1>

        <form onSubmit={handleSubmit} className="settings-form">
          <div className="form-section">
            <h2>{t('basic_information')}</h2>
            
            <div className="form-group">
              <label htmlFor="name">{t('full_name')}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">{t('email')}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">{t('phone')}</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="speciality">{t('speciality')}</label>
              <input
                type="text"
                id="speciality"
                name="speciality"
                value={formData.speciality}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="bio">{t('bio')}</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows="4"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>{t('education_and_specialization')}</h2>

            <div className="form-group">
              <label>{t('education')}</label>
              {formData.education.map((edu, index) => (
                <div key={index} className="array-input-group">
                  <input
                    type="text"
                    value={edu}
                    onChange={(e) => handleArrayInputChange('education', index, e.target.value)}
                    placeholder={t('education_placeholder')}
                  />
                  {formData.education.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeArrayItem('education', index)}
                    >
                      {t('remove')}
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="add-btn"
                onClick={() => addArrayItem('education')}
              >
                {t('add_education')}
              </button>
            </div>

            <div className="form-group">
              <label>{t('specializations')}</label>
              {formData.specializations.map((spec, index) => (
                <div key={index} className="array-input-group">
                  <input
                    type="text"
                    value={spec}
                    onChange={(e) => handleArrayInputChange('specializations', index, e.target.value)}
                    placeholder={t('specialization_placeholder')}
                  />
                  {formData.specializations.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeArrayItem('specializations', index)}
                    >
                      {t('remove')}
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="add-btn"
                onClick={() => addArrayItem('specializations')}
              >
                {t('add_specialization')}
              </button>
            </div>

            <div className="form-group">
              <label>{t('languages')}</label>
              {formData.languages.map((lang, index) => (
                <div key={index} className="array-input-group">
                  <input
                    type="text"
                    value={lang}
                    onChange={(e) => handleArrayInputChange('languages', index, e.target.value)}
                    placeholder={t('language_placeholder')}
                  />
                  {formData.languages.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeArrayItem('languages', index)}
                    >
                      {t('remove')}
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="add-btn"
                onClick={() => addArrayItem('languages')}
              >
                {t('add_language')}
              </button>
            </div>
          </div>

          <div className="form-section">
            <h2>{t('consultation_settings')}</h2>
            
            <div className="form-group">
              <label htmlFor="consultationFee">{t('consultation_fee')}</label>
              <input
                type="number"
                id="consultationFee"
                name="consultationFee"
                value={formData.consultationFee}
                onChange={handleInputChange}
                min="0"
              />
            </div>

            <div className="form-group">
              <label>{t('available_hours')}</label>
              <div className="schedule-grid">
                {days.map(day => (
                  <div key={day} className="schedule-day">
                    <div className="day-header">
                      <label>
                        <input
                          type="checkbox"
                          checked={formData.availableHours[day].enabled}
                          onChange={(e) => handleScheduleChange(day, 'enabled', e.target.checked)}
                        />
                        {t(day)}
                      </label>
                    </div>
                    <div className="time-inputs">
                      <input
                        type="time"
                        value={formData.availableHours[day].start}
                        onChange={(e) => handleScheduleChange(day, 'start', e.target.value)}
                        disabled={!formData.availableHours[day].enabled}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={formData.availableHours[day].end}
                        onChange={(e) => handleScheduleChange(day, 'end', e.target.value)}
                        disabled={!formData.availableHours[day].enabled}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="save-button">
              {t('save_changes')}
            </button>
          </div>
        </form>
      </div>
    </DoctorLayout>
  );
}

export default DoctorSettings;