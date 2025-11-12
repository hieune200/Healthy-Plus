import g1 from '../Assets/doctor-group.png';
import g2 from '../Assets/doctor-book-appointment.png';
import gp from '../Assets/doctor-picture.png';
import p1 from '../Assets/profile-1.png';
import p2 from '../Assets/profile-2.png';
import p3 from '../Assets/profile-3.png';
import icEmergency from '../Assets/icons/emergency.svg';
import icCheckup from '../Assets/icons/checkup.svg';
import icDental from '../Assets/icons/dental.svg';
import icInpatient from '../Assets/icons/inpatient.svg';
import icOutpatient from '../Assets/icons/outpatient.svg';
import icSupport from '../Assets/icons/support.svg';

const services = {
  'cap-cuu': {
    slug: 'cap-cuu',
    icon: icEmergency,
    title: { vi: 'Cấp cứu', en: 'Emergency Services' },
    description: { vi: `Dịch vụ Cấp cứu của chúng tôi được thiết kế để là sự hỗ trợ đáng tin cậy trong những tình huống nguy cấp. Đội ngũ y tế luôn sẵn sàng 24/7 để can thiệp kịp thời.`, en: `Our Emergency Services are designed to provide reliable support in urgent situations. Our medical team is available 24/7 for rapid interventions.` },
    price: { vi: 'Liên hệ', en: 'Contact us' },
    duration: { vi: 'Không áp dụng (khẩn cấp)', en: 'N/A (emergency)' },
  gallery: [gp, g1, p1],
    faq: [
      { q: { vi: 'Tôi nên làm gì khi gặp trường hợp khẩn cấp?', en: 'What should I do in an emergency?' }, a: { vi: 'Gọi ngay số tổng đài hoặc tới phòng cấp cứu gần nhất. Trong trường hợp đe dọa tính mạng, gọi cấp cứu 115.', en: 'Call the emergency number or go to the nearest emergency department. For life-threatening situations, dial the national emergency number.' } },
      { q: { vi: 'Cơ sở cấp cứu có hoạt động 24/7 không?', en: 'Is the emergency department open 24/7?' }, a: { vi: 'Có, hệ thống cấp cứu của chúng tôi hoạt động 24 giờ mỗi ngày, 7 ngày mỗi tuần.', en: 'Yes — our emergency services operate 24 hours a day, 7 days a week.' } }
    ],
    whatToExpect: [
  { title: { vi: 'Tiếp nhận và phân loại (Triage)', en: 'Reception & Triage' }, eta: '5-10 phút', by: { vi: 'Nhân viên tiếp nhận/Điều dưỡng', en: 'Reception staff / Nurse' }, details: { vi: 'Khi đến khu cấp cứu, nhân viên sẽ nhanh chóng tiếp nhận, hỏi các triệu chứng chính và đánh giá mức độ khẩn cấp để ưu tiên can thiệp.', en: 'On arrival, staff will quickly register, ask about main symptoms and assess urgency to prioritize care.' }, longDetails: { vi: 'Triage là bước đầu tiên: nhân viên đo dấu hiệu sinh tồn (mạch, huyết áp, nhiệt độ, SpO2), ghi nhận triệu chứng chính và xác định mức độ ưu tiên. Nếu bệnh nhân ở trạng thái nguy kịch (mất tri giác, khó thở nặng, sốc), sẽ được chuyển ngay vào khu hồi sức. Đồng thời, nhân viên thu thập thông tin cơ bản về thuốc đang dùng và dị ứng để tránh tương tác thuốc trong xử trí ban đầu.', en: 'Triage is the first step: staff measure vital signs (pulse, blood pressure, temperature, SpO2), record main symptoms and determine priority. Critically ill patients are moved immediately to resuscitation, and medication/allergy history is taken.' }, longDetailsPatient: { vi: 'Nhân viên sẽ nhanh kiểm tra nhịp tim, hơi thở và hỏi triệu chứng chính để quyết định có cần can thiệp ngay không. Hãy cho biết thuốc bạn đang dùng và dị ứng (nếu có) để chúng tôi chăm sóc an toàn.', en: 'Staff will quickly check heart rate and breathing and ask main symptoms to decide if immediate intervention is needed. Tell us about current medications and allergies.' } },
  { title: 'Khám lâm sàng ban đầu', eta: '10-20 phút', by: 'Bác sĩ cấp cứu', details: 'Bác sĩ tiến hành khám nhanh, xác định nguyên nhân nghi ngờ và yêu cầu các thủ thuật cấp cứu phù hợp.', longDetails: 'Bác sĩ sẽ đánh giá theo trình tự: đường thở, hô hấp, tuần hoàn, mức ý thức và xét nghiệm nhanh nếu cần. Từ đó bác sĩ quyết định phác đồ xử trí ban đầu (truyền dịch, thuốc kháng sinh, thuốc chống đau, đặt ống thở) hoặc chuyển lên kíp chuyên sâu. Mọi quyết định đều được ghi lại trong phiếu điều trị để bảo đảm tính liên tục của chăm sóc.', longDetailsPatient: 'Bác sĩ sẽ kiểm tra nhanh các dấu hiệu quan trọng và quyết định những việc cần làm ngay như cho oxy hoặc truyền thuốc. Họ sẽ giải thích với bạn hoặc người nhà về bước tiếp theo.' },
  { title: 'Xử trí ban đầu và ổn định bệnh nhân', eta: '10-30 phút', by: 'Đội ngũ cấp cứu (y tá/bác sĩ)', details: 'Các biện pháp như cầm máu, đặt đường truyền, cấp oxy, hồi sức tim phổi (nếu cần) sẽ được thực hiện ngay để ổn định bệnh nhân.', longDetails: 'Xử trí ban đầu theo thuật toán A-B-C (Airway, Breathing, Circulation): đảm bảo đường thở, hỗ trợ hô hấp, cầm máu và ổn định huyết động. Đội ngũ có thể đặt đường truyền tĩnh mạch, cho thuốc cấp cứu, đặt nội khí quản hoặc thực hiện sốc điện nếu cần. Tất cả kỹ năng này được thực hiện đồng bộ giữa bác sĩ và điều dưỡng nhằm giảm thiểu tổn thương thứ phát.', longDetailsPatient: 'Đội cấp cứu sẽ làm các bước cần thiết để ổn định bạn — ví dụ cầm máu, cho oxy hoặc truyền thuốc. Mỗi bước đều nhằm giúp bạn an toàn trước khi tiếp tục điều trị.' },
  { title: 'Cận lâm sàng hỗ trợ chẩn đoán', eta: '30-60 phút', by: 'Kỹ thuật viên xét nghiệm/Chẩn đoán hình ảnh', details: 'Thực hiện xét nghiệm máu, X-quang hoặc siêu âm để hỗ trợ chẩn đoán. Thời gian phụ thuộc vào loại xét nghiệm.', longDetails: 'Các xét nghiệm ban đầu có thể gồm công thức máu, điện giải đồ, chức năng thận, men tim, khí máu, và chẩn đoán hình ảnh như X-quang ngực hoặc siêu âm FAST. Trong một số trường hợp cần CT scan có cản quang để xác định chấn thương nội tạng. Kết quả cận lâm sàng sẽ quyết định hướng điều trị tiếp theo: can thiệp mạch, phẫu thuật hay điều trị nội khoa.', longDetailsPatient: 'Bạn có thể cần làm xét nghiệm máu hoặc chụp X-quang/siêu âm để tìm nguyên nhân triệu chứng. Kỹ thuật viên sẽ hướng dẫn từng bước và thông báo khi có kết quả.' },
  { title: 'Quyết định điều trị', eta: '5-15 phút', by: 'Bác sĩ chuyên khoa', details: 'Sau khi có thông tin lâm sàng và cận lâm sàng, bác sĩ sẽ quyết định can thiệp tại chỗ, chuyển lên phòng mổ hoặc nhập khoa điều trị.', longDetails: 'Sau khi tổng hợp kết quả khám và xét nghiệm, bác sĩ chuyên khoa sẽ đưa ra quyết định điều trị: can thiệp cấp cứu (phẫu thuật), điều trị nội khoa tích cực, hoặc chuyển bệnh nhân sang khoa hồi sức/đơn vị chăm sóc đặc biệt. Quyết định này liên quan đến việc cân nhắc lợi ích và rủi ro, cùng thông báo cho người nhà nếu tình huống cho phép.', longDetailsPatient: 'Sau khi có kết quả, bác sĩ sẽ nói rõ phương án điều trị: theo dõi, mổ hoặc điều trị nội khoa và sẽ giải thích lý do để người nhà hiểu và đồng ý.' }
    ],
    preparation: [
      { title: { vi: 'Ghi nhớ thông tin y tế quan trọng', en: 'Bring important medical information' }, details: { vi: 'Mang theo danh sách thuốc đang dùng, tiền sử dị ứng (nếu có), và giấy tờ y tế liên quan để nhân viên có thể xử trí nhanh.', en: 'Bring a list of current medications, allergy history (if any), and relevant medical documents to help staff act quickly.' }, required: true },
      { title: { vi: 'Người đi cùng', en: 'Companion' }, details: { vi: 'Nếu có thể, hãy đi cùng người thân để hỗ trợ cung cấp thông tin và đồng ý các thủ thuật khi cần.', en: 'If possible, come with a companion to provide information and consent for procedures if needed.' }, required: false }
    ],
    specialtiesKeywords: ['Cấp cứu','Phẫu thuật','Hồi sức']
  },
  'kham-suc-khoe-dinh-ky': {
    slug: 'kham-suc-khoe-dinh-ky',
    icon: icCheckup,
    title: { vi: 'Khám sức khỏe định kỳ', en: 'Routine Health Check-up' },
    description: { vi: `Gói khám định kỳ bao gồm thăm khám tổng quát, xét nghiệm cơ bản và tư vấn phòng ngừa.`, en: `Our routine check-up package includes a general examination, basic lab tests and preventive counseling.` },
    price: { vi: '500.000 VND', en: '500,000 VND' },
    duration: { vi: '60 phút', en: '60 minutes' },
  gallery: [gp, g2, p2],
    faq: [
      { q: { vi: 'Gói khám có bao gồm xét nghiệm?', en: 'Does the package include lab tests?' }, a: { vi: 'Có, gói cơ bản bao gồm công thức máu, xét nghiệm chức năng gan, thận và lipid.', en: 'Yes — the basic package includes CBC, liver and kidney function tests, and lipid profile.' } },
      { q: { vi: 'Tôi cần chuẩn bị gì trước khi khám?', en: 'What should I prepare before the check-up?' }, a: { vi: 'Mang theo giấy tờ tùy thân và danh sách thuốc đang sử dụng; nhịn ăn nếu được yêu cầu làm xét nghiệm.', en: 'Bring ID and a list of current medications; fast if required for certain tests.' } }
    ],
    whatToExpect: [
  { title: 'Đăng ký và tiếp nhận', eta: '5-10 phút', by: 'Lễ tân', details: 'Quý khách xuất trình giấy tờ tùy thân, xác nhận thông tin và nhận số thứ tự khám.', longDetails: 'Quy trình đăng ký bao gồm kiểm tra thông tin cá nhân, xác nhận gói khám đã đăng ký và hướng dẫn về các bước tiếp theo như lấy máu hoặc siêu âm. Nhân viên sẽ hướng dẫn bệnh nhân về vị trí chờ, thời gian dự kiến và các yêu cầu đặc biệt (ví dụ nhịn ăn). Nếu sử dụng bảo hiểm, phần xác thực thủ tục sẽ được thực hiện tại đây.', longDetailsPatient: 'Bạn chỉ cần nộp giấy tờ và nhận số. Nhân viên sẽ hướng dẫn nơi chờ và báo trước nếu cần làm xét nghiệm hoặc nhịn ăn.' },
  { title: 'Khám lâm sàng với bác sĩ', eta: '15-20 phút', by: 'Bác sĩ khám tổng quát', details: 'Bác sĩ hỏi tiền sử, thực hiện khám thể chất và ghi chú những vấn đề cần theo dõi.', longDetails: 'Bác sĩ sẽ thực hiện khám tổng thể: đo huyết áp, nghe tim, phổi, khám bụng và kiểm tra các dấu hiệu nguy cơ. Tùy vào kết quả khám, bác sĩ có thể yêu cầu mở rộng xét nghiệm hoặc tham vấn các chuyên khoa khác. Cuộc trao đổi này nhằm thiết lập một bức tranh toàn diện về tình trạng sức khỏe hiện tại.', longDetailsPatient: 'Bác sĩ sẽ hỏi lịch sử bệnh và kiểm tra nhanh (huyết áp, tim, phổi). Nếu cần thêm xét nghiệm, họ sẽ giải thích rõ lý do.' },
  { title: 'Thực hiện xét nghiệm sàng lọc', eta: '30-60 phút', by: 'Kỹ thuật viên xét nghiệm', details: 'Các xét nghiệm cơ bản (mật độ máu, chức năng gan, thận, lipid) sẽ được tiến hành theo gói.', longDetails: 'Kỹ thuật viên sẽ lấy mẫu máu và xử lý theo quy trình phòng xét nghiệm, đảm bảo nhãn mã và lưu trữ chính xác. Một số xét nghiệm cần thời gian phân tích lâu hơn và có thể trả kết quả sau vài giờ hoặc ngày. Kết quả xét nghiệm sẽ so sánh với chỉ số tham chiếu và báo cáo cho bác sĩ.', longDetailsPatient: 'Kỹ thuật viên sẽ lấy máu/nước tiểu theo yêu cầu. Bạn sẽ nhận kết quả sau vài giờ hoặc theo thời gian quy định của gói khám.' },
  { title: 'Chẩn đoán và tư vấn', eta: '10-15 phút', by: 'Bác sĩ', details: 'Bác sĩ phân tích kết quả, đưa khuyến nghị về lối sống, tiêm chủng và lịch tái khám nếu cần.', longDetails: 'Sau khi tổng hợp khám lâm sàng và kết quả xét nghiệm, bác sĩ sẽ trình bày kết luận, đánh giá nguy cơ và khuyến nghị hành động cụ thể: thay đổi chế độ ăn, tập luyện, điều trị dược lý hoặc theo dõi định kỳ. Bác sĩ cũng cung cấp tài liệu hướng dẫn và lên kế hoạch tái khám nếu phát hiện yếu tố bất thường.', longDetailsPatient: 'Bác sĩ sẽ giải thích kết quả bằng lời đơn giản và đề xuất các bước tiếp theo như thay đổi ăn uống, tập luyện hoặc thuốc. Nếu cần, họ sẽ hẹn tái khám.' }
    ],
    preparation: [
      { title: { vi: 'Giấy tờ cần mang', en: 'Documents to bring' }, details: { vi: 'CMT/CCCD/Hộ chiếu, thẻ BHYT (nếu có) và danh sách thuốc đang sử dụng.', en: 'ID/passport, insurance card (if any), and a list of current medications.' }, required: true },
      { title: { vi: 'Nhịn ăn', en: 'Fasting' }, details: { vi: 'Nếu gói khám bao gồm xét nghiệm máu (glucose, lipid), vui lòng nhịn ăn 8-12 giờ trước khi lấy mẫu theo hướng dẫn.', en: 'If the package includes blood tests (glucose, lipids), please fast 8–12 hours before sampling.' }, required: true },
      { title: { vi: 'Trang phục', en: 'Clothing' }, details: { vi: 'Mặc trang phục thoải mái, dễ kiểm tra khám (áo cởi/bộc tay ngắn nếu cần).', en: 'Wear comfortable clothing that is easy to examine (short sleeves recommended).' }, required: false }
    ],
    specialtiesKeywords: ['Nội','Chẩn đoán','Nội tiết']
  },
  'cham-soc-nha-khoa': {
    slug: 'cham-soc-nha-khoa',
    icon: icDental,
    title: { vi: 'Chăm sóc nha khoa', en: 'Dental Care' },
    description: { vi: `Dịch vụ chăm sóc nha khoa từ khám định kỳ đến điều trị chuyên sâu và thẩm mỹ.`, en: `Dental care services from routine exams to advanced restorative and cosmetic treatments.` },
    price: { vi: 'Tùy dịch vụ', en: 'Varies by service' },
    duration: { vi: '30 - 120 phút', en: '30 - 120 minutes' },
  gallery: [p3, gp, g1],
    faq: [
      {q:'Làm thế nào để đặt lịch nha khoa?', a:'Bạn có thể đặt lịch trực tuyến qua trang Đặt lịch hoặc gọi trực tiếp phòng khám.'},
      {q:'Có cung cấp dịch vụ điều trị răng dưới gây tê?', a:'Có, chúng tôi cung cấp các thủ thuật với gây tê khu vực theo chỉ định.'}
    ],
    whatToExpect: [
  { title: 'Khám và tư vấn ban đầu', eta: '15-20 phút', by: 'Bác sĩ nha khoa', details: 'Tiến hành kiểm tra tổng quát, đánh giá tình trạng răng miệng và lắng nghe nhu cầu thẩm mỹ hoặc điều trị.', longDetails: 'Bác sĩ nha khoa sẽ xem xét tổng thể khoang miệng: men răng, tình trạng nướu, răng sâu, mảng bám và các phục hình cũ. Khám có thể bao gồm kiểm tra cảm giác răng, thử nghiệm nhiệt/đau nếu nghi ngờ tủy răng và xác định mức độ nghiêm trọng của tổn thương. Từ đó đưa ra chẩn đoán sơ bộ và kế hoạch điều trị chi tiết.', longDetailsPatient: 'Bác sĩ sẽ kiểm tra răng và nướu, nói cho bạn biết tình trạng hiện tại và đưa ra lời khuyên đơn giản về điều trị hoặc vệ sinh răng miệng.' },
  { title: 'Chẩn đoán hình ảnh (nếu cần)', eta: '10-20 phút', by: 'Kỹ thuật viên X-quang', details: 'Chụp X-quang răng hoặc phim panoramic để đánh giá vị trí chân răng, cấu trúc xương.', longDetails: 'Chụp phim giúp bác sĩ nhìn rõ cấu trúc xương hàm, chân răng và các tổn thương không thấy bằng mắt thường. Kỹ thuật viên sẽ hướng dẫn tư thế và đảm bảo sử dụng tấm che bảo vệ phù hợp. Hình ảnh sẽ được lưu trữ trong hồ sơ để phục vụ cho kế hoạch phục hồi hoặc phẫu thuật nếu cần.', longDetailsPatient: 'Chụp X-quang giúp bác sĩ nhìn thấy phần răng không nhìn được. Kỹ thuật viên sẽ hướng dẫn bạn đứng đúng vị trí và việc chụp rất nhanh.' },
  { title: 'Thực hiện thủ thuật', eta: '30-90 phút', by: 'Bác sĩ nha khoa', details: 'Tùy thủ thuật (trám, nhổ, cạo vôi, bọc mão), thời gian và gây tê sẽ được thực hiện theo chỉ định.', longDetails: 'Trước thủ thuật, bác sĩ sẽ thông báo các bước thực hiện, rủi ro và yêu cầu ký phiếu đồng ý nếu can thiệp lớn. Gây tê tại chỗ thường được áp dụng để giảm đau; trong trường hợp phức tạp có thể cần gây tê sâu hoặc chuyển tuyến. Sau thủ thuật, hướng dẫn chăm sóc hậu phẫu, uống thuốc và tái khám sẽ được trình bày chi tiết.', longDetailsPatient: 'Trước khi làm, bác sĩ sẽ giải thích quy trình và gây tê để bạn không cảm thấy đau. Sau đó họ sẽ hướng dẫn cách chăm sóc vết thương và thuốc giảm đau nếu cần.' }
    ],
    preparation: [
      { title: 'Vệ sinh răng miệng', details: 'Đánh răng và cạo lưỡi trước khi đến để thuận tiện cho khám.', required: true },
      { title: 'Mang theo hồ sơ nha khoa', details: 'Nếu có chụp X-quang hoặc hồ sơ điều trị trước đó, mang theo để bác sĩ tham khảo.', required: false }
    ],
    specialtiesKeywords: ['Nha khoa','Răng','Thẩm mỹ']
  },
  'dieu-tri-noi-tru': {
    slug: 'dieu-tri-noi-tru',
    icon: icInpatient,
    title: { vi: 'Điều trị nội trú', en: 'Inpatient Care' },
    description: { vi: `Chăm sóc và điều trị cho các trường hợp cần theo dõi y tế liên tục tại bệnh viện.`, en: `Care and treatment for cases requiring continuous medical monitoring in the hospital.` },
    price: { vi: 'Theo hồ sơ điều trị', en: 'Per treatment plan' },
    duration: { vi: 'Tùy theo chỉ định', en: 'Depends on indication' },
  gallery: [g2, gp],
    faq: [
      {q:'Làm sao để đăng ký nhập viện?', a:'Liên hệ phòng khám hoặc được chỉ định bởi bác sĩ sau khi khám.'}
    ],
    whatToExpect: [
  { title: 'Chuẩn bị hồ sơ và nhập viện', eta: '20-40 phút', by: 'Nhân viên hành chính', details: 'Hoàn tất thủ tục nhập viện, hướng dẫn chính sách chăm sóc và chọn buồng bệnh.', longDetails: 'Hồ sơ nhập viện yêu cầu cung cấp thông tin liên hệ, tiền sử bệnh, và các giấy tờ y tế liên quan. Nhân viên sẽ giải thích quyền lợi, chi phí tạm tính và hướng dẫn nội quy bệnh viện. Trong một số trường hợp, nhân viên sẽ hỗ trợ làm thủ tục bảo hiểm và điều phối buồng phù hợp với yêu cầu y tế.', longDetailsPatient: 'Bạn sẽ hoàn tất giấy tờ, được giải thích quyền lợi và hướng dẫn về buồng bệnh; nhân viên sẽ hỗ trợ nếu dùng bảo hiểm.' },
  { title: 'Khám tiền nhập viện', eta: '15-30 phút', by: 'Bác sĩ phụ trách điều trị', details: 'Bác sĩ xác định kế hoạch điều trị, yêu cầu xét nghiệm hoặc hội chẩn chuyên khoa nếu cần.', longDetails: 'Khám tiền nhập viện nhằm đánh giá khả năng chịu đựng thủ thuật, kiểm tra các bệnh nền và tối ưu hóa trước mổ. Bác sĩ sẽ đánh giá nguy cơ gây mê, đề nghị điều chỉnh thuốc (ví dụ: ngưng thuốc chống đông) và chỉ định xét nghiệm bổ sung nếu cần. Mọi thay đổi về điều trị sẽ được thảo luận với bệnh nhân/ người nhà.', longDetailsPatient: 'Bác sĩ sẽ kiểm tra sức khỏe chung trước khi bạn nhập viện và hướng dẫn điều gì cần chuẩn bị (ví dụ ngưng một số thuốc). Hãy nói rõ thuốc bạn đang dùng.' },
  { title: 'Thực hiện điều trị và theo dõi', eta: 'Tùy theo chỉ định', by: 'Đội ngũ y tế', details: 'Bệnh nhân được chăm sóc, theo dõi, nhận thuốc và can thiệp theo phác đồ.', longDetails: 'Sau can thiệp, bệnh nhân được chuyển về buồng hồi sức hoặc khoa điều trị để theo dõi sát. Đội ngũ y tá thực hiện chăm sóc theo đơn thuốc, theo dõi dấu hiệu sinh tồn và thông báo kịp thời cho bác sĩ nếu có biến chứng. Thời gian nằm viện phụ thuộc vào mức độ can thiệp và tiến triển sau điều trị.', longDetailsPatient: 'Sau điều trị, đội ngũ y tá sẽ chăm sóc và theo dõi bạn. Họ sẽ giải thích các thuốc và cách chăm sóc trước khi xuất viện.' }
    ],
    preparation: [
      { title: 'Hồ sơ nhập viện', details: 'Mang theo giấy tờ tùy thân, các kết quả xét nghiệm liên quan và danh sách thuốc đang dùng.', required: true },
      { title: 'Đồ dùng cá nhân', details: 'Chuẩn bị đồ dùng cá nhân cơ bản (đồ vệ sinh, quần áo thay) nếu cần nằm viện.', required: false }
    ],
    specialtiesKeywords: ['Nội','Phẫu thuật','Hồi sức']
  },
  'dieu-tri-ngoai-tru': {
    slug: 'dieu-tri-ngoai-tru',
    icon: icOutpatient,
    title: { vi: 'Điều trị ngoại trú', en: 'Outpatient Treatment' },
    description: { vi: `Các dịch vụ điều trị không yêu cầu nằm viện, phù hợp cho thủ thuật ngắn và tái khám.`, en: `Services that do not require hospital admission, suitable for short procedures and follow-ups.` },
    price: { vi: 'Tùy dịch vụ', en: 'Varies by service' },
    duration: { vi: '30 - 90 phút', en: '30 - 90 minutes' },
  gallery: [gp, p1],
    faq: [
      {q:'Có cần nhập viện khi làm thủ thuật?', a:'Phần lớn thủ thuật ngoại trú không yêu cầu nhập viện.'}
    ],
    whatToExpect: [
  { title: 'Tiếp nhận và làm thủ tục ngoại trú', eta: '10-20 phút', by: 'Lễ tân/điều dưỡng', details: 'Hoàn tất đăng ký, ký phiếu đồng ý thủ thuật khi cần.', longDetails: 'Nhân viên sẽ xác minh thông tin, thu thập tiền sử ngắn và hướng dẫn bệnh nhân vào khu vực thủ thuật. Nếu thủ thuật yêu cầu nhịn ăn hoặc ngưng thuốc, điều dưỡng sẽ nhắc lại các chỉ dẫn trước khi thực hiện. Bệnh nhân sẽ được theo dõi sau thủ thuật trong khu vực hồi tỉnh.', longDetailsPatient: 'Bạn sẽ đăng ký và ký phiếu đồng ý nếu cần. Điều dưỡng sẽ kiểm tra nhanh trước khi vào làm thủ thuật.' },
  { title: 'Thực hiện thủ thuật', eta: '15-90 phút', by: 'Bác sĩ/Điều dưỡng', details: 'Thực hiện thủ thuật ngắn ngày, theo dõi tại chỗ trong thời gian ngắn.', longDetails: 'Tùy loại thủ thuật, quy trình có thể bao gồm gây tê cục bộ, đơn giản hoặc can thiệp nhỏ. Trong suốt thủ thuật, nhân viên sẽ theo dõi đau và dấu hiệu sinh tồn, xử trí kịp thời nếu có biến chứng. Sau thủ thuật, điều dưỡng sẽ đảm bảo bệnh nhân ổn định trước khi cho về.', longDetailsPatient: 'Bác sĩ sẽ làm thủ thuật nhanh và an toàn; bạn sẽ được gây tê nếu cần và theo dõi khoảng thời gian ngắn trước khi về nhà.' },
  { title: 'Hướng dẫn hậu thủ thuật', eta: '5-15 phút', by: 'Điều dưỡng/Bác sĩ', details: 'Hướng dẫn chăm sóc tại nhà, toa thuốc và lịch tái khám nếu cần.', longDetails: 'Nhân viên sẽ hướng dẫn chi tiết về chăm sóc vết thương, dùng thuốc, xử lý đau và các dấu hiệu cần quay lại viện. Đồng thời cung cấp thông tin liên lạc khẩn cấp và lịch tái khám để đánh giá tiến triển. Việc tuân thủ hướng dẫn hậu thủ thuật giảm nguy cơ biến chứng và rút ngắn thời gian hồi phục.', longDetailsPatient: 'Bạn sẽ được hướng dẫn cách chăm sóc tại nhà và dùng thuốc. Nếu thấy sốt, chảy máu hoặc đau nhiều, hãy quay lại cơ sở y tế.' }
    ],
    preparation: [
      { title: 'Tuân theo hướng dẫn bác sĩ', details: 'Theo dõi các hướng dẫn trước thủ thuật: nhịn ăn, ngưng thuốc chống đông (nếu được yêu cầu), hoặc rửa vết thương theo chỉ định.', required: true },
      { title: 'Sắp xếp người đi cùng', details: 'Với các thủ thuật có gây tê hoặc có thể ảnh hưởng chức năng tạm thời, hãy sắp xếp người đón/giúp đỡ.', required: false }
    ],
    specialtiesKeywords: ['Ngoại','Phẫu thuật','Phục hồi']
  },
  'dich-vu-ho-tro': {
    slug: 'dich-vu-ho-tro',
    icon: icSupport,
    title: { vi: 'Dịch vụ hỗ trợ', en: 'Support Services' },
    description: { vi: `Dịch vụ hỗ trợ bao gồm xét nghiệm, chẩn đoán hình ảnh, vật lý trị liệu và nhiều dịch vụ phụ trợ khác.`, en: `Support services including laboratory testing, diagnostic imaging, physiotherapy and other ancillary services.` },
    price: { vi: 'Tùy dịch vụ', en: 'Varies by service' },
    duration: { vi: 'Tùy dịch vụ', en: 'Varies by service' },
  gallery: [g2, p2],
    faq: [
      {q:'Làm sao để lấy kết quả xét nghiệm?', a:'Kết quả sẽ được thông báo qua email hoặc trả trực tiếp tại phòng xét nghiệm.'}
    ],
    whatToExpect: [
  { title: 'Tiếp nhận dịch vụ hỗ trợ', eta: '5-15 phút', by: 'Lễ tân', details: 'Đăng ký dịch vụ, nhận hướng dẫn và chuẩn bị mẫu (nếu xét nghiệm).', longDetails: 'Nhân viên tiếp nhận sẽ cung cấp hướng dẫn cụ thể cho từng dịch vụ hỗ trợ: xét nghiệm, chẩn đoán hình ảnh hoặc vật lý trị liệu. Họ sẽ thông báo thời gian dự kiến, khu vực thực hiện và các yêu cầu mẫu (nhịn ăn, thu mẫu nước tiểu). Thông tin liên hệ và cách nhận kết quả cũng được cung cấp trong bước này.', longDetailsPatient: 'Bạn sẽ được hướng dẫn chính xác nơi lấy mẫu và những gì cần làm trước khi làm xét nghiệm hoặc chụp ảnh.' },
  { title: 'Thực hiện cận lâm sàng', eta: '15-60 phút', by: 'Kỹ thuật viên', details: 'Tiến hành xét nghiệm huyết học, sinh hóa, chẩn đoán hình ảnh hoặc vật lý trị liệu theo yêu cầu.', longDetails: 'Quy trình cụ thể phụ thuộc vào loại dịch vụ: lấy mẫu máu, chụp X-quang, siêu âm hoặc buổi vật lý trị liệu qua hướng dẫn chuyên môn. Kỹ thuật viên đảm bảo tuân thủ quy trình lấy mẫu để tránh nhiễm bẩn và sai sót nhãn mẫu. Trong vật lý trị liệu, kỹ thuật viên sẽ đánh giá chức năng ban đầu và hướng dẫn kế hoạch tập phù hợp.', longDetailsPatient: 'Kỹ thuật viên sẽ thực hiện xét nghiệm hoặc hỗ trợ vật lý trị liệu. Hãy làm theo hướng dẫn của họ — mọi thao tác đều nhanh và an toàn.' },
  { title: 'Trả kết quả và tư vấn', eta: '5-30 phút', by: 'Bác sĩ/Kỹ thuật viên', details: 'Kết quả được trả và bác sĩ đưa ra khuyến nghị tiếp theo.', longDetails: 'Khi có kết quả, bác sĩ hoặc kỹ thuật viên sẽ giải thích ý nghĩa các chỉ số, đề xuất liệu pháp hoặc yêu cầu khám chuyên khoa nếu cần. Kết quả có thể được trả trực tiếp hoặc qua hệ thống điện tử; với những xét nghiệm quan trọng, bác sĩ sẽ gọi để thảo luận kết quả và hướng xử trí.', longDetailsPatient: 'Khi có kết quả, bác sĩ sẽ giải thích bằng ngôn ngữ dễ hiểu và cho biết cần làm gì tiếp theo (theo dõi, dùng thuốc hoặc tái khám).'}
    ],
    preparation: [
      { title: 'Xem kỹ hướng dẫn theo loại dịch vụ', details: 'Mỗi loại xét nghiệm/chẩn đoán có yêu cầu riêng (nhịn ăn, không uống nước có ga, ngưng thuốc nhất định). Vui lòng kiểm tra hướng dẫn cụ thể khi đặt lịch.', required: true },
      { title: 'Chuẩn bị mẫu', details: 'Nếu cần lấy mẫu (nước tiểu, phân), chuẩn bị bình/khay lấy mẫu sạch theo hướng dẫn.', required: true }
    ],
    specialtiesKeywords: ['Cận lâm sàng','Chẩn đoán','Vật lý trị liệu']
  }
};

export default services;
