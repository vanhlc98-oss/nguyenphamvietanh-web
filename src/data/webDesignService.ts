export type WebRoleId =
  | 'giao-vien'
  | 'cong-chuc'
  | 'doanh-nhan'
  | 'ho-kinh-doanh'
  | 'app-quan-ly'
  | 'dao-tao-su-kien';

export interface LiveMiniDemoCard {
  tag: string;
  title: string;
  meta: string;
  priceOrMetric?: string;
}

export interface LiveMiniDemoConfig {
  siteBrand: string;
  siteSubBrand: string;
  demoDomain: string;
  heroBadge: string;
  heroTitle: string;
  heroDesc: string;
  primaryCta: string;
  secondaryCta: string;
  stats: { value: string; label: string }[];
  sectionHeading: string;
  cards: LiveMiniDemoCard[];
  floatingBadges: [string, string, string];
  gradientHeader: string;
}

export interface WebRoleProfile {
  id: WebRoleId;
  orderNumber: string;
  shortName: string;
  modelTitle: string;
  name: string;
  badge: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  accent: 'cyan' | 'indigo' | 'navy' | 'orange' | 'emerald' | 'violet';
  suggestedExtensions: { ext: string; note: string }[];
  sampleSlugPlaceholder: string;
  recommendedFeatures: string[];
  sectionsIncluded: string[];
  designDepthNotes: string[];
  turnaround: string;
  pricingNote: string;
  defaultInterest: string;
  liveDemo: LiveMiniDemoConfig;
}

