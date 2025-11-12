import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import doctors from '../data/doctors';
import { Link } from 'react-router-dom';
import { StarIcon, SearchIcon } from '../Components/ui/Icons';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import "../Styles/DoctorsList.css";

// Helper to pick localized field
function L(field, lang) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.en || field.vi || '';
}

function DoctorsList() {
  const { t, i18n } = useTranslation();
  // prefill search from query param ?specialty=...
  const params = new URLSearchParams(window.location.search);
  const initialSpecialty = params.get('specialty') ? decodeURIComponent(params.get('specialty')) : '';
  const [searchTerm, setSearchTerm] = useState(initialSpecialty || '');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Danh sách đề xuất dựa trên từ khóa tìm kiếm
  const suggestions = searchTerm.length >= 3 
    ? doctors.filter(doctor => {
        const name = L(doctor.name, i18n.language).toLowerCase();
        const searchLower = searchTerm.toLowerCase();
        return name.includes(searchLower);
      }).slice(0, 5) // Chỉ hiển thị tối đa 5 đề xuất
    : [];

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.search-box')) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // Danh sách chuyên khoa
  const specialties = {
    internal: [
      "Khoa Nội Đa Khoa",
      "Khoa Nhi và Nhi sơ sinh",
      "Khoa Nội",
      "Khoa Phổi",
      "Khoa Nội Tiết & Tiểu Đường",
      "Khoa Cơ Xương Khớp",
      "Khoa Thận",
      "Khoa Nội Thần Kinh"
    ],
    surgery: [
      "Khoa Ngoại Tổng Quát",
      "Khoa Phẫu Thuật Mạch Máu & Lồng Ngực",
      "Khoa Chấn Thương Chỉnh Hình",
      "Khoa Tiết Niệu & Nam Khoa",
      "Khoa sản FV Thomson",
      "Viện Thẩm mỹ FV",
      "Trung tâm Điều trị & Chăm sóc"
    ],
    support: [
      "Khoa Chẩn Đoán Hình Ảnh",
      "Khoa Y Học Hạt Nhân",
      "Khoa Xét Nghiệm & Ngân Hàng Máu",
      "Khoa Vật Lý Trị Liệu Và Phục Hồi Chức Năng"
    ]
  };

  // Filter doctors based on search term
  const filteredDoctors = doctors.filter(doctor => {
    const name = L(doctor.name, i18n.language).toLowerCase();
    const specialtiesList = doctor.specialties ? doctor.specialties.join(' ').toLowerCase() : '';
    const title = L(doctor.title, i18n.language).toLowerCase();
    const searchLower = searchTerm.toLowerCase();
    
    return name.includes(searchLower) || 
           specialtiesList.includes(searchLower) ||
           title.includes(searchLower);
  });

  return (
    <>
      <Navbar />
      <div className="doctors-search-page">
        <div className="search-header">
          <div className="search-section">
            <h2>{t('find_doctor_title', 'Tìm kiếm theo Tên Bác Sĩ')}</h2>
            <div className="search-box">
              <SearchIcon size={20} className="search-icon" />
              <input
                type="text"
                placeholder={t('search_doctor_placeholder', 'Vui lòng sử dụng ít nhất 3 ký tự...')}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                className="search-input"
              />
              {showSuggestions && searchTerm.length >= 3 && suggestions.length > 0 && (
                <div className="search-suggestions">
                  {suggestions.map((doctor) => (
                    <Link
                      key={doctor.slug}
                      to={`/doctor/${doctor.slug}`}
                      className="suggestion-item"
                      onClick={() => setShowSuggestions(false)}
                    >
                      <img 
                        src={doctor.img} 
                        alt={L(doctor.name, i18n.language)} 
                        className="suggestion-image"
                      />
                      <div className="suggestion-info">
                        <div className="suggestion-name">{L(doctor.name, i18n.language)}</div>
                        <div className="suggestion-title">{L(doctor.title, i18n.language)}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="specialties-section">
            <h3>{t('or_search_by_specialty', 'Hoặc tìm kiếm theo Chuyên khoa')}</h3>
            
            <div className="specialties-grid">
              <div className="specialty-column">
                <h4>{t('internal_medicine', 'Các Chuyên Khoa Nội')}</h4>
                <ul className="specialty-list">
                  {specialties.internal.map((specialty, index) => (
                    <li key={index}>
                      <button onClick={() => setSearchTerm(specialty)} className="specialty-btn">
                        {specialty}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="specialty-column">
                <h4>{t('surgery', 'Các chuyên Khoa Ngoại')}</h4>
                <ul className="specialty-list">
                  {specialties.surgery.map((specialty, index) => (
                    <li key={index}>
                      <button onClick={() => setSearchTerm(specialty)} className="specialty-btn">
                        {specialty}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="specialty-column">
                <h4>{t('support_services', 'Các Dịch Vụ Hỗ Trợ')}</h4>
                <ul className="specialty-list">
                  {specialties.support.map((specialty, index) => (
                    <li key={index}>
                      <button onClick={() => setSearchTerm(specialty)} className="specialty-btn">
                        {specialty}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {searchTerm.length >= 3 && (
          <div className="search-results">
            <h3 className="results-title">
              {filteredDoctors.length 
                ? t('search_results_count', 'Kết quả tìm kiếm ({{count}})', { count: filteredDoctors.length })
                : t('no_results_found', 'Không tìm thấy kết quả phù hợp')}
            </h3>
            <div className="doctors-grid">
              {filteredDoctors.map((doctor) => (
                <div key={doctor.slug} className="doctor-card">
                  <img src={doctor.img} alt={L(doctor.name, i18n.language)} className="doctor-image" />
                  <div className="doctor-info">
                    <h4 className="doctor-name">{L(doctor.name, i18n.language)}</h4>
                    <p className="doctor-title">{L(doctor.title, i18n.language)}</p>
                    <div className="doctor-rating">
                      <strong>{doctor.stars}</strong>
                      <span className="star-icons">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <StarIcon key={i} size={14} filled={i < Math.round(Number(doctor.stars))} />
                        ))}
                      </span>
                      <span className="review-count">({doctor.reviewsCount || 0})</span>
                    </div>
                    <p className="doctor-bio">{L(doctor.bio, i18n.language)}</p>
                    {doctor.specialties && (
                      <div className="doctor-specialties">
                        <strong>{t('specialties', 'Chuyên khoa')}:</strong>
                        <span>{doctor.specialties.join(', ')}</span>
                      </div>
                    )}
                    <Link to={`/doctor/${doctor.slug}`} className="doctor-detail-link">
                      {t('view_profile', 'Xem hồ sơ chi tiết')}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default DoctorsList;