import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { useTranslation } from 'react-i18next';
import '../Styles/Specialties.css';

function Specialties(){
  const { t } = useTranslation();
  const navigate = useNavigate();

  // form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [specialty, setSpecialty] = useState('');
  // compact form does not collect appointment time here

  useEffect(()=>{
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },[]);

  const heroCards = [
    { title: 'Tim mạch', slug: 'tim-mach', desc: 'Chẩn đoán và điều trị bệnh tim mạch', img: `${process.env.PUBLIC_URL}/images/tim-mach.jpg` },
    { title: 'Nội tổng quát', slug: 'noi-tong-quat', desc: 'Khám tổng quát, theo dõi bệnh nội khoa', img: `${process.env.PUBLIC_URL}/images/noi-tong-quat.jpg` },
    { title: 'Sản', slug: 'san', desc: 'Khám thai, theo dõi thai kỳ và sinh nở', img: `${process.env.PUBLIC_URL}/images/san.jpg` },
    { title: 'Chấn thương ', slug: 'chan-thuong-chinh-hinh', desc: 'Phục hồi chức năng, phẫu thuật chỉnh hình', img: `${process.env.PUBLIC_URL}/images/khoa-chan-thuong-chinh-hinh-scaled.jpg` },
    { title: 'Nhi khoa', slug: 'nhi-khoa', desc: 'Chăm sóc và điều trị trẻ em', img: `${process.env.PUBLIC_URL}/images/chamsocnhakhoa.jpg` },
    { title: 'Tiêu hóa', slug: 'tieu-hoa', desc: 'Nội tiêu hóa, nội soi và điều trị', img: `${process.env.PUBLIC_URL}/images/anh-chinh-chuyen-khoa-tieu-hoa.jpg` }
  ];

  const alphaList = {
    B: ['Bác sĩ gia đình', 'Bệnh truyền nhiễm'],
    C: ['Cấp cứu', 'Chẩn đoán hình ảnh', 'Chấn thương chỉnh hình', 'Chăm sóc giảm nhẹ'],
    D: ['Da liễu'],
    H: ['Hô hấp', 'Hỗ trợ sinh sản (IVF)'],
    N: ['Nha khoa', 'Nhi khoa', 'Ngoại Tim Mạch', 'Nội tổng quát', 'Nội tiết'],
    T: ['Tai Mũi Họng', 'Tâm thần', 'Thẩm mỹ', 'Thận'],
    U: ['Ung bướu', 'Ung thư'],
    G: ['Gan-Tụy-Mật']
  };

  function handleSubmit(e){
    e.preventDefault();
    const qs = `?name=${encodeURIComponent(name)}&phone=${encodeURIComponent(phone)}&email=${encodeURIComponent(email)}&dob=${encodeURIComponent(dob)}&gender=${encodeURIComponent(gender)}&specialty=${encodeURIComponent(specialty)}`;
    navigate(`/appointment${qs}`);
  }

  return (
    <div className="specialties-page">
      <Navbar />

      <section className="specialties-top container">
        <div className="top-left">
          <h2 className="top-heading">Chuyên khoa của chúng tôi</h2>
              <h4>Bệnh viện Health Plus tự hào là địa chỉ chăm sóc sức khỏe toàn diện với nhiều chuyên khoa sâu, được trang bị cơ sở vật chất hiện đại và đội ngũ y bác sĩ giàu kinh nghiệm. Mỗi chuyên khoa đều được xây dựng nhằm đáp ứng nhu cầu khám – chữa bệnh chuyên biệt của người dân.</h4>
        </div>

        <div className="top-grid">
          {heroCards.map((c, i) => (
            <div key={i} className="card-wrap">
              <Link to={`/specialty/${c.slug}`} className="card" style={{ backgroundImage: `url(${c.img})` }}>
                <div className="card-overlay">
                  <span className="card-title">{c.title}</span>
                  <span className="card-desc">{c.desc}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="specialties-alpha">
        <div className="alpha-inner container">
          <h2 className="alpha-title">Danh Mục Chuyên Khoa</h2>
          <div className="alpha-grid">
            {Object.keys(alphaList).map(letter => (
              <div className="alpha-col" key={letter}>
                <div className="alpha-letter">{letter}</div>
                <ul>
                  {alphaList[letter].map((s, idx) => (
                    <li key={idx}><Link to={`/doctors?specialty=${encodeURIComponent(s)}`}>{s}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="booking-section container">
        <div className="booking-inner compact">
          <div className="booking-left">
            <h3>Đặt Lịch Hẹn</h3>
            <p className="muted">Thông tin bệnh nhân</p>

            <form className="form-content compact-form" onSubmit={handleSubmit}>
              <div className="row">
                <label className="full">
                  Họ và tên
                  <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Họ và tên" />
                </label>
              </div>

              <div className="row">
                <label className="half">
                  Email
                  <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
                </label>
                <label className="half">
                  Số điện thoại
                  <input type="text" value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Số điện thoại" />
                </label>
              </div>

              <div className="row small-row">
                <label className="half">
                  Ngày sinh
                  <input type="date" value={dob} onChange={(e)=>setDob(e.target.value)} />
                </label>
                <div className="half gender-row">
                  <span>Giới tính</span>
                  <label className="radio"><input type="radio" name="gender" value="male" checked={gender==='male'} onChange={(e)=>setGender(e.target.value)} /> Nam</label>
                  <label className="radio"><input type="radio" name="gender" value="female" checked={gender==='female'} onChange={(e)=>setGender(e.target.value)} /> Nữ</label>
                </div>
              </div>

              <label>
                <select value={specialty} onChange={(e)=>setSpecialty(e.target.value)}>
                  <option value="">Chọn chuyên khoa</option>
                  {heroCards.map((c,i)=>(<option key={`hc-${i}`} value={c.title}>{c.title}</option>))}
                </select>
              </label>

              <div className="actions">
                <button type="submit" className="register-btn">Đặt lịch hẹn</button>
              </div>
            </form>
          </div>

          <div className="booking-right vertical-image">
            <img src={`${process.env.PUBLIC_URL}/images/datlichhen.jpg`} alt="Đặt lịch hẹn" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Specialties;