export const WEB_ROLE_PROFILES: WebRoleProfile[] = [
  {
    id: 'giao-vien',
    orderNumber: '01',
    shortName: 'Giáo viên',
    modelTitle: 'Web Giáo Viên & Học Liệu Số',
    name: 'Giáo viên / Giảng viên',
    badge: 'Học liệu số & Lớp học',
    headline: 'Hồ sơ giảng dạy, kho bài giảng tương tác & nhận đăng ký lớp',
    summary:
      'Phụ huynh – học sinh mở 1 đường link là xem ngay kinh nghiệm đứng lớp, chơi thử bài giảng E-Learning và đặt lịch ôn tập qua Zalo.',
    image: '/assets/services/web-3d-giao-vien.jpg',
    imageAlt: 'Mô phỏng 3D website hồ sơ giáo viên và kho bài giảng điện tử trên laptop và điện thoại',
    accent: 'cyan',
    suggestedExtensions: [
      { ext: '.io.vn', note: 'Hiện đại, phù hợp giáo viên gắn công nghệ & học liệu số' },
      { ext: '.id.vn', note: 'Tên miền cá nhân Việt Nam, chi phí tối ưu theo năm' },
      { ext: '.vn', note: 'Uy tín cao cho lớp bồi dưỡng hoặc trang chuyên đề dài hạn' },
    ],
    sampleSlugPlaceholder: 'cohuongdaytoan hoặc thayminhly',
    recommendedFeatures: [
      'Trang giới thiệu kinh nghiệm giảng dạy, thành tích & môn phụ trách',
      'Khu vực nhúng trực tiếp bài giảng SCORM / HTML5, phiếu bài tập PDF tải nhanh',
      'Lịch lớp học / Lịch ôn tập & nút nhắn Zalo phụ huynh 1 chạm',
      'Form đăng ký học / nhận đề cương tự động đổ về Google Sheet',
    ],
    sectionsIncluded: [
      'Header chân dung giáo viên & môn phụ trách',
      'Hero hồ sơ năng lực + 2 nút Đăng ký & Zalo',
      'Kho bài giảng mẫu / Đề cương tải về',
      'Thành tích học sinh & Hình ảnh lớp học',
      'Form đăng ký lớp tự động lưu Google Sheet',
    ],
    designDepthNotes: [
      'Tông sáng dễ đọc, chữ to rõ cho cả phụ huynh xem trên điện thoại trong Zalo',
      'Tích hợp trình mở bài giảng HTML5/PDF mượt mà không cần tải app ngoài',
      'Bố cục giữ đúng nét sư phạm chuẩn mực nhưng vẫn sinh động, hiện đại',
    ],
    turnaround: '3 – 5 ngày hoàn thiện bản chạy thử',
    pricingNote: 'Gọn nhẹ theo nhu cầu Landing Page cá nhân hoặc kèm kho học liệu',
    defaultInterest: 'Thiết kế Web Giáo viên & Kho học liệu số',
    liveDemo: {
      siteBrand: 'Cô Minh Hương · Toán THCS',
      siteSubBrand: 'Học liệu số & Ôn thi vào 10',
      demoDomain: 'cominhhuongtoan.io.vn',
      heroBadge: '12+ năm giảng dạy · Giáo viên giỏi cấp Thành phố',
      heroTitle: 'Học Toán tư duy trực quan cùng kho bài giảng số tương tác',
      heroDesc:
        'Tổng hợp lộ trình ôn thi lớp 6–9, phiếu bài tập phân hóa và bài giảng HTML5 giúp học sinh tự ôn ngay tại nhà.',
      primaryCta: 'Đăng ký lớp ôn tập',
      secondaryCta: 'Mở kho đề miễn phí',
      stats: [
        { value: '12+ năm', label: 'Kinh nghiệm giảng dạy' },
        { value: '45+ bài', label: 'Học liệu tương tác' },
        { value: '96%', label: 'Học sinh đỗ NV1' },
      ],
      sectionHeading: 'Kho bài giảng & Lộ trình tiêu biểu',
      cards: [
        {
          tag: 'HTML5 Tương tác',
          title: 'Chuyên đề Hình học không gian lớp 9',
          meta: 'Có giọng đọc hướng dẫn + 15 câu trắc nghiệm',
          priceOrMetric: 'Xem thử ngay',
        },
        {
          tag: 'Lớp Online / Trực tiếp',
          title: 'Luyện đề cấp tốc vào lớp 10 (Nhóm nhỏ)',
          meta: '2 buổi/tuần · Có chấm chữa từng bài',
          priceOrMetric: 'Còn 4 chỗ',
        },
        {
          tag: 'Tài liệu PDF',
          title: 'Bộ 30 đề kiểm tra giữa kỳ có đáp án chi tiết',
          meta: 'Tải miễn phí dành cho phụ huynh & học sinh',
          priceOrMetric: 'Miễn phí',
        },
      ],
      floatingBadges: ['SCORM / HTML5', 'Đăng ký về Sheet', 'Chuẩn Zalo Mobile'],
      gradientHeader: 'from-[#0F2A4A] via-cyan-800 to-sky-700',
    },
  },
  {
    id: 'cong-chuc',
    orderNumber: '02',
    shortName: 'Công chức',
    modelTitle: 'Web Công Chức & Chuyên Gia',
    name: 'Công chức / Viên chức / Chuyên gia',
    badge: 'Thương hiệu & Cố vấn',
    headline: 'Hồ sơ năng lực, nhật ký hoạt động & kho tài liệu chuyên môn',
    summary:
      'Chuẩn mực, tách bạch rạch ròi giữa công tác cơ quan và chia sẻ cá nhân — tạo độ tin cậy tức thì khi gửi link trong các hội nghị, tập huấn.',
    image: '/assets/services/web-3d-cong-chuc.jpg',
    imageAlt: 'Mô phỏng 3D trang thương hiệu chuyên gia và cố vấn trên trình duyệt và máy tính bảng',
    accent: 'indigo',
    suggestedExtensions: [
      { ext: '.io.vn', note: 'Đuôi tên miền số chuyên nghiệp (như nguyenphamvietanh.io.vn)' },
      { ext: '.id.vn', note: 'Gắn chính danh họ tên cá nhân tại Việt Nam' },
      { ext: '.vn', note: 'Khẳng định độ tin cậy & bảo vệ thương hiệu dài hạn' },
    ],
    sampleSlugPlaceholder: 'nguyenphamvietanh hoặc tranminhduc',
    recommendedFeatures: [
      'Bố cục rõ ràng lịch sử triển khai, đơn vị đồng hành & ảnh sự kiện thực tế',
      'Tích hợp Kho tài liệu / Kho Prompt / Công cụ tra cứu nhanh (nếu cần)',
      'Mục tin tức hoạt động có trang /admin ẩn để tự cập nhật bài mới',
      'Form tiếp nhận yêu cầu phối hợp đổ trực tiếp về Google Sheet & Email',
    ],
    sectionsIncluded: [
      'Hero hồ sơ năng lực + 4 chỉ số kinh nghiệm',
      'Danh mục chương trình / Chuyên đề triển khai',
      'Nhật ký hoạt động cơ sở & Thư viện ảnh',
      'Kho tài liệu / Sổ tay tra cứu nhanh',
      'Form liên hệ phối hợp & Zalo 1 chạm',
    ],
    designDepthNotes: [
      'Ngôn ngữ thiết kế điềm đạm, tin cậy cao (Navy – Trắng – Cyan) phù hợp môi trường công vụ',
      'Phân tách rõ khối công tác và khối tài nguyên chia sẻ cộng đồng',
      'Tối ưu thẻ Open Graph để khi dán link vào nhóm Zalo cơ quan hiện ảnh bìa chuẩn đẹp',
    ],
    turnaround: '4 – 6 ngày hoàn thiện toàn trang',
    pricingNote: 'Thỏa thuận theo số trang con (Trang chủ, Kho tài liệu, Trang phụ)',
    defaultInterest: 'Thiết kế Web Công chức / Chuyên gia thương hiệu cá nhân',
    liveDemo: {
      siteBrand: 'ThS. Trần Minh Đức',
      siteSubBrand: 'Chuyên gia Cải cách Hành chính & CĐS',
      demoDomain: 'tranminhduc.io.vn',
      heroBadge: 'Báo cáo viên tập huấn · 20+ đơn vị đồng hành',
      heroTitle: 'Tư vấn quy trình số hóa văn thư & ứng dụng AI an toàn trong công vụ',
      heroDesc:
        'Chia sẻ sổ tay thực hành Nghị định 30, mẫu quy trình xử lý hồ sơ và nhận đặt lịch báo cáo chuyên đề cho các cơ quan, trường học.',
      primaryCta: 'Đặt lịch phối hợp tập huấn',
      secondaryCta: 'Tải Sổ tay tài liệu',
      stats: [
        { value: '20+ đơn vị', label: 'Đã tập huấn trực tiếp' },
        { value: '1.500+', label: 'Cán bộ tham dự' },
        { value: '50 mẫu', label: 'Prompt & Biểu mẫu' },
      ],
      sectionHeading: 'Chuyên đề & Hoạt động tiêu biểu',
      cards: [
        {
          tag: 'Chuyên đề 01',
          title: 'Ứng dụng AI tóm tắt văn bản & dự thảo báo cáo chuẩn NĐ 30',
          meta: 'Thời lượng 1 buổi thực hành trực tiếp',
          priceOrMetric: 'Có tài liệu kèm',
        },
        {
          tag: 'Kho tài nguyên',
          title: 'Bộ câu lệnh Prompt công vụ đã ẩn danh mẫu',
          meta: 'Tra cứu trực tuyến & sao chép 1 chạm',
          priceOrMetric: 'Mở miễn phí',
        },
        {
          tag: 'Tin hoạt động',
          title: 'Tập huấn kỹ năng số cho cán bộ khối UBND xã/phường',
          meta: 'Cập nhật ảnh & báo cáo thực tế',
          priceOrMetric: 'Tháng 11/2026',
        },
      ],
      floatingBadges: ['Chuẩn Open Graph Zalo', 'Trang /admin tự đăng tin', 'Bảo mật SSL HTTPS'],
      gradientHeader: 'from-[#0F2A4A] via-indigo-900 to-slate-900',
    },
  },
  {
    id: 'doanh-nhan',
    orderNumber: '03',
    shortName: 'Doanh nhân',
    modelTitle: 'Landing Page Doanh Nhân & Công Ty',
    name: 'Doanh nhân / Doanh nghiệp nhỏ',
    badge: 'Chuyển đổi khách hàng',
    headline: 'Landing Page dịch vụ chuẩn SEO, đo hiệu quả & thu khách tự động',
    summary:
      'Mạch nội dung thuyết phục theo phễu bán hàng: nỗi đau khách hàng → giải pháp → dự án thật → bảng gói → form báo giá đổ thẳng về đội sale.',
    image: '/assets/services/web-3d-doanh-nhan.jpg',
    imageAlt: 'Mô phỏng 3D landing page doanh nghiệp và biểu đồ tăng trưởng chuyển đổi',
    accent: 'navy',
    suggestedExtensions: [
      { ext: '.vn', note: 'Khuyên dùng hàng đầu cho công ty tại Việt Nam, tăng độ tin cậy ký hợp đồng' },
      { ext: '.com', note: 'Quen thuộc với mọi khách hàng, dễ đọc khi gọi điện' },
      { ext: '.com.vn', note: 'Đuôi thương mại truyền thống cho doanh nghiệp' },
    ],
    sampleSlugPlaceholder: 'noithatanphat hoặc giaiphapminhkhang',
    recommendedFeatures: [
      'Thiết kế Landing Page dài chuẩn phễu bán hàng hoặc Website công ty 4–6 mục',
      'Tích hợp Google Analytics 4 / Pixel đo lượt xem & nút bấm Zalo',
      'Form báo giá tự động đổ về Google Sheet để đội sale chăm sóc tức thì',
      'Tối ưu tốc độ tải nhanh dưới 2 giây trên 4G & chuẩn SEO Google',
    ],
    sectionsIncluded: [
      'Hero định vị giá trị & Ưu thế cạnh tranh',
      'Danh mục sản phẩm / Dịch vụ cốt lõi',
      'Dự án đã triển khai & Số liệu thực tế',
      'Bảng gói dịch vụ & Câu hỏi thường gặp',
      'Form nhận báo giá tự động về Google Sheet',
    ],
    designDepthNotes: [
      'Đặt điểm neo CTA hợp lý ở mỗi cuộn màn hình giúp tăng tỷ lệ khách để lại số điện thoại',
      'Cấu trúc thẻ Heading H1–H3 & JSON-LD chuẩn SEO sẵn sàng lên top Google',
      'Hỗ trợ gắn mã đo lường chạy quảng cáo Facebook / Google / Zalo Ads',
    ],
    turnaround: '5 – 7 ngày (kèm chạy thử & chỉnh sửa theo góp ý)',
    pricingNote: 'Báo trọn gói theo số lượng trang và tích hợp CRM/Sheet',
    defaultInterest: 'Thiết kế Landing Page Doanh nhân & Công ty chuẩn chuyển đổi',
    liveDemo: {
      siteBrand: 'An Phát Interior & Build',
      siteSubBrand: 'Thiết kế – Thi công Nội thất Trọn gói',
      demoDomain: 'noithatanphat.vn',
      heroBadge: 'Bảo hành 5 năm · Báo giá minh bạch không phát sinh',
      heroTitle: 'Thiết kế & thi công nội thất căn hộ chuẩn bản vẽ 3D trong 25 ngày',
      heroDesc:
        'Xưởng sản xuất trực tiếp tối ưu 20% chi phí, miễn phí khảo sát đo đạc và dựng phối cảnh sơ bộ cho khách đặt lịch trong tháng.',
      primaryCta: 'Nhận dự toán miễn phí',
      secondaryCta: 'Xem 40+ công trình thật',
      stats: [
        { value: '180+', label: 'Căn hộ đã bàn giao' },
        { value: '25 ngày', label: 'Cam kết tiến độ' },
        { value: '-20%', label: 'Giá trực tiếp tại xưởng' },
      ],
      sectionHeading: 'Các gói thi công được chọn nhiều nhất',
      cards: [
        {
          tag: 'Phổ biến nhất',
          title: 'Gói Căn hộ 2PN Phong cách Hiện đại',
          meta: 'Gỗ An Cường chống ẩm · Phụ kiện giảm chấn',
          priceOrMetric: 'Từ 135 triệu',
        },
        {
          tag: 'Cao cấp',
          title: 'Gói Nhà phố / Biệt thự Luxury',
          meta: 'Kèm giám sát kỹ thuật 1-1 xuyên suốt',
          priceOrMetric: 'Báo theo m²',
        },
        {
          tag: 'Văn phòng',
          title: 'Thi công Văn phòng & Showroom',
          meta: 'Tối ưu ánh sáng & nhận diện thương hiệu',
          priceOrMetric: 'Nhanh 15 ngày',
        },
      ],
      floatingBadges: ['Đo GA4 & Pixel', 'Lead về Google Sheet', 'Tốc độ tải 95+'],
      gradientHeader: 'from-slate-900 via-[#0F2A4A] to-blue-900',
    },
  },
  {
    id: 'ho-kinh-doanh',
    orderNumber: '04',
    shortName: 'Hộ kinh doanh',
    modelTitle: 'Web Cửa Hàng & Hộ Kinh Doanh',
    name: 'Hộ kinh doanh / Chủ cửa hàng',
    badge: 'Bán hàng & Đặt Zalo',
    headline: 'Catalog sản phẩm, bảng giá rõ ràng & chốt đơn 1 chạm qua Zalo',
    summary:
      'Thay vì gửi hàng chục ảnh lẻ rời rạc cho khách, bạn có 1 đường link gọn đẹp chứa đủ sản phẩm, giá, khuyến mãi, bản đồ cửa hàng và nút đặt đơn.',
    image: '/assets/services/web-3d-ho-kinh-doanh.jpg',
    imageAlt: 'Mô phỏng 3D website cửa hàng bán lẻ hộ kinh doanh trên máy tính bảng và điện thoại',
    accent: 'orange',
    suggestedExtensions: [
      { ext: '.com', note: 'Dễ nhớ, khách gõ nhanh để tìm cửa hàng hoặc đặt hàng' },
      { ext: '.vn', note: 'Xây dựng uy tín chuỗi hoặc cửa hàng đặc sản địa phương' },
      { ext: '.io.vn', note: 'Chi phí rất tiết kiệm cho hộ kinh doanh mới mở' },
    ],
    sampleSlugPlaceholder: 'tiembanhhoamai hoặc dacsantaybac',
    recommendedFeatures: [
      'Danh mục sản phẩm / Bảng giá dịch vụ chia nhóm dễ lướt bằng 1 ngón tay',
      'Bấm chọn sản phẩm là tự soạn sẵn tên món + số lượng gửi sang Zalo đặt hàng',
      'Hiển thị giờ mở cửa, địa chỉ Google Maps & chính sách giao hàng',
      'Có thể gắn thêm trang theo dõi đơn hàng – tồn kho – doanh thu riêng',
    ],
    sectionsIncluded: [
      'Banner cửa hàng & Khuyến mãi hôm nay',
      'Menu / Bảng giá phân loại kèm ảnh món',
      'Ảnh khách nhận hàng & Đánh giá thực tế',
      'Nút đặt nhanh qua Zalo điền sẵn tên sản phẩm',
      'Bản đồ chỉ đường & Giờ mở cửa',
    ],
    designDepthNotes: [
      'Ưu tiên tuyệt đối cho màn hình điện thoại (90% khách cửa hàng mở link từ Zalo/Facebook)',
      'Ảnh sản phẩm trình bày theo lưới sắc nét, hiển thị giá bán và nút đặt hàng nổi bật',
      'Chi phí duy trì siêu nhẹ, không tốn phí duy trì sàn thương mại đắt đỏ',
    ],
    turnaround: '3 – 5 ngày bàn giao bán hàng ngay',
    pricingNote: 'Chi phí tiết kiệm nhất, hỗ trợ cập nhật bảng giá ban đầu miễn phí',
    defaultInterest: 'Thiết kế Web Cửa hàng & Đặt hàng Zalo cho Hộ kinh doanh',
    liveDemo: {
      siteBrand: 'Tiệm Bánh Hoa Mai',
      siteSubBrand: 'Bánh kem tươi ít ngọt · Giao hỏa tốc 2H',
      demoDomain: 'tiembanhhoamai.com',
      heroBadge: 'Mở cửa 07:30 – 21:30 · Freeship bán kính 5km',
      heroTitle: 'Bánh kem tươi làm mới mỗi sáng — Chọn mẫu & đặt nhanh qua Zalo',
      heroDesc:
        'Xem trọn bộ 30+ mẫu bánh sinh nhật, bánh sự kiện, tặng kèm nến & thiệp viết tay theo yêu cầu.',
      primaryCta: 'Đặt bánh nhanh qua Zalo',
      secondaryCta: 'Xem bảng giá size bánh',
      stats: [
        { value: '2 giờ', label: 'Giao bánh hỏa tốc' },
        { value: '100%', label: 'Kem tươi ít ngọt' },
        { value: '4.9 ★', label: 'Khách quen đánh giá' },
      ],
      sectionHeading: 'Mẫu bánh bán chạy tuần này',
      cards: [
        {
          tag: 'Best Seller',
          title: 'Bánh Kem Dâu Tươi Pháp (Size 18cm)',
          meta: 'Cốt bông lan mềm · Tặng dao nến',
          priceOrMetric: '320.000đ',
        },
        {
          tag: 'Đặt tiệc',
          title: 'Set 12 Cupcake Sinh nhật Công ty',
          meta: 'In logo / Lời chúc theo yêu cầu',
          priceOrMetric: '280.000đ',
        },
        {
          tag: 'Ít ngọt',
          title: 'Mousse Chanh Dây & Xoài Tươi',
          meta: 'Thanh mát, hợp tặng người lớn tuổi',
          priceOrMetric: '350.000đ',
        },
      ],
      floatingBadges: ['Đặt 1 chạm Zalo', 'Bản đồ Google Maps', 'Cập nhật giá dễ'],
      gradientHeader: 'from-orange-600 via-amber-600 to-[#0F2A4A]',
    },
  },
  {
    id: 'app-quan-ly',
    orderNumber: '05',
    shortName: 'App Quản lý',
    modelTitle: 'Web App Quản Lý May Đo',
    name: 'Đội nhóm / Cơ sở cần App Quản lý',
    badge: 'Web App May đo',
    headline: 'Dashboard quản lý công việc, tồn kho, đơn hàng & báo cáo tức thì',
    summary:
      'Khi file Excel bắt đầu rối vì nhiều người cùng sửa hoặc quá khó xem trên điện thoại, mình xây Web App gọn nhẹ chạy trình duyệt khớp 100% quy trình thực tế.',
    image: '/assets/services/web-3d-app-quan-ly.jpg',
    imageAlt: 'Mô phỏng 3D Web App Dashboard quản lý công việc, tồn kho và đơn hàng trên desktop và mobile',
    accent: 'emerald',
    suggestedExtensions: [
      { ext: '.io.vn', note: 'Tên miền ngắn gọn cho công cụ nội bộ / Web App làm việc' },
      { ext: '.vn', note: 'Dùng tên miền phụ (vd: app.tencongty.vn)' },
    ],
    sampleSlugPlaceholder: 'quanlykhoanphat hoặc appnoibo',
    recommendedFeatures: [
      'Quản lý đầu việc theo trạng thái, phân quyền người phụ trách & nhắc hạn',
      'Quản lý nhập – xuất – tồn kho, đơn hàng, công nợ & biểu đồ doanh thu ngày/tháng',
      'Tìm kiếm tức thì, lọc đa điều kiện và xuất báo cáo Excel/Google Sheet 1 chạm',
      'Giao diện chuẩn ngón tay cái dùng mượt ngay trên điện thoại ngoài cửa hàng/công trường',
    ],
    sectionsIncluded: [
      'Màn hình Tổng quan KPI ngày / tuần / tháng',
      'Bảng theo dõi Đơn hàng / Công việc trực quan',
      'Phiếu Nhập – Xuất – Cảnh báo sắp hết hàng',
      'Phân quyền đăng nhập & Xuất Excel tức thì',
    ],
    designDepthNotes: [
      'Thiết kế bỏ sạch các mục rườm rà — chỉ giữ đúng các cột và nút bấm nhân viên thực sự dùng',
      'Chạy thẳng trên trình duyệt điện thoại/máy tính, không cần cài đặt nặng máy',
      'Dữ liệu đồng bộ thời gian thực, hỗ trợ sao lưu định kỳ an toàn',
    ],
    turnaround: '7 – 14 ngày tùy độ sâu nghiệp vụ',
    pricingNote: 'Phác thảo màn hình chạy thử & thống nhất từng tính năng trước khi làm',
    defaultInterest: 'Thiết kế Web App Quản lý công việc, hàng hóa & đơn hàng may đo',
    liveDemo: {
      siteBrand: 'KhoVận Pro · Nội Bộ',
      siteSubBrand: 'Quản lý Đơn hàng – Tồn kho – Công việc',
      demoDomain: 'app.khovanpro.io.vn',
      heroBadge: 'Đồng bộ thời gian thực · Chạy mượt trên điện thoại',
      heroTitle: 'Kiểm soát tồn kho, tiến độ giao đơn & doanh thu trong một màn hình',
      heroDesc:
        'Nhân viên kho cập nhật nhập/xuất bằng điện thoại, chủ cơ sở xem ngay lãi lỗ & cảnh báo sắp hết hàng theo thời gian thực.',
      primaryCta: '+ Tạo phiếu nhập / đơn mới',
      secondaryCta: 'Xuất báo cáo Excel tháng',
      stats: [
        { value: '148 đơn', label: 'Đang xử lý hôm nay' },
        { value: '98,4%', label: 'Giao đúng hẹn' },
        { value: '3 mã', label: 'Cảnh báo sắp hết kho' },
      ],
      sectionHeading: 'Bảng điều hành nhanh (Demo trực quan)',
      cards: [
        {
          tag: 'Đơn hàng #DH-204',
          title: 'Đại lý Minh Quang · 25 thùng hàng',
          meta: 'Trạng thái: Đang giao · Thu hộ COD',
          priceOrMetric: '18.500.000đ',
        },
        {
          tag: 'Cảnh báo kho',
          title: 'Vật tư mã VT-08 còn dưới mức tối thiểu',
          meta: 'Tồn hiện tại: 12 cái · Cần nhập bổ sung',
          priceOrMetric: 'Cần nhập',
        },
        {
          tag: 'Tiến độ việc',
          title: 'Kiểm kê kho cuối tuần & đối chiếu công nợ',
          meta: 'Phụ trách: Tổ kho · Hạn 17:00 Thứ 6',
          priceOrMetric: 'Đạt 80%',
        },
      ],
      floatingBadges: ['Phân quyền nhân sự', 'Xuất Excel 1 chạm', 'Cảnh báo tồn kho'],
      gradientHeader: 'from-emerald-800 via-teal-800 to-[#0F2A4A]',
    },
  },
  {
    id: 'dao-tao-su-kien',
    orderNumber: '06',
    shortName: 'Đào tạo & Sự kiện',
    modelTitle: 'Web Trung Tâm Đào Tạo & Sự Kiện',
    name: 'Trung tâm Đào tạo / Khóa học & Sự kiện',
    badge: 'Tuyển sinh & Đăng ký',
    headline: 'Trang tuyển sinh khóa học, lịch khai giảng, hội thảo & thu học viên',
    summary:
      'Giới thiệu trọn vẹn lộ trình học, đội ngũ giảng viên, lịch khai giảng/hội thảo và mở cổng đăng ký giữ chỗ tự động lưu danh sách về Google Sheet.',
    image: '/assets/services/web-3d-dao-tao-su-kien.jpg',
    imageAlt: 'Mô phỏng 3D trang tuyển sinh khóa học, trung tâm đào tạo và đăng ký sự kiện',
    accent: 'violet',
    suggestedExtensions: [
      { ext: '.vn', note: 'Chuẩn uy tín cho trung tâm ngoại ngữ, kỹ năng, bồi dưỡng' },
      { ext: '.edu.vn', note: 'Dành cho đơn vị giáo dục có giấy phép hoạt động đào tạo' },
      { ext: '.io.vn', note: 'Gọn đẹp cho chiến dịch sự kiện, workshop hoặc khóa học online' },
    ],
    sampleSlugPlaceholder: 'anhngusangtao hoặc hoithaoai2026',
    recommendedFeatures: [
      'Khối giới thiệu chương trình học, đối tượng phù hợp & kết quả đầu ra rõ ràng',
      'Lịch khai giảng, thời gian sự kiện / đếm ngược đăng ký ưu đãi sớm',
      'Hồ sơ đội ngũ giảng viên / diễn giả & hình ảnh lớp học thực tế',
      'Form đăng ký giữ chỗ tự động gom danh sách học viên về Google Sheet & Zalo',
    ],
    sectionsIncluded: [
      'Hero khóa học / sự kiện + Lịch khai giảng nổi bật',
      'Lộ trình từng buổi học & Quyền lợi học viên',
      'Đội ngũ giảng viên / Diễn giả khách mời',
      'Học phí / Gói đăng ký & Ưu đãi theo nhóm',
      'Form giữ chỗ tự động đổ về Google Sheet',
    ],
    designDepthNotes: [
      'Nhấn mạnh uy tín giảng viên và lịch trình rõ ràng để học viên ra quyết định nhanh',
      'Tối ưu chia sẻ hàng loạt qua nhóm Zalo phụ huynh / sinh viên / học viên',
      'Dễ dàng thay đổi lịch khai giảng hoặc mở khóa mới chỉ trong vài phút',
    ],
    turnaround: '4 – 6 ngày sẵn sàng chạy tuyển sinh',
    pricingNote: 'Trọn gói theo 1 trang sự kiện hoặc đa khóa học kèm trang tra cứu',
    defaultInterest: 'Thiết kế Web Trung tâm Đào tạo, Tuyển sinh Khóa học & Sự kiện',
    liveDemo: {
      siteBrand: 'Học Viện Kỹ Năng Số FutureEd',
      siteSubBrand: 'Đào tạo Thực hành AI · Ngoại ngữ · Tin học',
      demoDomain: 'futureed.vn',
      heroBadge: 'Khai giảng khóa K18 · Ưu đãi học phí đăng ký sớm',
      heroTitle: 'Làm chủ kỹ năng thực hành chỉ sau 6 buổi cầm tay chỉ việc',
      heroDesc:
        'Lớp học giới hạn 20 học viên, giảng viên hướng dẫn trực tiếp trên sản phẩm thật và cấp chứng nhận hoàn thành sau khóa.',
      primaryCta: 'Đăng ký giữ chỗ ngay',
      secondaryCta: 'Xem lịch khai giảng K18',
      stats: [
        { value: '6 buổi', label: 'Thực hành 100%' },
        { value: '20 HV', label: 'Sĩ số tối đa/lớp' },
        { value: '1.200+', label: 'Học viên tốt nghiệp' },
      ],
      sectionHeading: 'Các khóa học & Workshop sắp khai giảng',
      cards: [
        {
          tag: 'Khai giảng 15/12',
          title: 'Ứng dụng AI cho Người đi làm & Văn phòng',
          meta: 'Tối Thứ 3–5 · Học Online qua Zoom + Tài liệu',
          priceOrMetric: 'Còn 5 suất',
        },
        {
          tag: 'Cuối tuần',
          title: 'Workshop Thiết kế Slide & Video bằng AI',
          meta: 'Sáng Chủ nhật · Cầm tay chỉ việc',
          priceOrMetric: 'Ưu đãi nhóm',
        },
        {
          tag: 'Dành cho Doanh nghiệp',
          title: 'Đào tạo In-house theo yêu cầu đơn vị',
          meta: 'Thiết kế giáo trình riêng theo ngành nghề',
          priceOrMetric: 'Liên hệ lịch',
        },
      ],
      floatingBadges: ['Đếm ngược khai giảng', 'Thu học viên về Sheet', 'Chứng nhận & Tài liệu'],
      gradientHeader: 'from-violet-800 via-indigo-800 to-[#0F2A4A]',
    },
  },
];

