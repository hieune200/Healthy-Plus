import p1 from '../Assets/profile-1.png';
import p2 from '../Assets/profile-2.png';
import p3 from '../Assets/profile-3.png';
import p4 from '../Assets/profile-4.png';

const doctors = [
  {
    slug: 'kathryn-murphy',
    name: { vi: 'Dr. Kathryn Murphy', en: 'Dr. Kathryn Murphy' },
    title: { vi: 'Bác sĩ phẫu thuật tổng quát', en: 'General Surgeon' },
    img: p1,
    stars: '4.9',
    reviewsCount: 1800,
    bio: { vi: 'Chuyên gia phẫu thuật tổng quát với 15 năm kinh nghiệm, chuyên điều trị các ca phức tạp và tối ưu hóa phục hồi cho bệnh nhân.', en: 'General surgeon with 15 years of experience, specializing in complex cases and optimized patient recovery.' },
    phone: '+8402363650676',
    email: 'k.murphy@healthplus.example',
    languages: 'Tiếng Việt, English',
    experience: '15 năm',
    education: [
      'Tốt nghiệp Bác sĩ đa khoa - Đại học Y Dược Huế, 2006',
      'Chứng chỉ Phẫu thuật Tổng quát - Đại học Y Hà Nội, 2010',
      'Đào tạo chuyên sâu về kỹ thuật ít xâm lấn - 2014'
    ],
    specialties: ['Phẫu thuật tổng quát', 'Phẫu thuật ít xâm lấn'],
    specialtiesEn: ['General Surgery', 'Minimally Invasive Surgery'],
    reviews: [
      { author: 'Nguyễn A', rating: 5, text: 'Bác sĩ tận tâm, ca mổ thành công.', date: '2024-02-14' },
      { author: 'Lê B', rating: 5, text: 'Giải thích rõ ràng, phục hồi nhanh.', date: '2024-05-03' }
    ]
    ,
    articles: [
      { title: 'Kỹ thuật phẫu thuật ít xâm lấn cho ruột thừa', date: '2023-08-15', excerpt: 'Tổng quan các phương pháp ít xâm lấn giúp giảm thời gian phục hồi...', link: '#' },
      { title: 'Quy trình chăm sóc hậu phẫu tối ưu', date: '2022-11-05', excerpt: 'Bài viết trình bày kinh nghiệm chăm sóc sau phẫu thuật để giảm biến chứng...', link: '#' }
    ]
  },
  {
    slug: 'jacob-jones',
    name: { vi: 'Dr. Jacob Jones', en: 'Dr. Jacob Jones' },
    title: { vi: 'Bác sĩ huyết học', en: 'Hematologist' },
    img: p2,
    stars: '4.8',
    reviewsCount: 700,
    bio: { vi: 'Bác sĩ huyết học chuyên sâu trong chẩn đoán và điều trị các rối loạn máu, có nhiều công trình nghiên cứu lâm sàng.', en: 'Hematologist specialized in diagnosis and treatment of blood disorders with clinical research experience.' },
    phone: '+8402363650123',
    email: 'j.jones@healthplus.example',
    languages: 'English',
    experience: '10 năm',
    education: [
      'Tốt nghiệp Đại học Y Dược, 2008',
      'Thạc sĩ Huyết học, 2014'
    ],
    specialties: ['Huyết học', 'Nghiên cứu lâm sàng'],
    specialtiesEn: ['Hematology', 'Clinical Research'],
    reviews: [
      { author: 'Phan C', rating: 5, text: 'Chu đáo và chuyên nghiệp.', date: '2023-11-21' }
    ]
    ,
    articles: [
      { title: 'Phác đồ chẩn đoán rối loạn máu hiếm', date: '2021-06-10', excerpt: 'Hướng dẫn chẩn đoán và bước tiếp cận bệnh nhân có rối loạn máu...', link: '#' }
    ]
  },
  {
    slug: 'jenny-wilson',
    name: { vi: 'Dr. Jenny Wilson', en: 'Dr. Jenny Wilson' },
    title: { vi: 'Bác sĩ nội tiết', en: 'Endocrinologist' },
    img: p3,
    stars: '4.7',
    reviewsCount: 450,
    bio: { vi: 'Tập trung vào quản lý bệnh đái tháo đường và rối loạn nội tiết, điều chỉnh liệu trình cá nhân cho từng bệnh nhân.', en: 'Focuses on diabetes management and endocrine disorders, tailoring treatment plans to individual patients.' },
    phone: '+8402363650456',
    email: 'j.wilson@healthplus.example',
    languages: 'Tiếng Việt, English',
    experience: '8 năm',
    education: [
      'Bác sĩ Đa khoa - Đại học Y Dược Huế, 2012',
      'Chuyên khoa Nội tiết - 2016'
    ],
    specialties: ['Nội tiết', 'Quản lý đái tháo đường'],
    specialtiesEn: ['Endocrinology', 'Diabetes Management'],
    reviews: []
    ,
    articles: []
  },
  {
    slug: 'albert-flores',
    name: { vi: 'Dr. Albert Flores', en: 'Dr. Albert Flores' },
    title: { vi: 'Bác sĩ huyết học', en: 'Hematologist' },
    img: p4,
    stars: '4.8',
    reviewsCount: 500,
    bio: { vi: 'Chuyên điều trị bệnh lý huyết học phức tạp, thực hiện các quy trình can thiệp và chăm sóc hậu phẫu tinh tế.', en: 'Expert in managing complex hematologic conditions, performing interventions and delivering detailed post-procedure care.' },
    phone: '+8402363650789',
    email: 'a.flores@healthplus.example',
    languages: 'English',
    experience: '12 năm',
    reviews: [],
    articles: []
  },
  {
    slug: 'olivia-rhye',
    name: { vi: 'Dr. Olivia Rhye', en: 'Dr. Olivia Rhye' },
    title: { vi: 'Bác sĩ nhi khoa', en: 'Pediatrician' },
    img: p1,
    stars: '4.9',
    reviewsCount: 920,
    bio: { vi: 'Người có nhiều kinh nghiệm chăm sóc trẻ em, chuyên về tăng trưởng và phát triển nhi khoa.', en: 'Experienced pediatrician specializing in growth and developmental care for children.' },
    phone: '+8402363650999',
    email: 'o.rhye@healthplus.example',
    languages: 'Tiếng Việt, English',
    experience: '9 năm',
    reviews: []
  },
  {
    slug: 'michael-scott',
    name: { vi: 'Dr. Michael Scott', en: 'Dr. Michael Scott' },
    title: { vi: 'Bác sĩ thần kinh', en: 'Neurologist' },
    img: p2,
    stars: '4.6',
    reviewsCount: 640,
    bio: { vi: 'Chuyên gia thần kinh với kỹ thuật chẩn đoán hiện đại, điều trị các rối loạn thần kinh mạn tính.', en: 'Neurology specialist using modern diagnostic techniques to treat chronic neurological disorders.' },
    phone: '+8402363650111',
    email: 'm.scott@healthplus.example',
    languages: 'English',
    experience: '11 năm',
    reviews: []
  }
];

export default doctors;
