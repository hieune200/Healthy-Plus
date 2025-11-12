import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import '../Styles/Specialties.css';

const SPECIALTY_DATA = {
  'tim-mach': {
    title: 'Tim mạch',
    image: `${process.env.PUBLIC_URL}/images/tim-mach.jpg`,
    intro: 'Chuyên khoa Tim mạch chuyên chẩn đoán, điều trị và theo dõi các bệnh lý tim mạch cấp và mạn tính.',
    content: [
      'Khám và điều trị suy tim, rối loạn nhịp tim, hẹp van tim, tăng huyết áp khó kiểm soát.',
      'Cận lâm sàng: ECG, siêu âm tim, holter, test gắng sức.',
      'Can thiệp: đặt stent, tái tạo van, phối hợp điều trị nội khoa và ngoại khoa.'
    ]
  },
  'noi-tong-quat': {
    title: 'Nội tổng quát',
    image: `${process.env.PUBLIC_URL}/images/noi-tong-quat.jpg`,
    intro: 'Khám và chăm sóc tổng quát cho người lớn, chẩn đoán nhiều bệnh nội khoa khác nhau.',
    content: [
      'Khám sức khỏe định kỳ, tầm soát bệnh mạn tính.',
      'Điều trị các rối loạn nội khoa: tiêu hóa, hô hấp, thần kinh, nội tiết.',
      'Hướng dẫn chế độ dinh dưỡng và quản lý bệnh lâu dài.'
    ]
  },
  'san': {
    title: 'Sản',
    image: `${process.env.PUBLIC_URL}/images/san.jpg`,
    intro: 'Hỗ trợ theo dõi thai kỳ, sàng lọc trước sinh và chăm sóc sản phụ chu đáo.',
    content: [
      'Khám thai định kỳ, siêu âm thai 2D/3D/4D.',
      'Lên kế hoạch sinh và chăm sóc hậu sản.',
      'Hỗ trợ tư vấn vô sinh và hiếm muộn.'
    ]
  },
  'chan-thuong-chinh-hinh': {
    title: 'Chấn thương chỉnh hình',
    image: `${process.env.PUBLIC_URL}/images/khoa-chan-thuong-chinh-hinh-scaled.jpg`,
    intro: 'Điều trị chấn thương, phẫu thuật và phục hồi chức năng chỉnh hình.',
    content: [
      'Điều trị gãy xương, rạn nứt, trật khớp và chấn thương thể thao.',
      'Phẫu thuật thay khớp, cố định xương, nội soi khớp.',
      'Chương trình phục hồi chức năng sau phẫu thuật.'
    ]
  },
  'nhi-khoa': {
    title: 'Nhi khoa',
    image: `${process.env.PUBLIC_URL}/images/chamsocnhakhoa.jpg`,
    intro: 'Chăm sóc sức khỏe cho trẻ em từ sơ sinh đến thiếu niên.',
    content: [
      'Tiêm chủng, khám sức khỏe định kỳ, phát hiện sớm rối loạn phát triển.',
      'Điều trị các bệnh nhiễm trùng, hô hấp và dị ứng ở trẻ.',
      'Tư vấn dinh dưỡng và phòng bệnh cho trẻ em.'
    ]
  },
  'tieu-hoa': {
    title: 'Tiêu hóa',
    image: `${process.env.PUBLIC_URL}/images/anh-chinh-chuyen-khoa-tieu-hoa.jpg`,
    intro: 'Khám và xử lý các bệnh lý tiêu hóa, gan mật và thực quản.',
    content: [
      'Nội soi tiêu hóa: thực quản, dạ dày, tá tràng, đại tràng.',
      'Chẩn đoán và điều trị viêm loét, viêm gan, xơ gan, viêm tụy.',
      'Tư vấn dinh dưỡng cho các rối loạn tiêu hóa mãn tính.'
    ]
  }
};

function SpecialtyDetail(){
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(()=>{
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },[slug]);

  const data = SPECIALTY_DATA[slug];
  if(!data){
    return (
      <div className="specialty-notfound">
        <Navbar />
        <div className="container" style={{ padding: '60px 0' }}>
          <h2>Chuyên khoa không tồn tại</h2>
          <p>Xin lỗi, chuyên khoa bạn tìm không có trong hệ thống. Vui lòng quay lại trang <Link to="/specialties">Chuyên khoa</Link>.</p>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="specialty-page">
      <Navbar />

      <section className="specialty-hero" style={{ backgroundImage: `url(${data.image})` }}>
        <div className="specialty-hero-inner container">
          <h1>{data.title}</h1>
          <p className="lead">{data.intro}</p>
        </div>
      </section>

      <section className="specialty-content container">
        <div className="content-grid">
          <article className="main-col">
            <h2>Giới thiệu về {data.title}</h2>
            <p>{data.intro}</p>
            <ul className="specialty-bullets">
              {data.content.map((c, idx)=>(<li key={idx}>{c}</li>))}
            </ul>

            <h3>Hình ảnh liên quan</h3>
            <div className="image-gallery">
              <img src={data.image} alt={data.title} />
              <img src={`${process.env.PUBLIC_URL}/images/bacsi.jpg`} alt="Bác sĩ" />
            </div>

            <div className="cta-row">
              <Link to={`/doctors?specialty=${encodeURIComponent(data.title)}`} className="btn btn-outline">Xem bác sĩ chuyên khoa</Link>
              <button className="btn btn-primary" onClick={()=>navigate(`/appointment?specialty=${encodeURIComponent(data.title)}`)}>Đặt lịch ngay</button>
            </div>
          </article>

          <aside className="side-col">
            <div className="card">
              <h4>Thông tin nhanh</h4>
              <p><strong>Thời gian khám:</strong> Hàng ngày 8:00 - 17:00</p>
              <p><strong>Số điện thoại:</strong> 0236-xxx-xxxx</p>
              <p><strong>Địa điểm:</strong> Health Plus - Đà Nẵng</p>
            </div>

            <div className="card">
              <h4>Dịch vụ liên quan</h4>
              <ul>
                <li><Link to="/services">Khám chuyên sâu</Link></li>
                <li><Link to="/services">Nội soi và xét nghiệm</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default SpecialtyDetail;