export const WEB_DESIGN_STANDARDS = [
  {
    code: '01',
    title: 'Bố cục UX/UI chuẩn tâm lý người đọc',
    desc: 'Không nhồi chữ dày đặc. Mỗi phần dẫn dắt mạch lạc từ Nhu cầu → Giải pháp → Bằng chứng thật → Nút hành động, giúp khách nắm trọn giá trị trong 3 giây đầu.',
  },
  {
    code: '02',
    title: 'Tối ưu 100% Mobile & Zalo WebView',
    desc: 'Đa phần khách tại Việt Nam bấm link trực tiếp từ tin nhắn Zalo. Giao diện được kiểm tra kỹ ở màn hình 375px, không tràn ngang, nút bấm lớn chuẩn ngón tay cái.',
  },
  {
    code: '03',
    title: 'Kết nối dữ liệu Zalo, Google Sheet & SEO',
    desc: 'Form đăng ký tự động đổ ngay về Google Sheet để bạn không bỏ sót khách; nút Zalo tự soạn sẵn nội dung khách cần hỏi; cấu trúc thẻ SEO & Open Graph chuẩn chia sẻ.',
  },
  {
    code: '04',
    title: 'Tên miền chính chủ, SSL & Bàn giao toàn quyền',
    desc: 'Tư vấn chọn đuôi tên miền tối ưu chi phí, cấu hình chứng chỉ bảo mật HTTPS miễn phí, tốc độ tải nhanh và bàn giao đầy đủ mã nguồn / tài khoản quản trị.',
  },
];

