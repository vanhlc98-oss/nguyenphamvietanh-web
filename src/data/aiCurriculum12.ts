export interface ProvincialPortalItem {
  stt: number;
  province: string;
  domain: string;
  url: string;
  region: 'Bắc' | 'Trung' | 'Nam';
}

export interface LessonComponentItem {
  id: string;
  order: string;
  title: string;
  fileType: 'PPT' | 'Word' | 'Học liệu';
  spec: string;
  description: string;
}

export interface GradeLevelProfile {
  id: 'tieu-hoc' | 'thcs' | 'thpt';
  label: string;
  grades: string;
  lessonsCount: string;
  focusTitle: string;
  summary: string;
  keyTopics: string[];
  sampleHighlights: string[];
}

export const AI_CURRICULUM_META = {
  title: 'Bộ Học Liệu 12 Tiết Cốt Lõi & Tủ Sách Tương Tác Giáo Dục AI (Lớp 1–12)',
  author: 'GS.TS Lê Anh Vinh (Chủ biên cùng đội ngũ chuyên gia)',
  legalBasis: 'Quyết định số 2422/QĐ-BGDĐT & Công văn số 5588/BGDĐT-GDPT của Bộ GD&ĐT',
  ownerName: 'Nguyễn Phạm Việt Anh',
  ownerRole: 'Trưởng phòng Chuyển đổi số · Hương Việt Group',
  ownerEmail: 'anhnpv@huongvietgroup.com',
  ownerPhoneDisplay: '0364.225.665',
  ownerZaloUrl: 'https://zalo.me/0364225665',
  portraitUrl: '/assets/ca-nhan.webp',
  logoHuongViet: '/assets/logo-huongviet.png',
  logoCls: '/assets/logo-cls.png',
  images: {
    overview: '/assets/giao-duc-ai/kho-hoc-lieu-144.jpg',
    lessonFiles: '/assets/giao-duc-ai/chi-tiet-bai-5-tai-lieu.jpg',
    lessonStructure: '/assets/giao-duc-ai/bo-tai-lieu-1-tiet.jpg',
  },
};

export const LESSON_7_COMPONENTS: LessonComponentItem[] = [
  {
    id: 'slide',
    order: '01',
    title: 'Slide bài giảng',
    fileType: 'PPT',
    spec: 'Trực quan (~15 trang/tiết)',
    description: 'Trình bày mạch lạc, giàu hình ảnh minh họa sinh động, mở trình chiếu dạy ngay trên lớp.',
  },
  {
    id: 'tai-lieu-bai-giang',
    order: '02',
    title: 'Tài liệu bài giảng / Kế hoạch bài dạy',
    fileType: 'Word',
    spec: 'Chuẩn 1 tiết · 45 phút',
    description: 'Khung tiến trình sư phạm rõ mục tiêu, phân bổ thời gian và yêu cầu cần đạt từng lớp.',
  },
  {
    id: 'phieu-hoc-tap',
    order: '03',
    title: 'Tài liệu phiếu học tập',
    fileType: 'Word',
    spec: 'Gọn 1 tờ A4, hai mặt',
    description: 'In phát ngay cho học sinh làm cá nhân hoặc thảo luận nhóm, tiết kiệm công dàn trang.',
  },
  {
    id: 'the-tinh-huong',
    order: '04',
    title: 'Thẻ tình huống',
    fileType: 'Word',
    spec: 'Tình huống thực tế (VD: T1–T9)',
    description: 'Đưa ra các tình huống đời sống gần gũi để học sinh tranh luận, nhận diện và xử lý rủi ro AI.',
  },
  {
    id: 'bao-thu',
    order: '05',
    title: 'Bao thư hoạt động trải nghiệm',
    fileType: 'Học liệu',
    spec: 'Trò chơi & Dẫn dắt lớp học',
    description: 'Học liệu đóng gói giúp tiết học sôi nổi, tạo bất ngờ và tăng chủ động thay vì lý thuyết khô khan.',
  },
  {
    id: 'thuyet-minh',
    order: '06',
    title: 'Tài liệu thuyết minh',
    fileType: 'Word',
    spec: 'Kịch bản dẫn dắt 1 tiết · 45 phút',
    description: 'Gợi ý lời dẫn, câu hỏi gợi mở và cách chốt kiến thức từng slide giúp giáo viên tự tin đứng lớp.',
  },
  {
    id: 'phu-luc',
    order: '07',
    title: 'Tài liệu phụ lục bổ trợ',
    fileType: 'Word',
    spec: 'Mở rộng & Đối chiếu YCCĐ',
    description: 'Bổ sung kiến thức nền, ví dụ mở rộng để thầy cô dễ dàng gia giảm theo sĩ số từng lớp.',
  },
];

