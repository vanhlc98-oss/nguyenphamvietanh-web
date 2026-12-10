export interface ServiceDeliverable {
  lead: string;
  text: string;
}

export interface PrivateServiceItem {
  id: string;
  detailUrl: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  visualImage: string;
  visualAlt: string;
  floatingPrimaryBadge: string;
  floatingSecondaryBadge: string;
  visualAccent: 'cyan' | 'orange' | 'emerald' | 'indigo';
  deliverables: ServiceDeliverable[];
  targetGroup: string;
  pricingModel: string;
  zaloPreMessage: string;
}

export interface PrivateSampleLesson {
  id: string;
  title: string;
  subject: string;
  demoUrl: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  tagLabel: string;
  ctaLabel: string;
}

export interface ScopeRuleItem {
  lead: string;
  text: string;
}

export interface PrivateFaqItem {
  question: string;
  answer: string;
}

export const privateProfile = {
  name: 'Nguyễn Phạm Việt Anh',
  portraitUrl: '/assets/ca-nhan.webp',
  phoneRaw: '0364225665',
  phoneDisplay: '0364.225.665',
  zaloName: 'Việt Anh',
  zaloUrl: 'https://zalo.me/0364225665',
  email: 'vanhlc98@gmail.com',
  disclaimerBanner:
    'Dịch vụ cá nhân của Nguyễn Phạm Việt Anh — làm riêng theo đầu việc, không thuộc Hương Việt Group.',
  heroTitle:
    'Dịch Vụ Cá Nhân: Học Liệu Số A–Z, Hỗ Trợ Kế Toán, Tư Vấn AI & Thiết Kế Web / App Quản Lý',
  heroSubtitle:
    'Trang thông tin tách biệt hoàn toàn với Hương Việt Group, cung cấp 4 nhóm dịch vụ cá nhân theo đầu việc: Thiết kế bài giảng E-Learning A–Z (giọng đọc AI, SCORM/HTML5), Hỗ trợ Kế toán phần mềm QLTS theo Thông tư\u00A0141, Tư vấn & cài đặt gói AI công việc, và Thiết kế Landing Page, tên miền & ứng dụng quản lý công việc – hàng hóa – đơn hàng.',
};

