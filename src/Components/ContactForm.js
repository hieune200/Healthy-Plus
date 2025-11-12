import React, { useState } from 'react';
import '../Styles/Contact.css';
import { useTranslation } from 'react-i18next';

export default function ContactForm(){
  const { t } = useTranslation();
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [status, setStatus] = useState(null);

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    // simple validation
    if(!form.name || !form.email || !form.message){
      setStatus({ type:'error', text: t('contact_fill_required') });
      return;
    }
    // simulate send
    setTimeout(() => {
      setStatus({ type:'success', text: t('contact_success') });
      setForm({ name:'', email:'', phone:'', message:'' });
    }, 600);
  };

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {status && <div className={`contact-status ${status.type}`}>{status.text}</div>}
      <div className="row">
        <label>{t('contact_name')}</label>
        <input name="name" value={form.name} onChange={onChange} placeholder={t('contact_name_placeholder')} />
      </div>
      <div className="row">
        <label>{t('contact_email')}</label>
        <input name="email" value={form.email} onChange={onChange} placeholder={t('contact_email_placeholder')} />
      </div>
      <div className="row">
        <label>{t('contact_phone')}</label>
        <input name="phone" value={form.phone} onChange={onChange} placeholder={t('contact_phone_placeholder')} />
      </div>
      <div className="row">
        <label>{t('contact_message')}</label>
        <textarea name="message" value={form.message} onChange={onChange} placeholder={t('contact_message_placeholder')} rows={6} />
      </div>
      <div className="row actions">
        <button type="submit" className="btn btn-primary">{t('contact_submit')}</button>
      </div>
    </form>
  )
}
