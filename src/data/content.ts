export interface HeroStat {
  value: string;
  label: string;
}

export interface SolutionCardItem {
  id: string;
  audience: string;
  title: string;
  bullets: string[];
  ctaText: string;
  ctaAnchor: string;
}

export interface ProductSummaryItem {
  id: 'avina' | 'intestai' | 'cls';
  name: string;
  logos: { src: string; alt: string }[];
  screenshot: string;
  screenshotAlt: string;
  summary: string;
  bullets: string[];
  sourceNote?: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
}

export interface ProductDrawerDetail {
  id: 'avina' | 'intestai' | 'cls';
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  screenshot: string;
  screenshotAlt: string;
  features: string[];
  workflow?: string[];
  pricingNote?: string;
  supportNote: string;
  standardNote?: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta: { label: string; href: string; external?: boolean };
}

export interface AiUtilityItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  sourceLabel: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  bullets: string[];
  displayUrl: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export interface TrainingProgramCard {
  id: 'goi-cds' | 'lanh-dao' | 'ai-ccvc';
  anchorId: 'cong-chuc' | 'giao-vien' | 'lanh-dao';
  badge?: string;
  title: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  audience: string;
  purposeMeaning: string;
  bullets: string[];
  pdfUrl: string;
  portalUrl?: string;
  sourceNote: string;
}

export interface ProgramDrawerDetail {
  id: 'goi-cds' | 'lanh-dao' | 'ai-ccvc';
  eyebrow: string;
  title: string;
  summary: string;
  purposeMeaning: string;
  scale?: string;
  audience: string;
  commitments?: string[];
  roles?: string[];
  pillars?: { title: string; detail: string }[];
  components?: { title: string; items: string[] }[];
  images?: { src: string; width: number; height: number; alt: string }[];
  deploymentSteps?: string[];
  efficiencyNote?: string;
  outcomes?: string[];
  experts?: string;
  pdfUrl: string;
  portalUrl?: string;
}

export interface WhyOnlineItem {
  title: string;
  desc: string;
}

export interface LearningJourneyTab {
  id: 'cong-chuc' | 'giao-vien' | 'lanh-dao';
  label: string;
  summary: string;
  steps: string[];
  targetAnchor: string;
}

export interface FeedbackCardItem {
  id: string;
  roleType: 'teacher' | 'principal' | 'accountant' | 'officer';
  authorTitle: string;
  organization: string;
  quote: string;
  sourceLabel: string;
  rating: number;
}

export interface LecturerItem {
  name: string;
  unit: string;
  avatar: string;
}

export interface LearningJourneyTab {
  id: 'cong-chuc' | 'giao-vien' | 'lanh-dao';
  label: string;
  summary: string;
  steps: string[];
  targetAnchor: string;
}

export interface JourneyStage {
  stage: string;
  title: string;
  detail: string;
}

export interface FieldEventItem {
  id: string;
  dateLabel: string;
  location: string;
  title: string;
  summary: string;
  highlights: string[];
  closingNote?: string;
  images: { src: string; width: number; height: number; alt: string; objectPosition?: string }[];
  postUrl: string;
  postLabel: string;
}