export const privateServices: PrivateServiceItem[] = [
  {
    id: 'hoc-lieu-a-z',
    detailUrl: '/bai-giang-dien-tu/',
    badge: 'Dịch vụ #1 • Dành cho Giáo viên',
    title: 'Hỗ Trợ Thiết Kế Học Liệu Số Trọn Gói Từ A–Z',
    subtitle: 'Kịch bản sư phạm • AI nhân bản giọng giáo viên • Đóng gói SCORM / HTML5',
    description:
      'Đồng hành biến giáo án Word/PowerPoint sẵn có thành bài giảng E-Learning tương tác hoàn chỉnh, tiết kiệm thời gian xử lý kỹ thuật.',
    visualImage: '/assets/screen-avina.webp',
    visualAlt:
      'Mockup giao diện slide bài giảng E-learning Avina tích hợp giọng đọc AI và chuẩn SCORM HTML5',
    floatingPrimaryBadge: 'SCORM / HTML5',
    floatingSecondaryBadge: 'Giọng đọc AI',
    visualAccent: 'cyan',
    deliverables: [
      {
        lead: 'Kịch bản sư phạm',
        text: 'Xây dựng mạch bài giảng hoàn chỉnh từ file Word / PowerPoint sẵn có.',
      },
      {
        lead: 'AI nhân bản giọng nói',
        text: 'Tạo giọng đọc truyền cảm từ chính giọng thật của giáo viên.',
      },
      {
        lead: 'Tương tác & Mini-game',
        text: 'Thiết kế hiệu ứng trực quan, câu hỏi và trò chơi ôn tập sinh động.',
      },
      {
        lead: 'Đóng gói đa nền tảng',
        text: 'Xuất chuẩn SCORM / HTML5 nộp dự thi hoặc đưa lên LMS và website.',
      },
    ],
    targetGroup: 'Giáo viên các cấp (Mầm non – THPT), Giảng viên',
    pricingModel: 'Thỏa thuận theo độ dài bài & mức tương tác (Báo giá trước khi làm)',
    zaloPreMessage:
      'Chào Việt Anh, mình muốn trao đổi về dịch vụ cá nhân hỗ trợ làm bài giảng học liệu số A-Z.',
  },
  {
    id: 'ke-toan-qlts',
    detailUrl: '/ke-toan-qlts/',
    badge: 'Dịch vụ #2 • Chỉ hỗ trợ cho Kế toán',
    title: 'Hỗ Trợ Trọn Gói Phần Mềm & Hồ Sơ Tài Sản Công Cho Kế Toán',
    subtitle: 'MISA QLTS, Mimosa, Toàn Cầu, QLTS địa phương & Tổng kiểm kê',
    description:
      'Kế toán chỉ cần nhắn gửi phát sinh — mình trực tiếp thao tác trọn bộ trên phần mềm từ ghi tăng/giảm, tính hao mòn TT 141, phân tích đến soạn tờ trình, kế hoạch và xuất đủ báo cáo kỳ.',
    visualImage: '/assets/mockup-qlts-ke-toan.webp',
    visualAlt:
      'Mockup giao diện bảng biểu phần mềm quản lý tài sản công và tài chính kế toán chuẩn Thông tư 141',
    floatingPrimaryBadge: 'Chuẩn Thông tư 141',
    floatingSecondaryBadge: 'Đa phần mềm QLTS',
    visualAccent: 'orange',
    deliverables: [
      {
        lead: 'Thao tác trọn phần mềm',
        text: 'Xử lý ghi tăng, ghi giảm, thanh lý, điều chuyển trên MISA QLTS, Mimosa, Toàn Cầu, QLTS địa phương.',
      },
      {
        lead: 'Hao mòn & Phân tích TT 141',
        text: 'Kiểm tra nguyên giá, tỷ lệ hao mòn, đối chiếu chênh lệch và phân tích biến động số liệu.',
      },
      {
        lead: 'Tờ trình, Kế hoạch & Báo cáo',
        text: 'Soạn tờ trình mua sắm/thanh lý, kế hoạch kiểm kê và kết xuất trọn bộ báo cáo để Kế toán soát trình ký.',
      },
      {
        lead: 'Phối hợp nhẹ nhàng',
        text: 'Nhắn việc phát sinh qua Zalo trong năm hoặc kèm 1-1 qua UltraViewer — đến kỳ là có sẵn hồ sơ.',
      },
    ],
    targetGroup: 'Kế toán Trường học & Đơn vị Hành chính Sự nghiệp',
    pricingModel: 'Thỏa thuận theo đầu việc / khối lượng dữ liệu hoặc phiên từ xa',
    zaloPreMessage:
      'Chào Việt Anh, mình là Kế toán muốn nhờ hỗ trợ phần mềm QLTS / kiểm tra hao mòn Thông tư 141.',
  },
  {
    id: 'tu-van-goi-ai',
    detailUrl: '/tu-van-ai/',
    badge: 'Dịch vụ #3 • Tư vấn & Cài đặt AI',
    title: 'Tư Vấn Công Cụ & Hỗ Trợ Cài Đặt AI Phục Vụ Công Việc',
    subtitle: 'Chọn đúng AI theo nhu cầu • Tối ưu chi phí • Prompt thực chiến',
    description:
      'Giúp giáo viên và cán bộ chọn đúng công cụ AI phù hợp đầu việc hằng ngày, tránh mua gói thừa gây tốn kém.',
    visualImage: '/assets/mockup-ai-workflow.webp',
    visualAlt:
      'Giao diện minh họa quy trình tự động hóa AI, khung nhập prompt và trợ lý tạo đề, soạn giáo án',
    floatingPrimaryBadge: 'Prompt & Trợ lý AI',
    floatingSecondaryBadge: 'Tối ưu chi phí',
    visualAccent: 'emerald',
    deliverables: [
      {
        lead: 'Khảo sát đầu việc',
        text: 'Gợi ý đúng AI cho soạn giáo án, tạo đề, báo cáo, ảnh và giọng đọc.',
      },
      {
        lead: 'So sánh gói tối ưu',
        text: 'Tư vấn rõ nên dùng bản miễn phí hay nâng cấp ChatGPT, Gemini, Claude.',
      },
      {
        lead: 'Cài đặt & kích hoạt',
        text: 'Hỗ trợ đăng ký, thiết lập công cụ và gói AI hoạt động ổn định.',
      },
      {
        lead: 'Hướng dẫn Prompt chuẩn',
        text: 'Kèm cách viết câu lệnh thực tế và lưu ý an toàn, bảo mật dữ liệu.',
      },
    ],
    targetGroup: 'Giáo viên, Học viên, Cán bộ văn phòng & Người mới dùng AI',
    pricingModel: 'Tư vấn định hướng qua Zalo; báo rõ phí cài đặt / gói AI trước khi làm',
    zaloPreMessage:
      'Chào Việt Anh, mình muốn nhờ tư vấn chọn công cụ AI phù hợp công việc và hỗ trợ gói AI.',
  },
  {
    id: 'thiet-ke-web-app-quan-ly',
    detailUrl: '/thiet-ke-web/',
    badge: 'Dịch vụ #4 • Web, App & Quản lý',
    title: 'Thiết Kế Landing Page, Tư Vấn Tạo Phần Mềm & Ứng Dụng Quản Lý',
    subtitle: 'Tên miền (Domain) • Landing Page chuẩn SEO • Web App Quản lý công việc',
    description:
      'Xây dựng Landing Page gắn tên miền riêng và thiết kế ứng dụng quản lý công việc, hàng hóa, đơn hàng may đo sát quy trình thực tế.',
    visualImage: '/assets/mockup-web-app-dashboard.webp',
    visualAlt:
      'Mockup giao diện Landing Page và ứng dụng Dashboard quản lý công việc, đơn hàng tương thích máy tính và điện thoại',
    floatingPrimaryBadge: 'Dashboard & Mobile',
    floatingSecondaryBadge: 'Domain + SSL',
    visualAccent: 'indigo',
    deliverables: [
      {
        lead: 'Tên miền & Hạ tầng',
        text: 'Tư vấn chọn Domain dễ nhớ, cấu hình DNS, bảo mật SSL và chạy ổn định.',
      },
      {
        lead: 'Landing Page chuẩn SEO',
        text: 'Giao diện hiện đại cho cá nhân, khóa học, bán hàng — tải nhanh mọi màn hình.',
      },
      {
        lead: 'Ứng dụng theo yêu cầu',
        text: 'Tạo Web App, số hóa biểu mẫu, tiện ích tra cứu và tự động hóa tác vụ.',
      },
      {
        lead: 'Hệ thống quản lý gọn nhẹ',
        text: 'Theo dõi tiến độ công việc, tồn kho, đơn hàng và doanh thu trực quan.',
      },
    ],
    targetGroup: 'Cá nhân, Giáo viên, Chủ cửa hàng & Đội nhóm cần Web/App riêng',
    pricingModel: 'Trọn gói theo giao diện Landing Page hoặc tính năng ứng dụng (Báo giá trước)',
    zaloPreMessage:
      'Chào Việt Anh, mình muốn trao đổi về dịch vụ thiết kế Landing Page, tư vấn tên miền / thiết kế ứng dụng và hệ thống quản lý công việc, hàng hóa, đơn hàng.',
  },
];