export const GRADE_LEVEL_PROFILES: GradeLevelProfile[] = [
  {
    id: 'tieu-hoc',
    label: 'Tiểu học',
    grades: 'Lớp 1 – Lớp 5',
    lessonsCount: '60 tiết (5 khối × 12 tiết)',
    focusTitle: 'Làm quen công nghệ gần gũi, hình thành nhận thức an toàn từ sớm',
    summary:
      'Giúp học sinh Tiểu học nhận biết những ứng dụng thông minh quanh em thông qua tranh ảnh, trò chơi tình huống và quy tắc sử dụng thiết bị an toàn, có sự đồng hành của thầy cô và gia đình.',
    keyTopics: [
      'Nhận diện công cụ thông minh trong đời sống hằng ngày',
      'Phân biệt nội dung thật – nội dung máy tạo ra ở mức cơ bản',
      'Quy tắc bảo vệ thông tin cá nhân & ứng xử văn minh khi dùng công nghệ',
      'Hoạt động vẽ tranh, kể chuyện và khám phá sáng tạo cùng học liệu số',
    ],
    sampleHighlights: [
      'Phiếu học tập trực quan nhiều hình vẽ, ít chữ',
      'Trò chơi thẻ tình huống & bao thư phù hợp tâm lý học sinh Tiểu học',
    ],
  },
  {
    id: 'thcs',
    label: 'THCS',
    grades: 'Lớp 6 – Lớp 9',
    lessonsCount: '48 tiết (4 khối × 12 tiết)',
    focusTitle: 'Hiểu bản chất AI, rèn tư duy phản biện & ứng dụng học tập có trách nhiệm',
    summary:
      'Trọng tâm của Tủ sách tương tác dành cho học sinh THCS: không chỉ dùng AI như công cụ hỗ trợ học tập, mà hiểu cách AI hoạt động, biết kiểm chứng thông tin và rèn đạo đức số.',
    keyTopics: [
      'Cách máy học từ dữ liệu & vì sao dữ liệu quyết định chất lượng câu trả lời',
      'Phát triển tư duy phản biện: phát hiện sai lệch, thông tin chưa kiểm chứng',
      'Ứng dụng AI hỗ trợ học tập đúng cách, không sao chép thụ động',
      'Đạo đức, bản quyền và sử dụng công nghệ an toàn, có trách nhiệm',
    ],
    sampleHighlights: [
      'Mỗi tiết 45 phút trọn bộ Slide + Thuyết minh + Phiếu A4 2 mặt',
      'Cân bằng giữa thực hành trải nghiệm và thảo luận tình huống mở',
    ],
  },
  {
    id: 'thpt',
    label: 'THPT',
    grades: 'Lớp 10 – Lớp 12',
    lessonsCount: '36 tiết (3 khối × 12 tiết)',
    focusTitle: 'Phân tích chuyên sâu AI tạo sinh, luật pháp dữ liệu & thiết kế giải pháp',
    summary:
      'Trang bị năng lực làm chủ AI ở mức cao cho học sinh THPT — từ phân biệt các nhóm AI (tạo sinh, phân loại, dự đoán), đánh giá chất lượng dữ liệu, pháp lý – quyền riêng tư đến tự thiết kế tính năng AI hỗ trợ học tập.',
    keyTopics: [
      'L10_Bài 2: Luật pháp, quy định và đạo đức trong sử dụng, sáng tạo AI',
      'L10_Bài 5: Phân biệt AI tạo sinh, phân loại và dự đoán (YCCĐ 10.C3.3)',
      'L10_Bài 6 & 8: Chất lượng dữ liệu & vấn đề phát sinh khi tối ưu hóa AI',
      'L11_Bài 3 & 4: Quyền dữ liệu, phòng tránh rủi ro & thiết kế tính năng AI hỗ trợ học tập',
    ],
    sampleHighlights: [
      'Bộ thẻ tình huống T1–T9 phân nhóm công việc AI gắn với thực tế cuộc sống',
      'Giúp học sinh THPT định hướng nghề nghiệp và làm chủ công nghệ bền vững',
    ],
  },
];

