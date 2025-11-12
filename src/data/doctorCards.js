const doctorCards = {
  // Dr. Kathryn Murphy
  'DOC1000393': {
    id: 'DOC1000393',
    name: 'Dr. Kathryn Murphy',
    role: 'doctor',
    speciality: 'Bác sĩ phẫu thuật tổng quát',
    photo: require('../Assets/profile-1.png'),
    education: [
      'Tốt nghiệp Bác sĩ đa khoa - Đại học Y Dược Huế, 2006',
      'Chứng chỉ Phẫu thuật Tổng quát - Đại học Y Hà Nội, 2010',
      'Đào tạo chuyên sâu về kỹ thuật ít xâm lấn - 2014'
    ],
    specializations: [
      'Phẫu thuật tổng quát',
      'Phẫu thuật ít xâm lấn',
      'Phẫu thuật tiêu hóa',
      'Phẫu thuật nội soi'
    ],
    languages: ['Tiếng Việt', 'English']
  },

  // Dr. Jacob Jones
  'DOC1000567': {
    id: 'DOC1000567',
    name: 'Dr. Jacob Jones',
    role: 'doctor',
    speciality: 'Bác sĩ huyết học',
    photo: require('../Assets/profile-2.png'),
    education: [
      'Tốt nghiệp Đại học Y Dược, 2008',
      'Thạc sĩ Huyết học, 2014',
      'Chứng chỉ chuyên sâu về điều trị rối loạn đông máu'
    ],
    specializations: [
      'Huyết học lâm sàng',
      'Nghiên cứu lâm sàng',
      'Điều trị rối loạn đông máu',
      'Ghép tủy'
    ],
    languages: ['English', 'Tiếng Việt']
  },

  // Dr. Jenny Wilson
  'DOC1000789': {
    id: 'DOC1000789',
    name: 'Dr. Jenny Wilson',
    role: 'doctor',
    speciality: 'Bác sĩ nội tiết',
    photo: require('../Assets/profile-3.png'),
    education: [
      'Bác sĩ Đa khoa - Đại học Y Dược Huế, 2012',
      'Chuyên khoa Nội tiết - 2016',
      'Nghiên cứu sinh về Đái tháo đường type 2'
    ],
    specializations: [
      'Nội tiết',
      'Quản lý đái tháo đường',
      'Rối loạn tuyến giáp',
      'Nội tiết sinh sản'
    ],
    languages: ['Tiếng Việt', 'English']
  }
};

export default doctorCards;