export const privateSampleLessons: PrivateSampleLesson[] = [
  {
    id: 'toan-4-bai-48',
    title: 'Toán 4 – Bài 48: Luyện tập chung (Tiết 3)',
    subject: 'Bài giảng tương tác tích hợp giọng đọc AI & trò chơi Rung Chuông Vàng',
    demoUrl: 'https://glittering-baklava-809f2c.netlify.app/',
    thumbnailUrl: '/assets/demo-toan-4.webp',
    thumbnailAlt: 'Ảnh chụp giao diện thật bài giảng tương tác HTML5 Toán lớp 4 Bài 48 Luyện tập chung',
    tagLabel: 'Bản Demo Tương Tác HTML5',
    ctaLabel: 'Trải nghiệm bài giảng',
  },
  {
    id: 'tieng-viet-4-dong-tu',
    title: 'Tiếng Việt 4 – Luyện tập về động từ',
    subject: 'Học liệu luyện tập trực tuyến sinh động, chạy mượt trên máy tính & điện thoại',
    demoUrl: 'https://verdant-sherbet-0fd664.netlify.app/',
    thumbnailUrl: '/assets/demo-tieng-viet-4.webp',
    thumbnailAlt: 'Ảnh chụp giao diện thật bài học và luyện tập trực tuyến Tiếng Việt 4 Luyện tập về động từ',
    tagLabel: 'Đề Thi & Luyện Tập Trực Tuyến',
    ctaLabel: 'Mở bài luyện tập',
  },
];