export const PROVINCIAL_PORTALS: ProvincialPortalItem[] = [
  { stt: 1, province: 'Hà Nội', domain: 'hanoiedu.cls.vn', url: 'https://hanoiedu.cls.vn', region: 'Bắc' },
  { stt: 2, province: 'Hồ Chí Minh', domain: 'daotaohcm.cls.vn', url: 'https://daotaohcm.cls.vn', region: 'Nam' },
  { stt: 3, province: 'Hải Phòng', domain: 'haiphongedu.cls.vn', url: 'https://haiphongedu.cls.vn', region: 'Bắc' },
  { stt: 4, province: 'Đà Nẵng', domain: 'danangedu.cls.vn', url: 'https://danangedu.cls.vn', region: 'Trung' },
  { stt: 5, province: 'Huế', domain: 'hueedu.cls.vn', url: 'https://hueedu.cls.vn', region: 'Trung' },
  { stt: 6, province: 'Cần Thơ', domain: 'canthoedu.cls.vn', url: 'https://canthoedu.cls.vn', region: 'Nam' },
  { stt: 7, province: 'Cao Bằng', domain: 'caobangedu.cls.vn', url: 'https://caobangedu.cls.vn', region: 'Bắc' },
  { stt: 8, province: 'Lai Châu', domain: 'laichauedu.cls.vn', url: 'https://laichauedu.cls.vn', region: 'Bắc' },
  { stt: 9, province: 'Điện Biên', domain: 'dienbienedu.cls.vn', url: 'https://dienbienedu.cls.vn', region: 'Bắc' },
  { stt: 10, province: 'Lạng Sơn', domain: 'langsonedu.cls.vn', url: 'https://langsonedu.cls.vn', region: 'Bắc' },
  { stt: 11, province: 'Sơn La', domain: 'sonlaedu.cls.vn', url: 'https://sonlaedu.cls.vn', region: 'Bắc' },
  { stt: 12, province: 'Quảng Ninh', domain: 'quangninhedu.cls.vn', url: 'https://quangninhedu.cls.vn', region: 'Bắc' },
  { stt: 13, province: 'Tuyên Quang', domain: 'tuyenquangedu.cls.vn', url: 'https://tuyenquangedu.cls.vn', region: 'Bắc' },
  { stt: 14, province: 'Lào Cai', domain: 'laocaiedu.cls.vn', url: 'https://laocaiedu.cls.vn', region: 'Bắc' },
  { stt: 15, province: 'Thái Nguyên', domain: 'thainguyenedu.cls.vn', url: 'https://thainguyenedu.cls.vn', region: 'Bắc' },
  { stt: 16, province: 'Phú Thọ', domain: 'phuthoedu.cls.vn', url: 'https://phuthoedu.cls.vn', region: 'Bắc' },
  { stt: 17, province: 'Bắc Ninh', domain: 'bacninhedu.cls.vn', url: 'https://bacninhedu.cls.vn', region: 'Bắc' },
  { stt: 18, province: 'Hưng Yên', domain: 'hungyenedu.cls.vn', url: 'https://hungyenedu.cls.vn', region: 'Bắc' },
  { stt: 19, province: 'Ninh Bình', domain: 'ninhbinhedu.cls.vn', url: 'https://ninhbinhedu.cls.vn', region: 'Bắc' },
  { stt: 20, province: 'Thanh Hóa', domain: 'thanhhoaedu.cls.vn', url: 'https://thanhhoaedu.cls.vn', region: 'Trung' },
  { stt: 21, province: 'Nghệ An', domain: 'ngheanedu.cls.vn', url: 'https://ngheanedu.cls.vn', region: 'Trung' },
  { stt: 22, province: 'Hà Tĩnh', domain: 'hatinhedu.cls.vn', url: 'https://hatinhedu.cls.vn', region: 'Trung' },
  { stt: 23, province: 'Quảng Trị', domain: 'quangtriedu.cls.vn', url: 'https://quangtriedu.cls.vn', region: 'Trung' },
  { stt: 24, province: 'Quảng Ngãi', domain: 'quangngaiedu.cls.vn', url: 'https://quangngaiedu.cls.vn', region: 'Trung' },
  { stt: 25, province: 'Gia Lai', domain: 'gialaiedu.cls.vn', url: 'https://gialaiedu.cls.vn', region: 'Trung' },
  { stt: 26, province: 'Đắk Lắk', domain: 'daklakedu.cls.vn', url: 'https://daklakedu.cls.vn', region: 'Trung' },
  { stt: 27, province: 'Khánh Hòa', domain: 'khanhhoaedu.cls.vn', url: 'https://khanhhoaedu.cls.vn', region: 'Trung' },
  { stt: 28, province: 'Lâm Đồng', domain: 'lamdongedu.cls.vn', url: 'https://lamdongedu.cls.vn', region: 'Trung' },
  { stt: 29, province: 'Đồng Nai', domain: 'dongnaiedu.cls.vn', url: 'https://dongnaiedu.cls.vn', region: 'Nam' },
  { stt: 30, province: 'Tây Ninh', domain: 'daotaotayninh.cls.vn', url: 'https://daotaotayninh.cls.vn', region: 'Nam' },
  { stt: 31, province: 'Đồng Tháp', domain: 'daotaodongthap.cls.vn', url: 'https://daotaodongthap.cls.vn', region: 'Nam' },
  { stt: 32, province: 'Vĩnh Long', domain: 'vinhlongedu.cls.vn', url: 'https://vinhlongedu.cls.vn', region: 'Nam' },
  { stt: 33, province: 'An Giang', domain: 'angiangedu.cls.vn', url: 'https://angiangedu.cls.vn', region: 'Nam' },
  { stt: 34, province: 'Cà Mau', domain: 'camauedu.cls.vn', url: 'https://camauedu.cls.vn', region: 'Nam' },
];

export const VIET_ANH_SUPPORT_ITEMS = [
  {
    step: '01',
    title: 'Hướng dẫn vào đúng cổng địa phương',
    desc: 'Hỗ trợ thầy cô xác định đúng cổng Sở GD&ĐT trong 34 cổng CLS và thao tác đăng nhập, xem trước học liệu.',
  },
  {
    step: '02',
    title: 'Tư vấn gói hội viên & cấp tài khoản trường',
    desc: 'Tư vấn phương án đăng ký gói hội viên cá nhân hoặc cấp quyền khai thác trọn bộ 144 tài liệu cho tập thể nhà trường.',
  },
  {
    step: '03',
    title: 'Gửi thông tin Tủ sách tương tác Lớp 1–12',
    desc: 'Chia sẻ chi tiết Tủ sách tương tác Giáo dục AI bám sát QĐ 2422 & CV 5588 phù hợp từng cấp học.',
  },
  {
    step: '04',
    title: 'Phối hợp tập huấn & chuyển giao thực tế',
    desc: 'Đồng hành cùng Ban Giám hiệu, tổ chuyên môn giới thiệu phương pháp dạy 12 tiết AI sinh động ngay tại cơ sở.',
  },
];

export function normalizeVietnameseSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}