export const DOMAIN_ADVISOR_EXTENSIONS = [
  {
    ext: '.io.vn',
    badge: 'Khuyên dùng cho Cá nhân / Tech',
    summary: 'Gọn, hiện đại, thể hiện phong cách số hóa & công nghệ (như nguyenphamvietanh.io.vn).',
    bestFor: 'Giáo viên, Công chức, Chuyên gia, Web App',
  },
  {
    ext: '.id.vn',
    badge: 'Tiết kiệm cho Cá nhân VN',
    summary: 'Đuôi tên miền định danh cá nhân của Việt Nam, đăng ký theo CCCD rất tiết kiệm.',
    bestFor: 'Hồ sơ cá nhân, CV online, Giáo viên trẻ',
  },
  {
    ext: '.vn',
    badge: 'Uy tín cao nhất tại VN',
    summary: 'Được pháp luật Việt Nam bảo vệ chặt chẽ, tăng độ tin cậy tối đa với đối tác & khách hàng.',
    bestFor: 'Doanh nghiệp, Trung tâm đào tạo, Thương hiệu lớn',
  },
  {
    ext: '.com',
    badge: 'Phổ thông & Dễ nhớ',
    summary: 'Khách hàng quen thuộc nhất, dễ gõ và dễ đọc qua điện thoại khi bán hàng.',
    bestFor: 'Hộ kinh doanh, Shop bán hàng, Dịch vụ địa phương',
  },
];