export const scopeBoundaries: {
  willDo: ScopeRuleItem[];
  willNotDo: ScopeRuleItem[];
  securityCommitments: ScopeRuleItem[];
} = {
  willDo: [
    {
      lead: 'Học liệu số A–Z',
      text: 'Lên kịch bản, lồng giọng đọc AI từ mẫu giáo viên gửi và đóng gói SCORM / HTML5.',
    },
    {
      lead: 'Kế toán & QLTS (TT\u00A0141)',
      text: 'Rà soát nguyên giá, tỷ lệ hao mòn trên MISA, Toàn Cầu, QLTS địa phương & Tổng kiểm kê.',
    },
    {
      lead: 'Hỗ trợ từ xa linh hoạt',
      text: 'Kèm 1-1 qua UltraViewer/Zalo hoặc đăng nhập tài khoản xử lý số liệu và xuất báo cáo chuẩn.',
    },
    {
      lead: 'AI & Web/App quản lý',
      text: 'Tư vấn gói AI tối ưu chi phí; thiết kế Landing Page, tên miền và ứng dụng quản lý riêng.',
    },
  ],
  willNotDo: [
    {
      lead: 'Không xuất hóa đơn VAT công ty',
      text: 'Đây là dịch vụ cá nhân thỏa thuận theo đầu việc, không ký hợp đồng pháp nhân doanh nghiệp.',
    },
    {
      lead: 'Không ký duyệt thay đơn vị',
      text: 'Không chịu trách nhiệm pháp lý hay xác nhận thay chứng từ, báo cáo tài chính kế toán.',
    },
    {
      lead: 'Không can thiệp phần mềm gốc',
      text: 'Không bẻ khóa hay chỉnh sửa mã nguồn phần mềm thương mại bên thứ ba (MISA, Toàn Cầu...).',
    },
    {
      lead: 'Không dùng sai mục đích & ép mua',
      text: 'Giọng nói AI chỉ dùng đúng bài đặt hàng; không tư vấn mua gói AI thừa nhu cầu thực tế.',
    },
  ],
  securityCommitments: [
    {
      lead: 'Sử dụng đúng phiên việc',
      text: 'Tài khoản phần mềm, tên miền, dữ liệu hàng hóa, sổ tài sản và mẫu giọng chỉ dùng để xử lý đơn.',
    },
    {
      lead: 'Không chia sẻ bên thứ ba',
      text: 'Tuyệt đối không sao chép, phát tán dữ liệu; khách chủ động đổi mật khẩu sau khi nghiệm thu.',
    },
    {
      lead: 'Xóa sạch dữ liệu tạm',
      text: 'Gỡ toàn bộ file sao lưu, giáo án và mẫu giọng nói khỏi máy cá nhân ngay khi bàn giao xong.',
    },
  ],
};

export const privateWorkflow = [
  {
    step: 'Bước 01',
    title: 'Tiếp nhận & Trao đổi đầu việc',
    detail:
      'Nhắn Zalo 0364.225.665 hoặc gửi form mô tả bài giảng / phần mềm QLTS / gói AI / yêu cầu thiết kế Landing Page, tên miền, ứng dụng quản lý công việc, hàng hóa, đơn hàng.',
  },
  {
    step: 'Bước 02',
    title: 'Thống nhất phạm vi & Phí công',
    detail:
      'Báo rõ những việc sẽ làm, hình thức thực hiện, bản phác thảo tính năng/giao diện, thời gian bàn giao và mức phí trọn gói trước khi bắt đầu.',
  },
  {
    step: 'Bước 03',
    title: 'Thực hiện & Gửi xem trước',
    detail:
      'Thiết kế bài giảng, Landing Page, ứng dụng quản lý (gửi bản chạy thử để góp ý) hoặc kết nối hệ thống phần mềm để rà soát và xử lý số liệu.',
  },
  {
    step: 'Bước 04',
    title: 'Bàn giao & Xóa dữ liệu tạm',
    detail:
      'Bàn giao file SCORM/HTML5, bàn giao tên miền & mã nguồn Landing Page / hệ thống quản lý hoặc xuất bộ báo cáo chuẩn trên phần mềm QLTS và xóa dữ liệu lưu tạm.',
  },
];

