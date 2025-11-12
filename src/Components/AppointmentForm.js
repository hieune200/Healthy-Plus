import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../Styles/AppointmentForm.css";
import { ToastContainer, toast } from "react-toastify";
import { useTranslation } from 'react-i18next';

function AppointmentForm() {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Prefill from query params if present
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qName = params.get('name');
      const qPhone = params.get('phone');
      const qEmail = params.get('email');
      const qAddress = params.get('address');
      const qDob = params.get('dob');
      const qGender = params.get('gender');
      const qHospital = params.get('hospital');
      const qSpecialty = params.get('specialty');
      const qExtra = params.get('extra');
      const qTime = params.get('time');

      if (qName) setPatientName(qName);
      if (qEmail) setPatientEmail(qEmail);
      if (qPhone) setPatientNumber(qPhone);
      if (qAddress) setPatientAddress(qAddress);
      if (qDob) setPatientDob(qDob);
      if (qGender) setPatientGender(qGender);
      if (qHospital) setHospital(qHospital);
      if (qSpecialty) setSpecialty(qSpecialty);
      if (qExtra) setExtraInfo(qExtra);
      if (qTime) setAppointmentTime(qTime);
    } catch (e) {
      // ignore malformed params
    }
  }, []);

  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientNumber, setPatientNumber] = useState("");
  const [patientAddress, setPatientAddress] = useState("");
  const [patientDob, setPatientDob] = useState("");
  const [patientGender, setPatientGender] = useState("");
  const [hospital, setHospital] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [extraInfo, setExtraInfo] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form inputs
    const errors = {};
    if (!patientName.trim()) {
      errors.patientName = t('af_error_name_required');
    } else if (patientName.trim().length < 8) {
      errors.patientName = t('af_error_name_minlength');
    }

    if (!patientEmail.trim()) {
      errors.patientEmail = 'Vui lòng nhập email hợp lệ.';
    }

    if (!patientNumber.trim()) {
      errors.patientNumber = t('af_error_phone_required');
    } else if (patientNumber.trim().length !== 10) {
      errors.patientNumber = t('af_error_phone_length');
    }
    if (!patientGender) {
      errors.patientGender = t('af_error_gender_required');
    }
    if (!appointmentTime) {
      errors.appointmentTime = t('af_error_time_required');
    } else {
      const selectedTime = new Date(appointmentTime).getTime();
      const currentTime = new Date().getTime();
      if (selectedTime <= currentTime) {
        errors.appointmentTime = t('af_error_time_future');
      }
    }
    if (!hospital) {
      errors.hospital = 'Vui lòng chọn bệnh viện.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Reset form fields and errors after successful submission
  setPatientName("");
  setPatientEmail("");
  setPatientNumber("");
  setPatientAddress("");
  setPatientDob("");
  setPatientGender("");
  setHospital("");
  setSpecialty("");
  setExtraInfo("");
  setAppointmentTime("");
    setFormErrors({});

    toast.success(t('af_toast_success'), {
      position: toast.POSITION.TOP_CENTER,
      onOpen: () => setIsSubmitted(true),
      onClose: () => setIsSubmitted(false),
    });
  };

  return (
    <div className="appointment-form-section">
      <h1 className="legal-siteTitle">
        <Link to="/">
          Health <span className="legal-siteSign">+</span>
        </Link>
      </h1>

      <div className="form-container">
        <div className="appointment-grid">
          <div className="appointment-left">
            <img src={require('../Assets/doctor-book-appointment.png')} alt="Doctor" />
          </div>
          <div className="appointment-right">
            <h2 className="appointment-title">Đặt Lịch Hẹn</h2>
            <p className="appointment-sub">Thông tin bệnh nhân</p>

            <form className="form-content" onSubmit={handleSubmit}>
              <div className="row">
                <label className="full">
                  Họ và tên
                  <input type="text" value={patientName} onChange={(e)=>setPatientName(e.target.value)} placeholder="Họ và tên" />
                  {formErrors.patientName && <p className="error-message">{formErrors.patientName}</p>}
                </label>
              </div>

              <div className="row">
                <label className="half">
                  Email
                  <input type="email" value={patientEmail} onChange={(e)=>setPatientEmail(e.target.value)} placeholder="Email" />
                </label>
                <label className="half">
                  Số điện thoại
                  <input type="text" value={patientNumber} onChange={(e)=>setPatientNumber(e.target.value)} placeholder="Số điện thoại" />
                  {formErrors.patientNumber && <p className="error-message">{formErrors.patientNumber}</p>}
                </label>
              </div>

              <label>
                Địa chỉ
                <input type="text" value={patientAddress} onChange={(e)=>setPatientAddress(e.target.value)} placeholder="Địa chỉ" />
              </label>

              <div className="row small-row">
                <label className="half">
                  Ngày sinh
                  <input type="date" value={patientDob} onChange={(e)=>setPatientDob(e.target.value)} />
                </label>
                <div className="half gender-row">
                  <span>Giới tính</span>
                  <label className="radio"><input type="radio" name="gender" value="male" checked={patientGender==='male'} onChange={(e)=>setPatientGender(e.target.value)} /> Nam</label>
                  <label className="radio"><input type="radio" name="gender" value="female" checked={patientGender==='female'} onChange={(e)=>setPatientGender(e.target.value)} /> Nữ</label>
                </div>
              </div>

              <p className="appointment-sub">Chọn chuyên khoa</p>
              <label>
                <select value={hospital} onChange={(e)=>setHospital(e.target.value)}>
                  <option value="">Bệnh viện Health Plus Đà Nẵng</option>
                  <option value="hp1">Health Plus - Cơ sở 1</option>
                </select>
              </label>
              <label>
                <select value={specialty} onChange={(e)=>setSpecialty(e.target.value)}>
                  <option value="">Chuyên Khoa</option>
                  <option value="cardio">Tim mạch</option>
                  <option value="surgery">Ngoại</option>
                </select>
              </label>
              <label>
                <input type="text" value={extraInfo} onChange={(e)=>setExtraInfo(e.target.value)} placeholder="Thêm thông tin khác" />
              </label>

              <div className="actions">
                <button type="submit" className="register-btn">Đăng ký</button>
              </div>

              <p className="success-message" style={{display: isSubmitted ? "block" : "none"}}>{t('af_success_details')}</p>
            </form>
          </div>
        </div>
      </div>

      <div className="legal-footer">
        <p>© 2013-2023 Health+. All rights reserved.</p>
      </div>

      <ToastContainer autoClose={5000} limit={1} closeButton={false} />
    </div>
  );
}

export default AppointmentForm;