export const WEB_DELIVERY_WORKFLOW = [
  {
    step: 'Bước 01',
    title: 'Chọn mô hình & Tư vấn tên miền',
    detail:
      'Trao đổi qua Zalo để chốt đúng mô hình (cá nhân, bán hàng, tuyển sinh hay quản lý nội bộ) và chọn tên miền đẹp, dễ nhớ, đúng ngân sách.',
  },
  {
    step: 'Bước 02',
    title: 'Phác thảo cấu trúc & Báo giá trọn gói',
    detail:
      'Gửi rõ sơ đồ các khối trên trang, tính năng đi kèm (kết nối Google Sheet, Zalo, GA4) và tổng chi phí minh bạch trước khi bắt đầu.',
  },
  {
    step: 'Bước 03',
    title: 'Thiết kế & Gửi link xem thử thực tế',
    detail:
      'Đưa bản chạy thử lên link xem trước để bạn bấm thử trực tiếp trên điện thoại và máy tính, chỉnh sửa từng câu chữ và màu sắc theo ý.',
  },
  {
    step: 'Bước 04',
    title: 'Gắn tên miền SSL & Bàn giao toàn quyền',
    detail:
      'Trỏ tên miền chính thức có khóa bảo mật HTTPS, bàn giao mã nguồn / tài khoản quản trị và hướng dẫn cách tự sửa nội dung sau này.',
  },
];

export function slugifyVietnameseDomain(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 32);
}
