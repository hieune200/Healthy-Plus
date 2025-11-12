import hospital1 from '../Assets/news/hospital1.jpg';
import hospital2 from '../Assets/news/hospital2.jpg';
import hospital3 from '../Assets/news/hospital3.jpg';
// placeholder SVGs removed — using hospital photos for examples

const newsItems = [
  {
    slug: 'benh-vien-health-plus',
  title: { vi: 'Bệnh viện Healthy Plus', en: 'Health Plus Hospital' },
  excerpt: { vi: 'Danh sách người thực hành khám, chữa bệnh tại Bệnh viện Healthy Plus. Xem danh sách chi tiết các bác sĩ và chuyên khoa.', en: 'List of practitioners and services at Health Plus Hospital.' },
    date: '1 Oct 2025',
    href: '/documents/healthy-communities.html',
  img: hospital1,
  alt: 'Bệnh viện Healthy Plus - hình chụp',
    content: `
      <p><strong>THƯ MỜI CHÀO GIÁ</strong> Kính gửi: Các đơn vị quan tâm.</p>
      <p>Bệnh viện Health Plus có kế hoạch thực hiện mua sắm vật tư và thiết bị y tế phục vụ cho giai đoạn phát triển 2025-2026. Chúng tôi kính mời các nhà cung cấp nộp hồ sơ chào giá theo yêu cầu kỹ thuật và hồ sơ mẫu đính kèm.</p>
      <p>Yêu cầu hồ sơ: bản sao giấy phép kinh doanh, năng lực cung cấp, danh mục sản phẩm kèm theo thông số kỹ thuật, báo giá chi tiết theo từng mã hàng. Hồ sơ gửi trước ngày 20/10/2025.</p>
      <p>Liên hệ: Phòng Vật tư - Email: vat-tu@healthplus.example - Điện thoại: (0236) 123-456</p>
    `
  },
  {
    slug: 'nipt-screening',
  title: { vi: 'Sàng lọc trước sinh NIPT tại Healthy Plus', en: 'Non-invasive prenatal screening (NIPT) at Health Plus Hospital' },
  excerpt: { vi: 'Sàng lọc NIPT giúp phát hiện sớm dị tật bẩm sinh cho thai phụ — an toàn, không xâm lấn.', en: 'Non-invasive prenatal testing helps detect congenital anomalies early.' },
    date: '9 Sep 2025',
    href: '/documents/healthy-communities.html',
  img: hospital2,
  alt: 'Lấy mẫu NIPT tại bệnh viện',
    content: `
      <p><strong>Chương trình sàng lọc trước sinh NIPT</strong></p>
      <p>Health Plus triển khai chương trình sàng lọc NIPT (Non-Invasive Prenatal Testing) cho thai phụ nhằm phát hiện sớm các bất thường nhiễm sắc thể. Xét nghiệm không xâm lấn, lấy mẫu máu mẹ, độ chính xác cao và an toàn cho mẹ và thai nhi.</p>
      <p>Quy trình: tư vấn trước xét nghiệm → lấy mẫu máu → trả kết quả trong 5-7 ngày làm việc → tư vấn sau kết quả nếu cần.</p>
      <p>Đăng ký tại: phòng khám Sản - số điện thoại: (0236) 987-654</p>
    `
  },
  {
    slug: 'minimal-incision-mitral-valve',
    title: { vi: 'Thay van 2 lá sinh học - vết mổ nhỏ', en: 'Biologic mitral valve replacement in older patients' },
    excerpt: { vi: 'Kỹ thuật thay van 2 lá sinh học qua vết mổ nhỏ giúp giảm thời gian phục hồi cho người cao tuổi.', en: 'Mitral valve replacement performed through a small 6cm incision, shortening recovery time.' },
    date: '27 Aug 2025',
    href: '/documents/healthy-communities.html',
  img: hospital3,
  alt: 'Phẫu thuật tim nội soi',
    content: `
      <p><strong>Kỹ thuật sửa van hai lá qua đường mổ nhỏ</strong></p>
      <p>Đội ngũ tim mổ tim của Health Plus đã thực hiện thành công kỹ thuật sửa van hai lá qua đường mổ nhỏ, giúp giảm đau sau mổ, rút ngắn thời gian nằm viện và phục hồi nhanh hơn so với mổ mở truyền thống.</p>
      <p>Ưu điểm: ít tổn thương mô, ít mất máu, thẩm mỹ tốt, thời gian phục hồi ngắn.</p>
      <p>Liên hệ tư vấn chuyên khoa: Khoa Tim mạch - Health Plus.</p>
    `
  },
  
  {
    slug: 'hop-thao-dieu-tri-2025',
    titleKey: 'news.workshop_2025',
    title: { vi: 'Hội thảo cập nhật phương pháp điều trị 2025', en: 'Treatment update workshop 2025' },
    excerpt: { vi: 'Hội thảo chuyên môn với nhiều báo cáo về kỹ thuật điều trị ngoại khoa và nội khoa tiên tiến.', en: 'A professional workshop featuring reports on advanced surgical and medical treatment techniques.' },
    date: '28 Apr 2025',
    href: '/documents/healthy-communities.html',
  img: hospital1,
  alt: 'Hội thảo chuyên môn',
    content: `
      <p><strong>Hội thảo chuyên môn</strong></p>
      <p>Ngày 28/04/2025, Health Plus tổ chức hội thảo cập nhật các phương pháp điều trị mới trong phẫu thuật và nội khoa với sự tham gia của các chuyên gia quốc tế.</p>
      <p>Nội dung chính: cập nhật kỹ thuật mổ nội soi, quản lý đau sau mổ, và phục hồi chức năng.</p>
    `
  },
  {
    slug: 'benh-vien-trien-khai-stent',
    title: { vi: 'Bệnh viện triển khai kỹ thuật đặt Stent thực quản', en: 'Hospital adopts esophageal stent placement technique' },
    excerpt: { vi: 'Khoa Tiêu hóa đã ứng dụng thành công kỹ thuật đặt stent cho bệnh nhân hẹp thực quản.', en: 'The Gastroenterology department successfully applied stent placement for patients with esophageal strictures.' },
    date: '12 Apr 2025',
    href: '/documents/healthy-communities.html',
  img: hospital2,
  alt: 'Kỹ thuật đặt Stent',
    content: `
      <p><strong>Kỹ thuật đặt Stent</strong></p>
      <p>Bệnh viện đã triển khai kỹ thuật đặt stent cho bệnh nhân hẹp thực quản, giúp cải thiện dinh dưỡng và chất lượng cuộc sống cho bệnh nhân.</p>
    `
  },
  {
    slug: 'thong-tin-benh-sot',
    title: { vi: 'Thông tin về bệnh sốt xuất huyết', en: 'Information about dengue fever' },
    excerpt: { vi: 'Hướng dẫn phòng và xử lý khi nghi ngờ sốt xuất huyết trong cộng đồng.', en: 'Guidance on prevention and management when dengue fever is suspected in the community.' },
    date: '05 Apr 2025',
    href: '/documents/healthy-communities.html',
  img: hospital3,
  alt: 'Sốt xuất huyết',
    content: `
      <p><strong>Sốt xuất huyết</strong></p>
      <p>Hướng dẫn cộng đồng nhận biết triệu chứng, phòng tránh muỗi và thời điểm cần đến cơ sở y tế để xử trí kịp thời.</p>
    `
  },
  {
    slug: 'benh-vien-moan-ky-thuat-noi-soi',
    title: { vi: 'Triển khai thành công kỹ thuật nội soi', en: 'Successful deployment of endoscopic techniques' },
    excerpt: { vi: 'Khoa Nội soi đã tiến hành nhiều ca can thiệp thành công với tỷ lệ biến chứng thấp.', en: 'The Endoscopy department has performed many successful interventions with a low complication rate.' },
    date: '20 Mar 2025',
    href: '/documents/healthy-communities.html',
  img: hospital1,
  alt: 'Nội soi can thiệp',
    content: `
      <p><strong>Nội soi can thiệp</strong></p>
      <p>Thực hiện nhiều ca nội soi can thiệp, giúp chẩn đoán và điều trị sớm nhiều bệnh lý tiêu hóa mà không cần phẫu thuật mở.</p>
    `
  },
  {
    slug: 'chuong-trinh-nguoi-cao-tuoi',
    title: { vi: 'Chương trình chăm sóc người cao tuổi', en: 'Elderly care program' },
    excerpt: { vi: 'Gói chăm sóc toàn diện cho người cao tuổi, bao gồm theo dõi sức khỏe và y tế tại nhà.', en: 'A comprehensive care package for older adults, including home health monitoring and medical services.' },
    date: '02 Mar 2025',
    href: '/documents/healthy-communities.html',
  img: hospital2,
  alt: 'Chăm sóc người cao tuổi',
    content: `
      <p><strong>Chăm sóc toàn diện</strong></p>
      <p>Chương trình chăm sóc người cao tuổi cung cấp đánh giá sức khỏe định kỳ, tư vấn dinh dưỡng và hướng dẫn quản lý bệnh mạn tính tại nhà.</p>
    `
  },
  {
    slug: 'chien-dich-tiem-chung-mua-he',
    title: { vi: 'Chiến dịch tiêm chủng mùa hè', en: 'Summer vaccination campaign' },
    excerpt: { vi: 'Chiến dịch tiêm chủng mở rộng dành cho trẻ em và người lớn trước mùa dịch.', en: 'A broad vaccination campaign for children and adults ahead of the high-risk season.' },
    date: '10 Feb 2025',
    href: '/documents/healthy-communities.html',
  img: hospital3,
  alt: 'Tiêm chủng mùa hè',
    content: `
      <p><strong>Tiêm chủng mùa hè</strong></p>
      <p>Health Plus phối hợp với chính quyền địa phương triển khai chiến dịch tiêm chủng phòng bệnh mùa hè nhằm giảm thiểu nguy cơ bùng phát dịch.</p>
    `
  }
];

export default newsItems;