export interface MilestonePostItem {
  year: string;
  location: string;
  title: string;
  detail: string;
  url: string;
  sourceLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SHOW_TESTIMONIALS = false;

export const expertProfile = {
  name: 'Nguyễn Phạm Việt Anh',
  navRole: 'Trưởng phòng Chuyển đổi số · Hương Việt Group',
  heroEyebrow: 'Trưởng phòng Chuyển đổi số · Hương Việt Group',
  heroH1: 'Học AI online cho công chức, giáo viên và lãnh đạo trường học',
  heroSub:
    'Ba chương trình học lúc nào cũng được, có bài kiểm tra và chứng nhận số. Tôi tư vấn và đồng hành cùng đơn vị bạn.',
  portraitUrl: '/assets/ca-nhan.webp',
  portraitAlt: 'Nguyễn Phạm Việt Anh, Trưởng phòng Chuyển đổi số',
  phoneRaw: '0364225665',
  phoneDisplay: '0364.225.665',
  zaloUrl: 'https://zalo.me/0364225665',
  email: 'anhnpv@huongvietgroup.com',
  privatePageUrl: '/dich-vu-rieng/',
  ecosystemLinks: [
    { label: 'avinasolutions.com', href: 'https://avinasolutions.com' },
    { label: 'intestai.com', href: 'https://intestai.com' },
    { label: 'cls.vn', href: 'https://cls.vn' },
  ],
  footerLinks: [
    { label: 'avinasolutions.com', href: 'https://avinasolutions.com' },
    { label: 'intestai.com', href: 'https://intestai.com' },
    { label: 'cls.vn', href: 'https://cls.vn' },
    { label: 'huongvietgroup.com', href: 'https://huongvietgroup.com' },
  ],
  footerLogos: [
    { name: 'Hương Việt', src: '/assets/logo-huongviet.png', alt: 'Logo Tập đoàn Hương Việt' },
    { name: 'CLS', src: '/assets/logo-cls.png', alt: 'Logo CLS LMS' },
    { name: 'Avina', src: '/assets/logo-avina.png', alt: 'Logo Avina Authoring Tool' },
    { name: 'InTestAI', src: '/assets/logo-intestai.png', alt: 'Logo InTestAI' },
  ],
};

export const heroStats: HeroStat[] = [
  { value: '5+', label: 'năm kinh nghiệm' },
  { value: '22+', label: 'tỉnh/thành triển khai' },
  { value: '1.800+', label: 'đơn vị trong hệ sinh thái' },
  { value: '4.000.000+', label: 'lượt học trực tuyến' },
];

export const heroStatsFootnote =
  '*Nguồn số liệu: Số đơn vị và lượt học là số công bố của hệ sinh thái Hương Việt – CLS.';

export const heroLogos = [
  { name: 'Hương Việt', src: '/assets/logo-huongviet.png', alt: 'Logo Tập đoàn Hương Việt' },
  { name: 'Avina', src: '/assets/logo-avina.png', alt: 'Logo Avina Authoring Tool' },
  { name: 'InTestAI', src: '/assets/logo-intestai.png', alt: 'Logo InTestAI' },
  { name: 'LANTest', src: '/assets/logo-lantest.png', alt: 'Logo LANTest' },
  { name: 'CLS LMS', src: '/assets/logo-cls.png', alt: 'Logo CLS LMS' },
];

export const solutionCards: SolutionCardItem[] = [
  {
    id: 'giao-vien',
    audience: 'Thẻ 1 – Giáo viên · Học liệu số',
    title: 'Giáo viên · Học liệu số',
    bullets: [
      'Soạn bài tương tác bằng Avina',
      'Kho bài giảng 3 bộ sách',
      'Xuất chuẩn SCORM / Web',
    ],
    ctaText: 'Xem sản phẩm',
    ctaAnchor: '#san-pham',
  },
  {
    id: 'nha-truong',
    audience: 'Thẻ 2 – Nhà trường · Khảo thí',
    title: 'Nhà trường · Khảo thí',
    bullets: [
      'Ngân hàng đề bằng AI',
      'Thi phòng máy không cần Internet',
      'Chấm điểm, phổ điểm tức thì',
    ],
    ctaText: 'Xem sản phẩm',
    ctaAnchor: '#san-pham',
  },
  {
    id: 'lanh-dao-cong-chuc',
    audience: 'Thẻ 3 – Lãnh đạo, công chức · Đào tạo',
    title: 'Lãnh đạo, công chức · Đào tạo',
    bullets: [
      'Khóa AI cho giáo viên và công chức',
      'Chương trình cho Ban Giám hiệu',
      'Học 24/7 trên CLS LMS',
    ],
    ctaText: 'Xem chương trình',
    ctaAnchor: '#chuong-trinh',
  },
];

export const whyOnlineSection = {
  title: 'Vì sao học online dễ đi đến cuối hơn',
  sourceNote: 'Nguồn: Mô hình đào tạo trực tuyến Microlearning 24/7 trên hệ thống CLS LMS (cls.vn & dxccvc.cls.vn).',
  mockupImage: '/assets/mockup-hanh-trinh-hoc.webp',
  mockupAlt:
    'UI Mockup hành trình học trực tuyến gồm bài giảng video AI, bài kiểm tra trắc nghiệm và mẫu Chứng nhận hoàn thành khóa học',
  journeyTabs: [
    {
      id: 'cong-chuc',
      label: 'Công chức, Viên chức',
      summary: '8 phần học · 26 video ngắn + 8 bài kiểm tra phần & Chứng nhận số trên dxccvc.cls.vn.',
      steps: [
        'Xem video Microlearning 5–7 phút tranh thủ giờ nghỉ',
        'Thực hành Prompt CRAFT/RACE trực tiếp trên công văn, báo cáo',
        'Làm bài trắc nghiệm cuối khóa và nhận Chứng nhận số',
      ],
      targetAnchor: '#cong-chuc',
    },
    {
      id: 'giao-vien',
      label: 'Giáo viên phổ thông',
      summary: '10 chuyên đề AI sư phạm kết hợp học liệu số Avina và khảo thí InTestAI / LANTest.',
      steps: [
        'Học từng bước theo tổ bộ môn, xem lại video bất cứ lúc nào',
        'Tạo bài giảng tương tác, bộ câu hỏi & phiếu học tập bằng AI',
        'Nghiệm thu sản phẩm đầu ra thực tế và nhận Chứng nhận số',
      ],
      targetAnchor: '#giao-vien',
    },
    {
      id: 'lanh-dao',
      label: 'Lãnh đạo & Cốt cán',
      summary: '14 chuyên đề · 36+ video (Tài chính TT 24/NĐ 60 + AI điều hành văn bản NĐ 30).',
      steps: [
        'Cập nhật pháp lý tài chính – kế toán từ Hội đồng 10 PGS/TS',
        'Ứng dụng AI tóm tắt báo cáo, rà thể thức văn bản NĐ 30',
        'Thi tổng kết trực tuyến và nhận Chứng nhận hoàn thành',
      ],
      targetAnchor: '#lanh-dao',
    },
  ] as LearningJourneyTab[],
  items: [
    {
      title: 'Học lúc nào cũng được',
      desc: 'Nghỉ trưa, buổi tối, cuối tuần',
    },
    {
      title: 'Dễ học',
      desc: 'Video ngắn, đi từng bước, xem lại được',
    },
    {
      title: 'Có kiểm tra và chứng nhận',
      desc: 'Học là phải hiểu, không chỉ điểm danh',
    },
    {
      title: 'Dùng AI đúng và an toàn',
      desc: 'Dữ liệu cá nhân, đạo đức, kiểm chứng',
    },
    {
      title: 'Giảng viên đầu ngành',
      desc: '5 PGS/TS giảng dạy',
    },
  ] as WhyOnlineItem[],
};

export const lecturerSection = {
  title: 'Giảng viên đầu ngành',
  sourceNote:
    'Nguồn: Hội đồng chuyên môn chương trình Kỹ năng AI cho Công chức, Viên chức (dxccvc.cls.vn) & Chương trình Quản trị nhà trường (CLS LMS – Hương Việt Group).',
  aiLecturers: [
    {
      name: 'PGS.TS Nguyễn Hà Nam',
      unit: 'ĐHQG Hà Nội',
      avatar: '/assets/instructors/nguyen-ha-nam.webp',
    },
    {
      name: 'TS. Nguyễn Hoài Nam',
      unit: 'Cục KHCN&TT',
      avatar: '/assets/instructors/nguyen-hoai-nam.webp',
    },
    {
      name: 'TS. Ngô Thị Thu Trang',
      unit: 'HV CNBCVT',
      avatar: '/assets/instructors/ngo-thi-thu-trang.webp',
    },
    {
      name: 'TS. Phạm Anh Thư',
      unit: 'HV CNBCVT',
      avatar: '/assets/instructors/pham-anh-thu.webp',
    },
    {
      name: 'TS. Nguyễn Ngọc Tú',
      unit: 'ĐH Điện lực',
      avatar: '/assets/instructors/nguyen-ngoc-tu.webp',
    },
  ] as LecturerItem[],
  councilNote:
    'Chương trình Lãnh đạo & Cốt cán có Hội đồng 10 PGS/TS (Tài chính – Kế toán và AI – CNTT).',
  financeLecturers: [
    {
      name: 'TS. Phạm Thị Thanh Vân',
      unit: 'HV Chính trị QG HCM',
      avatar: '/assets/instructors/pham-thi-thanh-van.webp',
    },
    {
      name: 'TS. Bùi Phương Chi',
      unit: 'ĐH Kinh tế – ĐHQGHN',
      avatar: '/assets/instructors/bui-phuong-chi.webp',
    },
    {
      name: 'TS. Vũ Thúy Hà',
      unit: 'ĐH Kinh tế – ĐHQGHN',
      avatar: '/assets/instructors/vu-thuy-ha.webp',
    },
    {
      name: 'TS. Trần Thị Thanh Thủy',
      unit: 'ĐH Kinh tế – ĐHQGHN',
      avatar: '/assets/instructors/tran-thi-thanh-thuy.webp',
    },
    {
      name: 'TS. Ngô Thị Thu Hằng',
      unit: 'ĐH Kinh tế – ĐHQGHN',
      avatar: '/assets/instructors/ngo-thi-thu-hang.webp',
    },
  ] as LecturerItem[],
};

export const practicalOutcomesSection = {
  title: 'Học xong, sáng mai đi làm đã dùng được',
  sourceNote:
    'Nguồn: Khung thực hành Chuyên đề 4–8 (Khóa Kỹ năng AI cho Công chức, Viên chức – dxccvc.cls.vn) & Sổ tay Prompt AI.',
  columns: [
    'Viết prompt CRAFT/RACE (15–20 prompt mẫu)',
    'Soạn văn bản, email công vụ',
    'Báo cáo và slide từ số liệu',
  ],
  comparisonNote: 'Ví dụ minh họa, không dùng thông tin thật',
  manualLabel: 'Thủ công',
  manualFlow: 'Tìm công văn cũ → sửa tay → soát thể thức.',
  aiLabel: 'Có AI hỗ trợ',
  aiFlow: 'Nhập prompt theo khung CRAFT → nhận bản nháp → người soát lại và ký.',
  closingQuote: 'AI chỉ là bản nháp, người ký vẫn là mình.',
  ctaLabel: 'Xem Sổ tay Prompt AI',
  ctaHref: '#tien-ich-ai',
};

export const productSummaries: ProductSummaryItem[] = [
  {
    id: 'avina',
    name: 'Avina Authoring Tool',
    logos: [{ src: '/assets/logo-avina.png', alt: 'Logo Avina Authoring Tool' }],
    screenshot: '/assets/screen-avina.webp',
    screenshotAlt: 'Ảnh chụp giao diện thực tế phần mềm soạn bài giảng tương tác Avina Authoring Tool',
    summary: 'Biến slide PowerPoint thành bài giảng tương tác.',
    bullets: [
      'Trợ lý AI, hơn 10 dạng quiz',
      'Xuất SCORM, HTML5, xAPI',
      'Từ 6.900.000đ/năm (giá hãng)',
    ],
    sourceNote: 'Nguồn: avinasolutions.com (Hương Việt Group)',
    primaryCta: {
      label: 'Dùng thử miễn phí',
      href: 'https://avinasolutions.com/san-pham/tai-ban-dung-thu',
      external: true,
    },
    secondaryCta: {
      label: 'Nhận báo giá',
      href: '#lien-he',
    },
  },
  {
    id: 'intestai',
    name: 'InTestAI + LANTest',
    logos: [
      { src: '/assets/logo-intestai.png', alt: 'Logo InTestAI' },
      { src: '/assets/logo-lantest.png', alt: 'Logo LANTest' },
    ],
    screenshot: '/assets/screen-intestai.webp',
    screenshotAlt: 'Ảnh chụp màn hình InTestAI và LANTest',
    summary: 'Ra đề, trộn đề và tổ chức thi trên mạng nội bộ.',
    bullets: [
      'Nạp đề từ Word, giữ công thức',
      'Thi LAN không cần Internet',
      'Chấm tự động, xuất phổ điểm',
    ],
    sourceNote: 'Nguồn: intestai.com (Hệ sinh thái khảo thí Hương Việt)',
    primaryCta: {
      label: 'Nhận demo',
      href: '#lien-he',
    },
    secondaryCta: {
      label: 'Tải InTestAI',
      href: 'https://intestai.com/vi/tai-xuong',
      external: true,
    },
  },
  {
    id: 'cls',
    name: 'CLS LMS',
    logos: [{ src: '/assets/logo-cls.png', alt: 'Logo CLS LMS' }],
    screenshot: '/assets/screen-cls.webp',
    screenshotAlt: 'Ảnh chụp màn hình nền tảng đào tạo trực tuyến CLS LMS tại cls.vn',
    summary: 'Nền tảng học tập và đào tạo trực tuyến tại cls.vn.',
    bullets: [
      'Học 24/7 đa thiết bị',
      'Báo cáo tiến độ, chứng nhận số',
      'Chuẩn SCORM/xAPI, cấp tài khoản 01 ngày',
    ],
    sourceNote: 'Nguồn: cls.vn (Nền tảng đào tạo trực tuyến CLS LMS)',
    primaryCta: {
      label: 'Truy cập cls.vn',
      href: 'https://cls.vn/',
      external: true,
    },
    secondaryCta: {
      label: 'Yêu cầu demo',
      href: '#lien-he',
    },
  },
];

export const productDrawers: Record<'avina' | 'intestai' | 'cls', ProductDrawerDetail> = {
  avina: {
    id: 'avina',
    eyebrow: 'Drawer 9.1 • Sản phẩm phần mềm (Nguồn: avinasolutions.com)',
    title: 'Avina Authoring Tool',
    subtitle: 'Phần mềm soạn bài giảng E-Learning, giao diện Ribbon quen thuộc như PowerPoint.',
    description:
      'Hỗ trợ giáo viên chuyển đổi giáo án PowerPoint sẵn có thành bài giảng E-Learning tương tác chuẩn quốc tế mà không cần kiến thức lập trình.',
    screenshot: '/assets/screen-avina.webp',
    screenshotAlt: 'Giao diện phần mềm Avina Authoring Tool',
    features: [
      'Trợ lý AI lập dàn ý, kịch bản, câu hỏi ôn tập',
      'Nhập PowerPoint giữ nguyên định dạng & hiệu ứng',
      'Hơn 10 dạng quiz, mini-game tương tác',
      'Mindmap, công thức toán, mô phỏng PhET',
      'Quay màn hình, thu âm lồng tiếng trực tiếp',
      'Xuất chuẩn SCORM 1.2/2004, xAPI, HTML5, MP4',
    ],
    workflow: [
      'Nhập slide PowerPoint',
      'Tối ưu nội dung với AI',
      'Chèn game, quiz tương tác',
      'Xuất bản lên LMS hoặc Web',
    ],
    pricingNote:
      'Giá niêm yết của hãng: 6.900.000đ/năm · 22.000.000đ/vĩnh viễn (chỉ tham khảo, liên hệ để báo giá cho trường hoặc cụm).',
    supportNote: 'Hỗ trợ cài đặt, hướng dẫn giao diện, tư vấn quy trình xây dựng kịch bản bài giảng mẫu.',
    primaryCta: {
      label: 'Dùng thử miễn phí',
      href: 'https://avinasolutions.com/san-pham/tai-ban-dung-thu',
      external: true,
    },
    secondaryCta: {
      label: 'Báo giá qua Zalo',
      href: 'https://zalo.me/0364225665',
      external: true,
    },
  },
  intestai: {
    id: 'intestai',
    eyebrow: 'Drawer 9.2 • Hệ sinh thái khảo thí (Nguồn: intestai.com)',
    title: 'InTestAI + LANTest',
    subtitle: 'Quản trị ngân hàng đề bằng AI và tổ chức thi trên phòng máy mạng nội bộ.',
    description:
      'Phối hợp trọn chu trình từ khâu nạp ngân hàng câu hỏi, sinh đề theo ma trận đến tổ chức kiểm tra tập trung không phụ thuộc đường truyền Internet.',
    screenshot: '/assets/screen-intestai.webp',
    screenshotAlt: 'Giao diện InTestAI',
    features: [
      'InTestAI: Nạp đề từ Word giữ nguyên công thức Toán/Lý/Hóa',
      'InTestAI: AI sinh câu hỏi mới, ma trận đề, trộn đề, mã đề, xuất Word/PDF kèm phiếu trả lời',
      'InTestAI: Duyệt đề nhiều cấp, chạy Offline (Windows) và đồng bộ Online theo tổ bộ môn',
      'LANTest: Thi trên mạng nội bộ không cần Internet, khóa màn hình chống gian lận',
      'LANTest: Chấm tự động, xuất phổ điểm đa chiều; kết hợp MarkTest chấm phiếu giấy',
    ],
    supportNote: 'Cài đặt: Windows 10/11 (64-bit). Hỗ trợ cài đặt và chuyển giao qua Zalo.',
    primaryCta: {
      label: 'Nhận demo',
      href: '#lien-he',
    },
    secondaryCta: {
      label: 'Tải InTestAI',
      href: 'https://intestai.com/vi/tai-xuong',
      external: true,
    },
  },
  cls: {
    id: 'cls',
    eyebrow: 'Drawer 9.3 • Nền tảng đào tạo trực tuyến (Nguồn: cls.vn)',
    title: 'CLS LMS (cls.vn)',
    subtitle: 'Nền tảng đào tạo và bồi dưỡng trực tuyến 24/7 trên đa thiết bị.',
    description:
      'Đáp ứng nhu cầu quản trị đào tạo nội bộ và bồi dưỡng trực tuyến quy mô trường học, sở, đơn vị hành chính tại cổng cls.vn.',
    screenshot: '/assets/screen-cls.webp',
    screenshotAlt: 'Giao diện hệ thống đào tạo trực tuyến CLS LMS',
    features: [
      'Học Microlearning 5–7 phút, 24/7 trên máy tính và điện thoại',
      'Hỗ trợ chuẩn SCORM/xAPI, quản lý bài giảng và lộ trình học tập trung',
      'Theo dõi tiến độ thời gian thực, kiểm tra đánh giá và cấp chứng nhận số',
      'Cấp tài khoản vận hành nhanh trong 01 ngày làm việc',
    ],
    standardNote: 'Chuẩn của đơn vị cung cấp: ISO 9001:2015, ISO 27001:2022.',
    supportNote: 'Tư vấn mô hình triển khai theo quy mô học viên và hạ tầng từng đơn vị.',
    primaryCta: {
      label: 'Truy cập cls.vn',
      href: 'https://cls.vn/',
      external: true,
    },
    secondaryCta: {
      label: 'Trao đổi qua Zalo',
      href: 'https://zalo.me/0364225665',
      external: true,
    },
  },
};

export const companyResourceShowcase = {
  title: 'Kho tài nguyên & bài giảng mẫu Avina Template',
  subtitle:
    'Hệ thống tài nguyên chính thức của công ty tại template.avinasolutions.com phục vụ giáo viên thiết kế và sử dụng ngay.',
  portalUrl: 'https://template.avinasolutions.com/',
  previewImage: '/assets/screen-avina.webp',
  previewAlt: 'Kho tài nguyên bài giảng mẫu Avina Template của công ty',
  highlights: [
    'Đủ 3 bộ sách giáo khoa (Kết Nối Tri Thức, Cánh Diều, Chân Trời Sáng Tạo), từ lớp 1 đến lớp 12.',
    'Kho mẫu slide, trò chơi sư phạm và mô phỏng tương tác chuẩn Avina dễ chỉnh sửa.',
    'Thầy/cô xem trực tiếp kho tài nguyên công ty hoặc ghé mục Dịch vụ cá nhân để xem sản phẩm làm trọn gói A–Z.',
  ],
};

export const aiUtilityItems: AiUtilityItem[] = [
  {
    id: 'so-tay-ai-nha-giao',
    badge: 'Tiện ích & Tài liệu chính thức • Tập huấn GDNN 2026',
    title: 'SỔ TAY HƯỚNG DẪN NHÀ GIÁO ỨNG DỤNG AI TRONG GIẢNG DẠY VÀ QUẢN LÝ GIÁO DỤC 🚀',
    subtitle:
      'Đại học RMIT Việt Nam · Cục Nhà giáo và Cán bộ quản lý giáo dục, Bộ GD&ĐT (Aus4Skills • 158 trang, 6 chương)',
    description:
      'Đây cũng là tài liệu chính thức được sử dụng trong Chương trình tập huấn nâng cao năng lực ứng dụng AI dành cho nhà giáo giáo dục nghề nghiệp năm 2026.',
    sourceLabel:
      'Nguồn: Đại học RMIT Việt Nam & Cục Nhà giáo và CBQLGD – Bộ GD&ĐT (Chương trình Aus4Skills)',
    image: '/assets/so-tay-ai-nha-giao.webp',
    imageWidth: 987,
    imageHeight: 907,
    imageAlt:
      'Sổ tay hướng dẫn nhà giáo ứng dụng AI trong giảng dạy và quản lý giáo dục - ieeai.net/SoTayAi',
    bullets: [
      'Làm chủ kỹ năng viết câu lệnh',
      'Thiết kế bài giảng và kế hoạch bài dạy',
      'Đổi mới kiểm tra, đánh giá',
      'Sáng tạo học liệu số đa phương tiện',
      'Hỗ trợ quản lý học tập & quản trị cơ sở đào tạo',
      'Nguyên tắc an toàn và trách nhiệm.',
    ],
    displayUrl: 'http://ieeai.net/SoTayAi',
    primaryCta: {
      label: '📥 Tải về và tra cứu sổ tay',
      href: 'http://ieeai.net/SoTayAi',
    },
    secondaryCta: {
      label: 'Tải nhanh PDF (23,4 MB)',
      href: 'https://ieeai.net/docs/files/ai-handbook.pdf',
    },
  },
  {
    id: 'so-tay-prompt-ai',
    badge: 'Tiện ích Câu lệnh mẫu • Giảng dạy & Công việc',
    title: '📚 SỔ TAY PROMPT AI',
    subtitle:
      'Kính gửi quý thầy/cô! Tài liệu gợi ý câu lệnh hữu ích trong việc ứng dụng AI vào giảng dạy và công việc',
    description:
      'BTC chia sẻ tới quý thầy/cô tài liệu Sổ tay Prompt AI, với nhiều gợi ý câu lệnh hữu ích trong việc ứng dụng AI vào giảng dạy và công việc. Quý thầy/cô cùng tham khảo tài liệu. Hãy cùng nhau thảo luận và chia sẻ các kiến thức hữu ích tới đồng nghiệp của chúng ta.',
    sourceLabel:
      'Nguồn: Tài liệu chia sẻ từ Ban Tổ chức chương trình tập huấn ứng dụng AI (lưu trữ trên Claude Artifact)',
    image: '/assets/so-tay-prompt-ai.svg',
    imageWidth: 1200,
    imageHeight: 750,
    imageAlt: 'Sổ tay Prompt AI - Gợi ý câu lệnh hữu ích trong giảng dạy và công việc',
    bullets: [
      'Hệ thống gợi ý câu lệnh (Prompt) thực chiến ứng dụng ngay vào giảng dạy và công việc',
      'Hỗ trợ soạn kế hoạch bài dạy, thiết kế hoạt động học tập và đổi mới kiểm tra đánh giá',
      'Tối ưu hóa xử lý văn bản, tổng hợp báo cáo và công việc chuyên môn nhà trường',
      'Tra cứu trực tuyến thuận tiện, dễ dàng thảo luận và chia sẻ tới đồng nghiệp',
    ],
    displayUrl: 'https://claude.ai/artifact/Khu4NbKzvmsQ61mGT1miBd',
    primaryCta: {
      label: '📎 Mở Sổ tay Prompt AI',
      href: 'https://claude.ai/artifact/Khu4NbKzvmsQ61mGT1miBd',
    },
  },
];

export const trainingProgramCards: TrainingProgramCard[] = [
  {
    id: 'ai-ccvc',
    anchorId: 'cong-chuc',
    badge: 'Trọng tâm',
    title: 'Kỹ năng AI cho Công chức, Viên chức',
    image: '/assets/khoa-hoc-ai-ccvc.webp',
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: 'Khóa kỹ năng AI cho công chức, viên chức',
    audience: 'Dành cho: UBND xã/phường, sở, ban, ngành',
    purposeMeaning:
      'Xây dựng nền tảng và tư duy ứng dụng AI đúng quy định vào hành chính công (theo Khung kiến thức AI Bộ KH&CN, NQ 57-NQ/TW, Bình dân học vụ số) — nâng cao năng suất xử lý công văn, báo cáo, dữ liệu mà vẫn đảm bảo an toàn thông tin.',
    bullets: [
      '8 phần học, 26 video',
      'Prompt CRAFT/RACE cho công văn, báo cáo',
      'An toàn dữ liệu theo Luật 91/2025/QH15',
    ],
    pdfUrl: 'https://drive.google.com/file/d/1Eoa_9NVYvjHsk-hXwrbD4NZlxcvSY-Qo/view?usp=sharing',
    portalUrl: 'https://dxccvc.cls.vn/',
    sourceNote: 'Nguồn: Cổng đào tạo dxccvc.cls.vn – Hương Việt Group',
  },
  {
    id: 'goi-cds',
    anchorId: 'giao-vien',
    title: 'Gói Chuyển đổi số Trường học',
    image: '/assets/goi-cds-truong-hoc.webp',
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: 'Gói Chuyển đổi số Trường học',
    audience: 'Dành cho: Nhà trường, giáo viên, cán bộ CNTT',
    purposeMeaning:
      'Chuẩn hóa kho học liệu số dùng chung, đổi mới kiểm tra đánh giá (thi LAN không cần Internet, chuẩn Bộ GD&ĐT 2026) và phổ cập AI sư phạm cho 100% giáo viên — giúp giảm tải soạn giảng và chuyển đổi số thực chất toàn trường.',
    bullets: [
      '3 trụ cột: học liệu số, khảo thí, AI',
      '10 chuyên đề AI cho giáo viên',
      'Nghiệm thu sản phẩm đầu ra thật',
    ],
    pdfUrl: 'https://drive.google.com/file/d/1kU9Jc5jFeSAJvXzm5cpm-a5mjcHYeQ9R/view?usp=sharing',
    sourceNote: 'Nguồn: Hồ sơ giải pháp Gói CĐS Trường học – Hương Việt Group',
  },
  {
    id: 'lanh-dao',
    anchorId: 'lanh-dao',
    title: 'Lãnh đạo & Cốt cán trường học',
    image: '/assets/nang-cao-nang-luc-lanh-dao.webp',
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: 'Chương trình năng lực cho lãnh đạo và cốt cán trường học',
    audience: 'Dành cho: Ban Giám hiệu, kế toán, tổ trưởng, văn phòng',
    purposeMeaning:
      'Trang bị năng lực kép về pháp lý tài chính – kế toán (TT 24/2024, NĐ 60/2021) và AI tự động hóa hành chính (NĐ 30/2020, Luật 91/2025/QH15) — giúp bộ máy nhà trường quản trị số hiện đại, an toàn pháp lý và minh bạch tài chính.',
    bullets: [
      'Pháp lý tài chính: TT 24/2024, NĐ 60/2021',
      'AI trong công vụ, văn bản NĐ 30',
      '14 chuyên đề, 36+ video',
    ],
    pdfUrl: 'https://drive.google.com/file/d/1PPmM3LpNwo86Cq1Anpq1EHWW3nr9fOCm/view?usp=sharing',
    sourceNote: 'Nguồn: Chương trình bồi dưỡng Quản trị & Tài chính trường học – CLS LMS',
  },
];

export const optionalProgramBanners = [
  {
    src: '/assets/banner-khung-nls-2026.webp',
    width: 1200,
    height: 900,
    alt: 'Khóa Khung năng lực số cho giáo viên 2026',
    caption: 'Khóa Khung năng lực số cho giáo viên 2026',
    badge: 'Triển khai theo từng Tỉnh/Thành',
    note: 'Khóa học được triển khai theo lộ trình riêng của từng Tỉnh/Thành. Thầy/cô cần học miễn phí theo chương trình địa phương, vui lòng liên hệ trực tiếp để được hướng dẫn.',
    sourceNote: 'Nguồn: Chương trình bồi dưỡng theo kế hoạch Sở GD&ĐT / địa phương trên CLS LMS',
  },
  {
    src: '/assets/banner-ai-nang-cao.webp',
    width: 1200,
    height: 900,
    alt: 'Ứng dụng AI nâng cao trong giảng dạy',
    caption: 'Ứng dụng AI nâng cao trong giảng dạy',
    badge: 'Triển khai theo từng Tỉnh/Thành',
    note: 'Chương trình thiết kế riêng theo kế hoạch bồi dưỡng của từng Tỉnh/Thành. Giáo viên và đơn vị cần học miễn phí hoặc đăng ký tham gia, vui lòng liên hệ trực tiếp.',
    sourceNote: 'Nguồn: Chương trình bồi dưỡng theo kế hoạch Sở GD&ĐT / địa phương trên CLS LMS',
  },
];

export const programDrawers: Record<'goi-cds' | 'lanh-dao' | 'ai-ccvc', ProgramDrawerDetail> = {
  'goi-cds': {
    id: 'goi-cds',
    eyebrow: 'Drawer 10.1 • Chương trình nhà trường (Nguồn: Hồ sơ Hương Việt Group)',
    title: 'Gói Chuyển đổi số Trường học',
    summary:
      'Giải pháp tổng thể kết hợp phần mềm bản quyền và đào tạo thực chiến: học liệu số, khảo thí số, AI sư phạm.',
    purposeMeaning:
      'Kiến tạo lộ trình chuyển đổi số thực chất và đồng bộ từ công cụ bản quyền đến kỹ năng thực chiến của đội ngũ — giúp nhà trường tự chủ kho học liệu số dùng chung, chuẩn hóa kiểm tra đánh giá theo quy định 2026 và phổ cập AI sư phạm tới 100% giáo viên.',
    audience: 'Ban Giám hiệu · Tổ chuyên môn · Giáo viên · Cán bộ CNTT & học sinh',
    commitments: [
      'Bản quyền phần mềm chính thức từ Hương Việt',
      'Chuẩn khảo thí Bộ GD&ĐT 2026',
      'Vận hành mạng LAN độc lập Internet',
      'Hệ thống đạt chuẩn ISO 9001:2015 & ISO 27001:2022',
    ],
    roles: [
      'Ban Giám hiệu theo dõi dashboard tiến độ và báo cáo',
      'Tổ chuyên môn điều phối kho học liệu, ma trận đề',
      'Giáo viên soạn bài, trộn đề, tạo 6 sản phẩm AI thực tế',
      'Cán bộ CNTT và học sinh vận hành phòng thi LAN ổn định',
    ],
    pillars: [
      {
        title: 'Học liệu số',
        detail:
          'Trợ lý AI tạo slide, giọng đọc; hơn 12 hoạt động tương tác; xuất SCORM, HTML5, xAPI, video HD.',
      },
      {
        title: 'Khảo thí số',
        detail:
          'Ma trận đặc tả 4 mức độ nhận thức; trộn đề trong 30 giây; đề mã hóa 256-bit; thi LAN; chấm 0,1 giây/bài.',
      },
      {
        title: 'AI sư phạm (10 chuyên đề, 8 nhóm công cụ)',
        detail:
          'Chặng 1 (Bài 01–04): chatbot, giáo án, Mindmap, truyện tranh · Chặng 2 (Bài 05–07): video AI, Flashcard, phiếu phân hóa 4 cấp độ · Chặng 3 (Bài 08–10): phân tích phổ điểm, phụ đạo, an toàn dữ liệu. Nghiệm thu 11 học liệu / 6 nhóm sản phẩm thật, cấp Chứng nhận số.',
      },
    ],
    deploymentSteps: [
      'Khảo sát hạ tầng trong 24h',
      'Demo đầy đủ chức năng',
      'Tập huấn theo từng bộ môn',
      'Kỹ sư hỗ trợ xuyên suốt năm học',
    ],
    efficiencyNote:
      'Hiệu quả theo hồ sơ đơn vị (áp dụng khi triển khai đồng bộ theo gói chuẩn): giảm khoảng 70% thời gian soạn bài, 80% kinh phí tập huấn, 90% chi phí in sao đề.',
    pdfUrl: 'https://drive.google.com/file/d/1kU9Jc5jFeSAJvXzm5cpm-a5mjcHYeQ9R/view?usp=sharing',
  },
  'lanh-dao': {
    id: 'lanh-dao',
    eyebrow: 'Drawer 10.2 • Chương trình quản trị nhà trường (Nguồn: Hồ sơ CLS LMS – Hương Việt)',
    title: 'Lãnh đạo & Cốt cán trường học',
    summary:
      'Năng lực kép: pháp lý Tài chính – Kế toán (TT 24/2024, NĐ 60/2021) và AI tự động hóa hành chính (NĐ 30/2020, Luật 91/2025/QH15).',
    purposeMeaning:
      'Giúp Ban Giám hiệu, kế toán và đội ngũ cốt cán chuyển dịch từ phương thức quản trị thủ công, giấy tờ sang mô hình quản trị số hiện đại: vững vàng kỷ cương tài chính – Kho bạc, tinh gọn thủ tục hành chính bằng AI và bảo vệ an toàn dữ liệu học đường.',
    scale: '14 chuyên đề · 36+ video · 50% lý thuyết / 50% thực hành · thi cuối khóa cấp Chứng nhận số.',
    audience: 'Ban Giám hiệu · Kế toán · Tổ chuyên môn, cốt cán · Văn phòng, CNTT.',
    components: [
      {
        title: 'Cấu phần 1 – Tài chính & Kế toán (6 chuyên đề)',
        items: [
          'CĐ01: Pháp lý, cơ chế tự chủ NĐ 60/2021',
          'CĐ02: Lập dự toán, kiểm soát hồ sơ Kho bạc',
          'CĐ03: Chế độ kế toán TT 24/2024, lập báo cáo quyết toán',
          'CĐ04: Quản lý tài sản công, đấu thầu mua sắm',
          'CĐ05: Thuế, hóa đơn điện tử trong đơn vị sự nghiệp',
          'CĐ06: Quỹ phụ huynh (TT 55), tài trợ (TT 16), giải trình thanh kiểm tra',
        ],
      },
      {
        title: 'Cấu phần 2 – AI hành chính trường học (8 phần)',
        items: [
          'P01–P02: AI trong hành chính công và an toàn không gian số',
          'P03: Bảo mật, đạo đức sử dụng AI (Luật 91/2025/QH15)',
          'P04: Kỹ thuật Prompt CRAFT/RACE cho quản trị trường học',
          'P05–P06: Xử lý email, lịch họp, tra cứu nguồn tránh AI bịa đặt',
          'P07: Soạn thảo văn bản chuẩn thể thức NĐ 30/2020',
          'P08 & Thi tổng kết: Tổng hợp số liệu, báo cáo, trình bày slide BGH',
        ],
      },
    ],
    images: [
      {
        src: '/assets/quan-ly-tai-chinh-ke-toan-gd.webp',
        width: 336,
        height: 252,
        alt: 'Khóa quản lý tài chính, kế toán trong cơ sở giáo dục',
      },
      {
        src: '/assets/quan-tri-tai-chinh-lanh-dao.webp',
        width: 672,
        height: 504,
        alt: 'Khóa quản trị tài chính dành cho lãnh đạo nhà trường',
      },
    ],
    outcomes: [
      'Vững quy định NĐ 60, TT 24, Luật 91/2025/QH15',
      'Thành thạo Prompt CRAFT/RACE cho công việc điều hành',
      'Soạn văn bản đúng thể thức NĐ 30, nắm quy trình quyết toán chuẩn',
    ],
    commitments: [
      'Bàn giao tài khoản trong 01 ngày làm việc',
      'Cập nhật miễn phí khi đổi thông tư đối với đơn vị mua theo gói chương trình (mua lẻ riêng vui lòng liên hệ tư vấn)',
      'Hỗ trợ kỹ thuật 24/7 trong quá trình học',
      'Hợp đồng, hóa đơn VAT, biên bản nghiệm thu chuẩn Kho bạc',
    ],
    experts: 'Hội đồng 10 PGS/TS (5 khối Tài chính – Kế toán, 5 khối AI – CNTT).',
    pdfUrl: 'https://drive.google.com/file/d/1PPmM3LpNwo86Cq1Anpq1EHWW3nr9fOCm/view?usp=sharing',
  },
  'ai-ccvc': {
    id: 'ai-ccvc',
    eyebrow: 'Drawer 10.3 • Chương trình hành chính công (Nguồn: dxccvc.cls.vn)',
    title: 'Kỹ năng AI cho Công chức, Viên chức',
    summary:
      'Kiến thức nền và tư duy ứng dụng AI vào hành chính công; tối ưu xử lý văn bản, số liệu và thực thi công vụ đúng quy định.',
    purposeMeaning:
      'Trang bị nền tảng kiến thức và tư duy ứng dụng AI chuẩn mực theo Khung kỹ năng số cho khu vực công (NQ 57-NQ/TW, Luật KHCN&ĐMST 2025, Bình dân học vụ số) — giúp nâng cao năng suất xử lý công văn, tổng hợp báo cáo, tham mưu ra quyết định nhưng vẫn bảo đảm tính chính xác, bảo mật và trách nhiệm giải trình.',
    scale: '8 phần · 26 video · 8 bài kiểm tra phần + 1 thi cuối khóa · 50/50 lý thuyết & thực hành · Chuẩn SCORM/xAPI.',
    audience: 'Cán bộ, công chức, viên chức · Lãnh đạo, quản lý · Bộ phận CNTT, văn phòng, pháp chế, CCHC.',
    components: [
      {
        title: 'Nội dung 8 phần học thực chiến',
        items: [
          'Phần 1: AI và hành chính công (NQ 57-NQ/TW, Luật KHCN&ĐMST 2025, NĐ 179/2025, TT 23/2025)',
          'Phần 2: An toàn thông tin trên không gian số',
          'Phần 3: Bảo mật, đạo đức AI theo Luật 91/2025/QH15 (mô hình self-host và cloud)',
          'Phần 4: Kỹ thuật Prompt CRAFT/RACE kèm 15–20 prompt mẫu',
          'Phần 5: Tối ưu xử lý email, lịch công vụ',
          'Phần 6: Tìm kiếm, kiểm chứng nguồn và quản trị dữ liệu công vụ',
          'Phần 7: Soạn thảo văn bản hành chính đúng thể thức',
          'Phần 8: Tổng hợp báo cáo, kế hoạch, thuyết trình & Thi cuối khóa',
        ],
      },
    ],
    outcomes: [
      'Nắm chắc nền tảng kiến thức và hành lang pháp lý AI công vụ',
      'Nâng cao hiệu suất kỹ năng thực thi công vụ hàng ngày',
      'Tuân thủ đạo đức và trách nhiệm giải trình đối với kết quả do AI hỗ trợ',
    ],
    experts:
      '5 PGS/TS: PGS.TS Nguyễn Hà Nam (ĐHQG Hà Nội), TS. Nguyễn Hoài Nam (Cục KHCN&TT), TS. Ngô Thị Thu Trang (HV CNBCVT), TS. Nguyễn Ngọc Tú (ĐH Điện lực), TS. Phạm Anh Thư (HV CNBCVT).',
    pdfUrl: 'https://drive.google.com/file/d/1Eoa_9NVYvjHsk-hXwrbD4NZlxcvSY-Qo/view?usp=sharing',
    portalUrl: 'https://dxccvc.cls.vn/',
  },
};

export const journeyStages: JourneyStage[] = [
  {
    stage: 'Giai đoạn 1',
    title: 'Số hóa bài giảng',
    detail: 'Hỗ trợ giáo viên làm bài giảng E-Learning chuẩn SCORM.',
  },
  {
    stage: 'Giai đoạn 2',
    title: 'Tập huấn & khảo thí',
    detail:
      'Tập huấn công cụ số hóa học liệu và khảo thí cho Sở GD&ĐT, Phòng Văn hóa – Xã hội và nhà trường.',
  },
  {
    stage: 'Giai đoạn 3',
    title: 'Đào tạo AI',
    detail: 'Khóa AI cho giáo viên, Ban Giám hiệu, công chức, viên chức.',
  },
];

export const fieldEvents: FieldEventItem[] = [
  {
    id: 'hong-van-2026',
    dateLabel: '28/11/2026',
    location: 'UBND Xã Hồng Vân · Phòng Văn hóa – Xã hội',
    title: 'Xã Hồng Vân đẩy mạnh chuyển đổi số giáo dục – Giáo viên trải nghiệm Avina AI',
    summary:
      'UBND xã Hồng Vân tổ chức Hội nghị tập huấn về giải pháp khai thác học liệu số và thiết kế bài giảng điện tử ứng dụng AI, với sự tham dự của đại diện lãnh đạo địa phương, Phòng Văn hóa – Xã hội, cán bộ quản lý và giáo viên cốt cán các cơ sở giáo dục trên địa bàn.',
    highlights: [
      'Trang chiếu AI & Khung văn bản AI: hỗ trợ xây dựng nội dung, phát triển cấu trúc bài giảng và biên tập thông tin nhanh chóng.',
      'Sơ đồ tư duy AI & Biểu đồ AI: hệ thống hóa kiến thức, trực quan hóa nội dung giúp bài giảng dễ hiểu và dễ ghi nhớ.',
      'Câu hỏi AI & Trò chơi ô chữ AI: tạo câu hỏi đánh giá, hoạt động tương tác và trò chơi học tập tăng tính chủ động của học sinh.',
      'Âm thanh AI: chuyển đổi văn bản thành giọng nói phục vụ thuyết minh, lồng tiếng và thực hành trực tiếp trên Avina Authoring Tool.',
    ],
    closingNote:
      'Thông qua hoạt động tập huấn tại xã Hồng Vân, giáo viên được trực tiếp thao tác xây dựng học liệu số và trao đổi tình huống ứng dụng công nghệ sát thực tế giảng dạy.',
    images: [
      {
        src: '/assets/su-kien-hong-van-2026.webp',
        width: 1024,
        height: 551,
        alt: 'Báo cáo viên Nguyễn Phạm Việt Anh hướng dẫn thực hành Avina Authoring Tool và trợ lý AI tại hội nghị tập huấn xã Hồng Vân',
        objectPosition: 'object-center',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/19Bj1RYhf6/',
    postLabel: 'Xem bài viết trên Facebook',
  },
  {
    id: 'tien-thang-2026',
    dateLabel: '14/11/2026',
    location: 'UBND Xã Tiến Thắng · Phòng Văn hóa – Xã hội',
    title: 'Đồng hành cùng thầy cô xã Tiến Thắng ứng dụng công nghệ vào giảng dạy',
    summary:
      'Buổi gặp gỡ và chia sẻ trực tiếp cùng đội ngũ giáo viên xã Tiến Thắng, giúp thầy cô tiếp cận cách thiết kế bài giảng E-Learning hiện đại theo hướng dễ làm, sát thực tế đứng lớp.',
    highlights: [
      'Làm quen quy trình số hóa bài giảng từ giáo án sẵn có trên giao diện thân thiện.',
      'Thực hành tích hợp video, âm thanh, hình ảnh và các hoạt động tương tác, trò chơi học tập.',
      'Trải nghiệm trợ lý AI hỗ trợ lên ý tưởng, xây dựng nội dung bài giảng nhanh gọn hơn.',
    ],
    closingNote:
      'Công nghệ không thay thế vai trò của người giáo viên, mà tiếp thêm công cụ để mỗi tiết dạy trở nên sinh động và hiệu quả hơn.',
    images: [
      {
        src: '/assets/su-kien-tien-thang-2026.webp',
        width: 768,
        height: 1024,
        alt: 'Hội nghị tập huấn ứng dụng công nghệ số hóa bài giảng tại UBND xã Tiến Thắng ngày 14/11/2026',
        objectPosition: 'object-[center_45%]',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/1MNqrMXakU/',
    postLabel: 'Xem bài viết trên Facebook',
  },
  {
    id: 'bat-bat-2026',
    dateLabel: 'Năm 2026',
    location: 'UBND Xã Bất Bạt · Phòng Văn hóa – Xã hội',
    title: 'Đồng hành cùng đội ngũ giáo viên xã Bất Bạt trong hành trình chuyển đổi số',
    summary:
      'Chương trình tập huấn kết nối đại diện Phòng Văn hóa – Xã hội, Ban Giám hiệu, giáo viên cốt cán cùng thầy cô từ cả 3 cấp học (Mầm non, Tiểu học, THCS) để cùng tìm lời giải thiết thực cho việc xây dựng học liệu số.',
    highlights: [
      'Cùng các nhà trường trao đổi cách ứng dụng công nghệ phù hợp đặc thù từng cấp học.',
      'Hướng dẫn từng bước biến kiến thức chuyên môn thành học liệu và hoạt động học tập trực quan.',
      'Lan tỏa tinh thần chủ động cập nhật công cụ mới, nâng cao năng lực số trong sinh hoạt chuyên môn.',
    ],
    closingNote:
      'Mỗi buổi tập huấn là dịp lắng nghe thực tế từ cơ sở để cùng nhà trường tìm ra cách ứng dụng vừa sức và bền vững.',
    images: [
      {
        src: '/assets/su-kien-bat-bat-1-2026.webp',
        width: 1024,
        height: 576,
        alt: 'Tập thể cán bộ quản lý và giáo viên xã Bất Bạt tham gia tập huấn ứng dụng công nghệ số (ảnh 1)',
        objectPosition: 'object-center',
      },
      {
        src: '/assets/su-kien-bat-bat-2-2026.webp',
        width: 1024,
        height: 768,
        alt: 'Tập thể cán bộ quản lý và giáo viên xã Bất Bạt tham gia tập huấn ứng dụng công nghệ số (ảnh 2)',
        objectPosition: 'object-center',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/1E1uKEoAvq/',
    postLabel: 'Xem bài viết trên Facebook',
  },
  {
    id: 'yen-hoa-2026',
    dateLabel: 'Tháng 9/2026',
    location: 'UBND Phường Yên Hòa · Phòng Văn hóa – Xã hội',
    title: 'Từ ứng dụng AI đến thiết kế bài giảng số cùng giáo viên cốt cán phường Yên Hòa',
    summary:
      'Chương trình bồi dưỡng dành cho cán bộ quản lý và giáo viên cốt cán các trường trên địa bàn phường Yên Hòa, kết nối hai nội dung nối tiếp từ tư duy khai thác AI đến hiện thực hóa thành học liệu số.',
    highlights: [
      'Chặng 1: Khai thác AI nâng cao trong thiết kế hoạt động dạy học và hỗ trợ đánh giá cá nhân hóa.',
      'Chặng 2: Thực hành chuyển hóa nội dung sư phạm thành bài giảng tương tác có video, âm thanh và câu hỏi.',
      'Tập trung vào bài toán thực tế: hiểu công nghệ giải quyết được khâu nào trong công việc dạy học hằng ngày.',
    ],
    closingNote:
      'Ứng dụng công nghệ không chỉ là biết thêm một công cụ mới, mà là biết dùng đúng chỗ để nâng cao chất lượng giờ dạy.',
    images: [
      {
        src: '/assets/su-kien-yen-hoa-2026.webp',
        width: 1024,
        height: 768,
        alt: 'Khóa bồi dưỡng ứng dụng AI nâng cao và thiết kế bài giảng số tại phường Yên Hòa tháng 9/2026',
        objectPosition: 'object-center',
      },
    ],
    postUrl: 'https://www.facebook.com/share/p/1KybSZK5yZ/',
    postLabel: 'Xem bài viết trên Facebook',
  },
];

export const milestonePosts: MilestonePostItem[] = [
  {
    year: '2026',
    location: 'UBND Xã Ba Vì',
    title: 'Hội nghị giới thiệu và triển khai số hóa học liệu, ứng dụng AI trong giáo dục',
    detail:
      'Chia sẻ cùng lãnh đạo địa phương, cán bộ quản lý và giáo viên xã Ba Vì về phương pháp xây dựng học liệu số, tăng tính tương tác lớp học và từng bước hình thành đội ngũ nhà giáo vững năng lực số.',
    url: 'https://www.facebook.com/share/p/1EbKRFZ3BR/',
    sourceLabel: 'Nguồn: Bài viết Facebook',
  },
  {
    year: '2024',
    location: 'TP. Hà Nội',
    title: 'Demo giải pháp và trao đổi triển khai thực tế tại các đơn vị trường học Hà Nội',
    detail:
      'Giới thiệu mô hình số hóa bài giảng, khảo thí và bồi dưỡng giáo viên trực tiếp tại các nhà trường trên địa bàn Thủ đô.',
    url: 'https://www.facebook.com/share/p/18z9Yf4PsM/',
    sourceLabel: 'Nguồn: Bài viết Facebook',
  },
  {
    year: '2023',
    location: 'Sở GD&ĐT Vĩnh Phúc',
    title: 'Tập huấn phần mềm Tuyển sinh đầu cấp trực tuyến vào lớp 10 THPT',
    detail:
      'Đồng hành hướng dẫn quy trình vận hành hệ thống tuyển sinh trực tuyến năm học 2023–2024 cho cán bộ phụ trách công tác tuyển sinh.',
    url: 'https://vinhphuc.edu.vn/tin-tuc/tap-huan-vecong-tac-tuyen-sinh-truc-tuyen-vao-lop-10-thptnam-hoc-2023-2024-c16283-345483.aspx',
    sourceLabel: 'Nguồn: Cổng TT Sở GD&ĐT Vĩnh Phúc',
  },
  {
    year: '2023',
    location: 'Lai Châu',
    title: 'Tập huấn kỹ năng số hóa học liệu và thiết kế bài giảng điện tử tại Lai Châu',
    detail:
      'Hướng dẫn thực hành xây dựng bài giảng E-Learning tương tác phục vụ đổi mới phương pháp dạy học cho đội ngũ giáo viên địa phương.',
    url: 'http://laichau.edu.vn/pgdtplaichau/thong-tin/tin-chuyen-mon/tap-huan-phan-mem-soan-giang-avina.html',
    sourceLabel: 'Nguồn: Cổng TT Giáo dục Lai Châu',
  },
];

export const partnerOrganizations = [
  'Sở GD&ĐT',
  'Phòng Văn hóa – Xã hội (xã/phường)',
  'Trường phổ thông',
  'ĐH Giáo dục – ĐHQGHN',
  'PTIT',
  'ĐH Điện lực (hợp tác giảng viên)',
];

export const faqItems: FaqItem[] = [
  {
    question: 'Giá Avina và các chương trình tính thế nào?',
    answer:
      'Avina áp dụng theo giá niêm yết trên website của hãng (6.900.000đ/năm hoặc 22.000.000đ/vĩnh viễn). Nếu cần mức giá tốt và hỗ trợ trực tiếp cho từng giáo viên, nhà trường, Phòng Văn hóa – Xã hội (xã/phường) hoặc Sở GD&ĐT, hãy liên hệ Việt Anh để được giá siêu ưu đãi riêng.',
  },
  {
    question: 'Tôi có thể dùng thử trước không?',
    answer:
      'Có. Avina có bản dùng thử miễn phí, InTestAI có bản cài Windows, và có thể nhận demo LANTest, CLS qua Zalo.',
  },
  {
    question: 'Khóa AI cho công chức học ở đâu?',
    answer:
      'Học trực tuyến 24/7 tại dxccvc.cls.vn, có kiểm tra từng phần, thi cuối khóa và chứng nhận.',
  },
  {
    question: 'Nhà trường muốn triển khai đồng bộ thì làm thế nào?',
    answer:
      'Nhà trường có thể lựa chọn Gói Chuyển đổi số Trường học, sau đó liên hệ Việt Anh để được tư vấn và báo giá tốt cho từng đối tượng — đặc biệt nếu mua đồng bộ cho cả trường hoặc cả xã/phường sẽ có chính sách giá cực ưu đãi.',
  },
];

export const formRoleOptions = [
  'Công chức, viên chức',
  'Giáo viên/Tổ trưởng',
  'Ban Giám hiệu',
  'Kế toán/Thiết bị',
  'Khác',
];

export const formInterestOptions = [
  'Kỹ năng AI cho Công chức, Viên chức',
  'Gói Chuyển đổi số Trường học',
  'Lãnh đạo & Cốt cán trường học',
  'Khóa Khung năng lực số / AI theo Tỉnh/Thành',
  'Phần mềm Avina',
  'InTestAI + LANTest',
  'CLS LMS',
];
