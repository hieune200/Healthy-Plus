import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../Styles/AppointmentModal.css';
import storage from '../Utils/storage';

export default function AppointmentModal({ doctor, onClose }){
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [success, setSuccess] = useState(false);

  const submit = (e)=>{
    e.preventDefault();
    const booking = { doctor: doctor.slug, name, phone, date, note, created: new Date().toISOString() };
    try{
      const prev = storage.getJSON('hp_bookings', []);
      storage.setJSON('hp_bookings', [booking, ...prev]);
    }catch(e){}
    setSuccess(true);
    setTimeout(()=>{
      setSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="ap-modal-backdrop" onMouseDown={onClose}>
      <div className="ap-modal" onMouseDown={e=>e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="ap-close" onClick={onClose} aria-label={t('ap_close')}>×</button>
        <h3>{t('ap_title_with_doctor', { name: doctor.name })}</h3>
        <form onSubmit={submit} className="ap-form">
          <label>{t('ap_label_name')}<input value={name} onChange={e=>setName(e.target.value)} required aria-label={t('ap_label_name')} /></label>
          <label>{t('ap_label_phone')}<input value={phone} onChange={e=>setPhone(e.target.value)} required aria-label={t('ap_label_phone')} /></label>
          <label>{t('ap_label_date')}<input type="date" value={date} onChange={e=>setDate(e.target.value)} required aria-label={t('ap_label_date')} /></label>
          <label>{t('ap_label_note')}<textarea value={note} onChange={e=>setNote(e.target.value)} aria-label={t('ap_label_note')} /></label>
          <div className="ap-actions">
            <button type="button" className="ap-cancel" onClick={onClose}>{t('ap_cancel')}</button>
            <button type="submit" className="ap-submit">{success? t('ap_sent') : t('ap_submit')}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