export const privateFaqItems: PrivateFaqItem[] = [
  {
    question: 'Dịch vụ cá nhân trên trang này có thuộc Công ty / Tập đoàn Hương Việt không?',
    answer:
      'Không. Đây là dịch vụ cá nhân làm riêng của Nguyễn Phạm Việt Anh theo từng đầu việc cụ thể, tách biệt hoàn toàn về phạm vi công việc, trách nhiệm và cách tính phí so với các sản phẩm, khóa học có hợp đồng/hóa đơn VAT của Hương Việt Group.',
  },
  {
    question: 'Khi làm bài giảng E-Learning A–Z, AI nhân bản giọng nói giáo viên thực hiện như thế nào?',
    answer:
      'Thầy cô chỉ cần gửi một đoạn ghi âm ngắn (khoảng 30–60 giây đọc rõ ràng bằng điện thoại trong phòng yên tĩnh). Tôi sẽ xử lý lọc tạp âm, tạo giọng đọc AI giữ đúng chất giọng của thầy cô và lồng khớp vào từng slide bài giảng. Mẫu giọng nói chỉ dùng cho đúng bài giảng đó và được xóa sau khi bàn giao.',
  },
  {
    question: 'Kế toán cần hỗ trợ kiểm tra phần mềm QLTS & Thông tư 141 thì làm việc từ xa ra sao?',
    answer:
      'Có 2 cách linh hoạt: (1) Kế toán mở UltraViewer / TeamViewer để tôi cùng thao tác hướng dẫn trực tiếp 1-1; hoặc (2) Kế toán chỉ cần cung cấp tài khoản đăng nhập phần mềm (MISA QLTS, Toàn Cầu, QLTS địa phương, Tổng kiểm kê...), tôi sẽ trực tiếp vào hệ thống xử lý số liệu, kiểm tra hao mòn theo Thông tư\u00A0141 và xuất bộ báo cáo chuẩn theo yêu cầu.',
  },
  {
    question: 'Chưa biết dùng AI nào cho công việc hoặc nên mua gói AI nào thì được hỗ trợ ra sao?',
    answer:
      'Bạn chỉ cần nhắn Zalo mô tả công việc hằng ngày (soạn giáo án, làm slide, viết báo cáo, xử lý văn bản hay tạo ảnh/video). Mình sẽ tư vấn rõ nên dùng công cụ nào, phân tích xem bản miễn phí đã đủ chưa hay nên chọn gói trả phí nào tiết kiệm nhất, và hỗ trợ cài đặt/gói AI nếu bạn có nhu cầu.',
  },
  {
    question:
      'Dịch vụ thiết kế Landing Page, tư vấn tên miền và thiết kế ứng dụng quản lý công việc, hàng hóa, đơn hàng triển khai như thế nào?',
    answer:
      'Mình hỗ trợ trọn gói từ khâu tư vấn chọn tên miền (domain) phù hợp, thiết kế giao diện Landing Page chuẩn SEO đến xây dựng các ứng dụng web phục vụ công việc hoặc hệ thống quản lý công việc, quản lý hàng hóa – tồn kho, theo dõi đơn hàng theo đúng quy trình thực tế của bạn. Hệ thống chạy mượt trên cả điện thoại và máy tính, dễ sử dụng và bàn giao đầy đủ quyền quản trị.',
  },
  {
    question: 'Mức phí công dịch vụ được tính như thế nào?',
    answer:
      'Mức phí được tính linh hoạt theo từng đầu việc thực tế (số lượng slide bài giảng, khối lượng tài sản/báo cáo kế toán, gói AI hoặc độ phức tạp của Landing Page / ứng dụng quản lý công việc, hàng hóa, đơn hàng) và luôn thống nhất rõ ràng trước khi thực hiện.',
  },
];
