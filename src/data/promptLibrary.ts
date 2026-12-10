export type RoleId = 'ke-toan' | 'giao-vien' | 'van-phong' | 'lanh-dao';

export interface PromptVariable {
  key: string; // Khớp chính xác chuỗi bên trong [...] của prompt
  label: string;
  placeholder: string;
  defaultValue?: string;
}

export interface PromptItem {
  id: string;
  roleId: RoleId;
  categoryId: string;
  title: string;
  summary: string;
  framework: 'CRAFT' | 'RACE' | '5 Yếu tố' | 'Đảo ngược';
  recommendedAI: string[];
  difficulty: 'Cơ bản' | 'Thực chiến' | 'Chuyên sâu';
  tags: string[];
  promptTemplate: string;
  variables: PromptVariable[];
  usageTip: string;
  securityNote?: string;
  sourceNote: string;
}

export interface PromptCategory {
  id: string;
  label: string;
  shortLabel: string;
}

export interface RoleDefinition {
  id: RoleId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  accentColor: 'orange' | 'cyan' | 'indigo' | 'emerald';
  status: 'ready' | 'coming-soon';
  badgeText: string;
  categories: PromptCategory[];
  securityBanner?: string;
  referenceSources?: { label: string; url?: string }[];
  comingSoonPreview?: string[];
}

export const PROMPT_HUB_BRAND = {
  ownerName: 'Nguyễn Phạm Việt Anh',
  ownerRole: 'Trưởng phòng Chuyển đổi số · Hương Việt Group',
  portraitUrl: '/assets/ca-nhan.webp',
  phoneDisplay: '0364.225.665',
  zaloUrl: 'https://zalo.me/0364225665',
  mainPageUrl: '/',
  privatePageUrl: '/dich-vu-rieng/',
};

export const REFERENCE_HANDBOOKS = [
  {
    title: 'Sổ tay hướng dẫn nhà giáo ứng dụng AI trong giảng dạy và quản lý giáo dục (158 trang)',
    source: 'Đại học RMIT Việt Nam & Cục Nhà giáo và CBQLGD – Bộ GD&ĐT (Aus4Skills)',
    url: 'https://ieeai.net/ai-handbook/',
  },
  {
    title: 'Sổ tay Prompt AI (84 mẫu câu lệnh cho giảng dạy & công việc chuyên môn)',
    source: 'TS. Trần Quyết Thắng (Chia sẻ qua Claude Artifact)',
    url: 'https://claude.ai/artifact/Khu4NbKzvmsQ61mGT1miBd',
  },
];

export const FOUR_GOLDEN_RULES = [
  'Ẩn danh dữ liệu nhạy cảm: Xóa tên thật, CCCD, số tài khoản, bảng điểm/bảng lương thật trước khi dán vào AI công cộng.',
  'Kiểm tra mọi con số & trích dẫn: Yêu cầu AI gắn nhãn [CẦN KIỂM TRA] và luôn đối chiếu lại văn bản pháp quy, SGK gốc.',
  'Dùng dữ liệu gốc của mình: Dán số liệu, ghi chú hoặc đoạn tài liệu của bạn để AI tổng hợp chuẩn, tránh bịa thông tin.',
  'AI làm bản nháp, người ký chịu trách nhiệm: Con người luôn là người soát xét, quyết định và chịu trách nhiệm cuối cùng.',
];

export const ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    id: 'ke-toan',
    name: 'Kế toán viên',
    shortName: 'Kế toán',
    tagline: 'Hạch toán TT 24 · Tài sản công TT 141 · Excel · Thuế & BCTC',
    description:
      'Bộ 18 câu lệnh AI chuẩn khung CRAFT/RACE thiết kế riêng cho Kế toán trường học, đơn vị HCSN và Kế toán doanh nghiệp — dùng ngay vào sổ sách, đối chiếu số liệu, kiểm tra chứng từ và giải trình.',
    image: '/assets/roles/role-ke-toan.webp',
    imageAlt: 'Minh họa Kế toán viên làm việc cùng trợ lý AI',
    accentColor: 'orange',
    status: 'ready',
    badgeText: '18 Prompt thực chiến',
    securityBanner:
      'Lưu ý bảo mật dữ liệu kế toán: Tuyệt đối KHÔNG dán số tài khoản ngân hàng, CCCD, bảng lương có họ tên thật, dữ liệu mật hoặc toàn bộ file sao lưu sổ sách lên các công cụ AI công cộng. Hãy ẩn danh (ví dụ: Đơn vị A, Nhân viên 01) trước khi nhập.',
    referenceSources: [
      { label: 'Biên soạn theo thực tiễn nghiệp vụ TT 24/2024, TT 141/2025 & Khung CRAFT/RACE' },
    ],
    categories: [
      { id: 'all', label: 'Tất cả nhóm (18)', shortLabel: 'Tất cả' },
      { id: 'hach-toan', label: 'Hạch toán & Định khoản', shortLabel: 'Hạch toán' },
      { id: 'tai-san-cong', label: 'Tài sản công & TT 141', shortLabel: 'Tài sản công' },
      { id: 'excel-du-lieu', label: 'Excel & Đối chiếu dữ liệu', shortLabel: 'Excel & Dữ liệu' },
      { id: 'thue-chung-tu', label: 'Thuế, Hóa đơn & Chứng từ', shortLabel: 'Thuế & Chứng từ' },
      { id: 'bctc-thanh-tra', label: 'BCTC & Thanh kiểm tra', shortLabel: 'BCTC & Kiểm tra' },
      { id: 'email-cong-van', label: 'Email, Công văn & Nội bộ', shortLabel: 'Email & Công văn' },
    ],
  },
  {
    id: 'giao-vien',
    name: 'Giáo viên',
    shortName: 'Giáo viên',
    tagline: 'Giáo án · Slide · Ma trận đề & Rubric · Nhận xét học sinh',
    description:
      'Bộ 12 câu lệnh cơ bản dễ dùng nhất chắt lọc từ Sổ tay hướng dẫn nhà giáo ứng dụng AI (RMIT – Bộ GD&ĐT) và Sổ tay Prompt AI — giúp thầy/cô soạn bài, ra đề, tạo Rubric và trao đổi phụ huynh nhanh gọn.',
    image: '/assets/roles/role-giao-vien.webp',
    imageAlt: 'Minh họa Giáo viên ứng dụng AI trong giảng dạy',
    accentColor: 'cyan',
    status: 'ready',
    badgeText: '12 Prompt cơ bản chọn lọc',
    securityBanner:
      'Nguyên tắc dùng AI trong giảng dạy (theo Sổ tay RMIT – Bộ GD&ĐT): Không đưa họ tên thật, mã học sinh hay bảng điểm cá nhân lên AI công cộng; luôn kiểm chứng kiến thức chuyên môn trước khi đưa lên lớp.',
    referenceSources: [
      {
        label: 'Sổ tay AI Nhà giáo (RMIT & Bộ GD&ĐT)',
        url: 'https://ieeai.net/ai-handbook/',
      },
      {
        label: 'Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
        url: 'https://claude.ai/artifact/Khu4NbKzvmsQ61mGT1miBd',
      },
    ],
    categories: [
      { id: 'all', label: 'Tất cả nhóm (12)', shortLabel: 'Tất cả' },
      { id: 'giao-an-slide', label: 'Giáo án & Slide', shortLabel: 'Giáo án & Slide' },
      { id: 'kiem-tra-rubric', label: 'Đề thi & Rubric', shortLabel: 'Đề thi & Rubric' },
      { id: 'hoc-lieu-tuong-tac', label: 'Học liệu & Kỹ thuật Prompt', shortLabel: 'Học liệu' },
      { id: 'chu-nhiem-phu-huynh', label: 'Chủ nhiệm & Kiểm chứng', shortLabel: 'Chủ nhiệm' },
    ],
  },
  {
    id: 'van-phong',
    name: 'Nhân viên văn phòng / Công chức',
    shortName: 'Văn phòng',
    tagline: 'Công văn NĐ 30 · Biên bản họp · Báo cáo tổng hợp · FAQ',
    description:
      'Bộ 10 câu lệnh cơ bản thực tế cho cán bộ văn phòng, hành chính và công chức xã/phường — chuyển ghi chép thành biên bản, soạn công văn, tổng hợp báo cáo và kiểm chứng thông tin nhanh chuẩn.',
    image: '/assets/roles/role-van-phong.webp',
    imageAlt: 'Minh họa Nhân viên văn phòng và Công chức làm việc cùng AI',
    accentColor: 'indigo',
    status: 'ready',
    badgeText: '10 Prompt cơ bản chọn lọc',
    securityBanner:
      'Nguyên tắc an toàn công vụ (Luật 91/2025/QH15): Tuyệt đối không đưa văn bản mật, hồ sơ công dân có CCCD/địa chỉ thật lên công cụ AI công cộng. AI chỉ tạo bản nháp, người soạn & người ký chịu trách nhiệm cuối cùng.',
    referenceSources: [
      {
        label: 'Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
        url: 'https://claude.ai/artifact/Khu4NbKzvmsQ61mGT1miBd',
      },
      {
        label: 'Sổ tay AI (RMIT & Bộ GD&ĐT)',
        url: 'https://ieeai.net/ai-handbook/',
      },
      { label: 'Khung AI Hành chính công (dxccvc.cls.vn)' },
    ],
    categories: [
      { id: 'all', label: 'Tất cả nhóm (10)', shortLabel: 'Tất cả' },
      { id: 'van-ban-email', label: 'Công văn & Email', shortLabel: 'Công văn' },
      { id: 'hop-bien-ban', label: 'Họp & Biên bản', shortLabel: 'Họp & Biên bản' },
      { id: 'bao-cao-faq', label: 'Báo cáo & Tổng hợp', shortLabel: 'Báo cáo' },
      { id: 'mau-kiem-chung', label: 'Học mẫu & Kiểm chứng', shortLabel: 'Học mẫu' },
    ],
  },
  {
    id: 'lanh-dao',
    name: 'Lãnh đạo / Quản lý',
    shortName: 'Lãnh đạo',
    tagline: 'Soát hồ sơ trước khi ký · Kế hoạch · Dự giờ · Bài phát biểu',
    description:
      'Bộ 10 câu lệnh cơ bản dành cho Ban Giám hiệu, trưởng phòng, lãnh đạo cơ quan — giúp rà soát rủi ro trước khi ký, lập kế hoạch đo lường được, nhận xét nhân sự khéo léo và soạn bài phát biểu súc tích.',
    image: '/assets/roles/role-lanh-dao.webp',
    imageAlt: 'Minh họa Lãnh đạo và Quản lý làm việc cùng AI',
    accentColor: 'emerald',
    status: 'ready',
    badgeText: '10 Prompt cơ bản chọn lọc',
    securityBanner:
      'Lưu ý quản trị: Chỉ đưa số liệu tổng hợp đã ẩn danh khi nhờ AI phân tích hoặc lập dàn ý báo cáo. Mọi quyết định điều hành và văn bản ban hành cần đối chiếu quy định pháp lý hiện hành.',
    referenceSources: [
      {
        label: 'Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
        url: 'https://claude.ai/artifact/Khu4NbKzvmsQ61mGT1miBd',
      },
      {
        label: 'Sổ tay AI (RMIT & Bộ GD&ĐT)',
        url: 'https://ieeai.net/ai-handbook/',
      },
      { label: 'Chương trình Lãnh đạo & Cốt cán (CLS LMS)' },
    ],
    categories: [
      { id: 'all', label: 'Tất cả nhóm (10)', shortLabel: 'Tất cả' },
      { id: 'ra-soat-quyet-dinh', label: 'Rà soát & Ra quyết định', shortLabel: 'Rà soát' },
      { id: 'ke-hoach-bao-cao', label: 'Kế hoạch & Tập huấn', shortLabel: 'Kế hoạch' },
      { id: 'nhan-su-du-gio', label: 'Nhân sự & Dự giờ', shortLabel: 'Nhân sự' },
      { id: 'phat-bieu-slide', label: 'Phát biểu & Slide BGH', shortLabel: 'Phát biểu' },
    ],
  },
];

// =============================================================================
// 1. BỘ 18 PROMPT CHO KẾ TOÁN VIÊN
// =============================================================================
export const ACCOUNTANT_PROMPTS: PromptItem[] = [
  {
    id: 'kt-ht-01',
    roleId: 'ke-toan',
    categoryId: 'hach-toan',
    title: 'Định khoản nghiệp vụ kế toán HCSN theo Thông tư 24/2024/TT-BTC',
    summary:
      'Tra cứu nhanh bút toán Nợ/Có, tài khoản ngoài bảng (nếu có) và bộ chứng từ đi kèm cho một nghiệp vụ phát sinh cụ thể.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['TT 24/2024', 'Định khoản', 'HCSN', 'Trường học'],
    promptTemplate: `Bạn là chuyên gia Kế toán Hành chính sự nghiệp am hiểu sâu Thông tư 24/2024/TT-BTC của Bộ Tài chính Việt Nam.

Bối cảnh đơn vị: [LOẠI ĐƠN VỊ] (mức độ tự chủ: [MỨC ĐỘ TỰ CHỦ]).
Nghiệp vụ kinh tế phát sinh: [MÔ TẢ NGHIỆP VỤ PHÁT SINH].
Nguồn kinh phí sử dụng: [NGUỒN KINH PHÍ].

Hãy thực hiện lần lượt các yêu cầu sau:
1. Nêu rõ căn cứ áp dụng theo Thông tư 24/2024/TT-BTC (tên và số hiệu tài khoản liên quan).
2. Hướng dẫn định khoản chi tiết từng bước (bút toán trong bảng Nợ/Có và bút toán ngoài bảng nếu phát sinh rút dự toán/nguồn kinh phí).
3. Liệt kê bộ chứng từ gốc bắt buộc cần lưu kèm để bảo đảm hợp lệ khi Kho bạc kiểm soát chi và thanh tra.
4. Cảnh báo 2–3 lỗi hạch toán thường gặp ở nghiệp vụ này.

Lưu ý: Nếu nghiệp vụ phụ thuộc vào điều kiện chưa rõ, hãy đặt câu hỏi làm rõ trước khi khẳng định, không tự bịa số hiệu điều khoản.`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường Tiểu học công lập / UBND xã / Đơn vị SNCL',
        defaultValue: 'Trường phổ thông công lập',
      },
      {
        key: 'MỨC ĐỘ TỰ CHỦ',
        label: 'Mức độ tự chủ tài chính',
        placeholder: 'VD: Nhóm 3 (tự chủ một phần) / Nhóm 4 (NSNN bảo đảm)',
        defaultValue: 'Nhóm 4 (NSNN bảo đảm chi thường xuyên)',
      },
      {
        key: 'MÔ TẢ NGHIỆP VỤ PHÁT SINH',
        label: 'Mô tả nghiệp vụ phát sinh',
        placeholder: 'VD: Mua 05 bộ máy tính trị giá 60 triệu đồng chuyển khoản Kho bạc',
      },
      {
        key: 'NGUỒN KINH PHÍ',
        label: 'Nguồn kinh phí',
        placeholder: 'VD: Ngân sách không tự chủ / Nguồn thu học phí / Quỹ phát triển hoạt động sự nghiệp',
        defaultValue: 'Ngân sách nhà nước giao tự chủ',
      },
    ],
    usageTip:
      'Luôn đối chiếu lại số hiệu tài khoản với Phụ lục I Thông tư 24/2024/TT-BTC trước khi ghi sổ chính thức trên MISA Mimosa / phần mềm kế toán.',
    securityNote: 'Chỉ mô tả nghiệp vụ chung, không đưa tên nhà cung cấp thật hoặc số tài khoản kho bạc thật.',
    sourceNote: 'Biên soạn thực chiến theo TT 24/2024/TT-BTC (Khung CRAFT)',
  },
  {
    id: 'kt-ht-02',
    roleId: 'ke-toan',
    categoryId: 'hach-toan',
    title: 'Đối chiếu chuyển đổi tài khoản từ TT 107 sang TT 24/2024/TT-BTC',
    summary:
      'Lập bảng ánh xạ (mapping) tài khoản cũ sang tài khoản mới và hướng dẫn bút toán chuyển số dư đầu kỳ không bị lệch bảng cân đối.',
    framework: 'RACE',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Chuyển đổi số dư', 'TT 107 -> TT 24', 'Bảng cân đối'],
    promptTemplate: `Vai trò: Chuyên gia tư vấn triển khai Chế độ kế toán Hành chính sự nghiệp theo Thông tư 24/2024/TT-BTC.

Nhiệm vụ: Hỗ trợ kế toán đối chiếu và chuyển đổi số dư các tài khoản sau từ Thông tư 107/2017/TT-BTC sang Thông tư 24/2024/TT-BTC:
Danh sách tài khoản đang còn số dư cần chuyển đổi: [DANH SÁCH TÀI KHOẢN CŨ].

Yêu cầu đầu ra trình bày dưới dạng bảng gồm 5 cột:
| TK theo TT 107 | TK tương ứng theo TT 24/2024 | Bản chất thay đổi | Cách xử lý chuyển số dư đầu năm | Điểm cần kiểm tra tránh lệch sổ |

Sau bảng, bổ sung danh mục 5 bước kiểm tra chéo sau khi chuyển đổi số dư (tổng Nợ = tổng Có, khớp sổ chi tiết vật tư/TSCĐ/công nợ).`,
    variables: [
      {
        key: 'DANH SÁCH TÀI KHOẢN CŨ',
        label: 'Các tài khoản cũ đang có số dư',
        placeholder: 'VD: 36611, 36612, 3371, 431, 1388, 211, 214',
        defaultValue: '36611, 36612, 3371, 331, 421, 211, 214',
      },
    ],
    usageTip:
      'Có thể nhập từng nhóm tài khoản (nhóm Nguồn 366/337, nhóm Quỹ 431, nhóm Công nợ 131/331) để AI phân tích thật sâu từng bút toán.',
    sourceNote: 'Biên soạn thực chiến theo TT 24/2024/TT-BTC (Khung RACE)',
  },
  {
    id: 'kt-ht-03',
    roleId: 'ke-toan',
    categoryId: 'hach-toan',
    title: 'Định khoản & đối chiếu nghiệp vụ Doanh nghiệp (TT 200 / TT 133)',
    summary:
      'Xác định bút toán hạch toán, tác động lên thuế GTGT/TNDN và chênh lệch giữa kế toán với thuế cho kế toán doanh nghiệp.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['TT 200', 'TT 133', 'Doanh nghiệp', 'Thuế TNDN'],
    promptTemplate: `Đóng vai Kế toán trưởng có 15 năm kinh nghiệm làm việc tại doanh nghiệp Việt Nam.

Chế độ kế toán đang áp dụng: [CHẾ ĐỘ KẾ TOÁN] (phương pháp tính thuế GTGT: [PHƯƠNG PHÁP THUẾ GTGT]).
Nghiệp vụ cần xử lý: [NỘI DUNG NGHIỆP VỤ DOANH NGHIỆP].

Hãy phân tích rõ ràng theo 4 mục:
1. Bút toán định khoản chuẩn (Nợ/Có chi tiết đến tài khoản cấp 2 nếu cần).
2. Phân tích ảnh hưởng đến thuế GTGT (được khấu trừ hay không) và thuế TNDN (chi phí được trừ hay loại trừ khi quyết toán).
3. Hồ sơ chứng từ tối thiểu cần lưu để bảo vệ chi phí khi thanh tra thuế.
4. Một ví dụ minh họa bằng số giả định tròn dễ hiểu.`,
    variables: [
      {
        key: 'CHẾ ĐỘ KẾ TOÁN',
        label: 'Chế độ kế toán',
        placeholder: 'VD: Thông tư 200/2014/TT-BTC hoặc Thông tư 133/2016/TT-BTC',
        defaultValue: 'Thông tư 133/2016/TT-BTC',
      },
      {
        key: 'PHƯƠNG PHÁP THUẾ GTGT',
        label: 'Phương pháp thuế GTGT',
        placeholder: 'VD: Khấu trừ / Trực tiếp',
        defaultValue: 'Phương pháp khấu trừ',
      },
      {
        key: 'NỘI DUNG NGHIỆP VỤ DOANH NGHIỆP',
        label: 'Nội dung nghiệp vụ',
        placeholder: 'VD: Chi trả chi phí tiếp khách có hóa đơn 25 triệu thanh toán bằng thẻ cá nhân giám đốc',
      },
    ],
    usageTip:
      'Rất hữu ích khi gặp nghiệp vụ nhạy cảm về thuế (hàng biếu tặng, chi phúc lợi, thanh toán không dùng tiền mặt, chênh lệch tỷ giá).',
    sourceNote: 'Biên soạn thực chiến kế toán doanh nghiệp (TT 200 / TT 133)',
  },
  {
    id: 'kt-ts-01',
    roleId: 'ke-toan',
    categoryId: 'tai-san-cong',
    title: 'Tra cứu tỷ lệ hao mòn & thời gian sử dụng theo TT 141/2025/TT-BTC',
    summary:
      'Phân loại nhóm tài sản cố định, xác định thời gian sử dụng, tỷ lệ hao mòn hàng năm và công thức kiểm tra lại trên bảng tính.',
    framework: 'CRAFT',
    recommendedAI: ['NotebookLM', 'Gemini', 'ChatGPT'],
    difficulty: 'Cơ bản',
    tags: ['TT 141/2025', 'Hao mòn TSCĐ', 'QLTS', 'Phân loại tài sản'],
    promptTemplate: `Bạn là chuyên viên tư vấn nghiệp vụ Quản lý Tài sản công am hiểu Thông tư 141/2025/TT-BTC (thay thế Thông tư 23/2023/TT-BTC).

Tôi có danh sách tài sản tại [TÊN LOẠI ĐƠN VỊ] cần rà soát phân loại và tính hao mòn năm [NĂM TÀI CHÍNH]:
[DANH SÁCH TÀI SẢN VÀ NGUYÊN GIÁ GIẢ ĐỊNH]

Hãy hỗ trợ tôi:
1. Phân loại từng tài sản vào nhóm TSCĐ hay Công cụ dụng cụ (CCDC) theo tiêu chuẩn nhận biết TSCĐ hiện hành.
2. Với các mục là TSCĐ, lập bảng gồm: Tên tài sản | Nhóm/Loại tài sản theo Phụ lục I TT 141 | Thời gian sử dụng (năm) | Tỷ lệ hao mòn (%/năm) | Mức hao mòn 1 năm | Ghi chú cần đối chiếu lại văn bản gốc.
3. Nêu rõ nguyên tắc xử lý nếu tài sản có thay đổi nguyên giá do nâng cấp, sửa chữa lớn trong năm.

Lưu ý: Với bất kỳ tài sản nào có nhiều cách phân loại tùy cấu tạo kỹ thuật, hãy ghi rõ "Cần đối chiếu Phụ lục I TT 141/2025/TT-BTC bản chính thức" thay vì suy đoán.`,
    variables: [
      {
        key: 'TÊN LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường THCS công lập / Trường Mầm non / UBND phường',
        defaultValue: 'Trường THCS công lập',
      },
      {
        key: 'NĂM TÀI CHÍNH',
        label: 'Năm tính hao mòn',
        placeholder: 'VD: 2026',
        defaultValue: '2026',
      },
      {
        key: 'DANH SÁCH TÀI SẢN VÀ NGUYÊN GIÁ GIẢ ĐỊNH',
        label: 'Danh sách tài sản cần rà soát',
        placeholder: 'VD: 1. Máy tính để bàn 15tr; 2. Tivi tương tác 65 inch 42tr; 3. Bàn ghế học sinh 12tr; 4. Máy chiếu 18tr',
      },
    ],
    usageTip:
      'Tốt nhất nên tải file PDF Thông tư 141/2025/TT-BTC lên Google NotebookLM rồi dán Prompt này vào để AI trích dẫn chuẩn xác 100% từ văn bản gốc.',
    sourceNote: 'Biên soạn thực chiến theo TT 141/2025/TT-BTC',
  },
  {
    id: 'kt-ts-02',
    roleId: 'ke-toan',
    categoryId: 'tai-san-cong',
    title: 'Xử lý tài sản tiếp nhận sau sáp nhập thiếu hóa đơn, chứng từ gốc',
    summary:
      'Lập quy trình pháp lý, dự thảo Quyết định thành lập Hội đồng định giá và Biên bản kiểm kê bàn giao tài sản công chuẩn thanh tra.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Chuyên sâu',
    tags: ['Sáp nhập trường', 'Kiểm kê tài sản', 'Hội đồng định giá', 'Biên bản'],
    promptTemplate: `Bạn là chuyên gia Quản lý Tài sản công & Kế toán cơ sở giáo dục công lập.

Tình huống: Đơn vị tôi ([LOẠI ĐƠN VỊ]) tiếp nhận bàn giao một số tài sản cố định đã qua sử dụng từ [NGUỒN BÀN GIAO] nhưng bị thất lạc hóa đơn/chứng từ gốc xác định nguyên giá.
Nhóm tài sản gặp vướng mắc: [MÔ TẢ NHÓM TÀI SẢN].

Hãy soạn giúp tôi 3 đầu mục thực tế để trình Thủ trưởng đơn vị:
1. Quy trình 4 bước xử lý đúng quy định pháp lý (từ kiểm kê hiện trạng → thành lập Hội đồng đánh giá lại giá trị còn lại → hạch toán ghi tăng theo TT 24/2024 → cập nhật phần mềm QLTS).
2. Mẫu dự thảo "Quyết định thành lập Hội đồng kiểm kê, đánh giá lại tài sản công" (để trống các chỗ [___] để tôi điền tên đơn vị, thành phần).
3. Mẫu khung "Biên bản kiểm kê và xác định giá trị tài sản" (dạng bảng có đầy đủ các cột cần thiết để đoàn kiểm tra/thanh tra chấp nhận).`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường Tiểu học sau sáp nhập 2 điểm trường',
        defaultValue: 'Trường Tiểu học công lập sau sáp nhập điểm trường',
      },
      {
        key: 'NGUỒN BÀN GIAO',
        label: 'Nguồn bàn giao tài sản',
        placeholder: 'VD: Điểm trường cũ sáp nhập / Dự án tài trợ từ các năm trước',
        defaultValue: 'Điểm trường cũ sáp nhập về trường chính',
      },
      {
        key: 'MÔ TẢ NHÓM TÀI SẢN',
        label: 'Nhóm tài sản thiếu hồ sơ gốc',
        placeholder: 'VD: Thiết bị phòng tin học, tủ hồ sơ, bàn ghế giáo viên, quạt trần mua từ trước 2018',
      },
    ],
    usageTip:
      'Sau khi có dự thảo, gửi Lãnh đạo và đối chiếu thêm hướng dẫn riêng của Phòng Tài chính – Kế hoạch / Sở Tài chính địa phương trước khi ban hành.',
    sourceNote: 'Biên soạn thực chiến nghiệp vụ QLTS & TT 24/2024',
  },
  {
    id: 'kt-ts-03',
    roleId: 'ke-toan',
    categoryId: 'tai-san-cong',
    title: 'Tìm nguyên nhân lệch số liệu giữa phần mềm QLTS và Sổ kế toán',
    summary:
      'Tạo checklist rà soát hệ thống để nhanh chóng khoanh vùng nguyên nhân lệch Nguyên giá, Hao mòn lũy kế và Giá trị còn lại giữa MISA QLTS và Mimosa.',
    framework: 'RACE',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Thực chiến',
    tags: ['MISA QLTS', 'MISA Mimosa', 'Lệch sổ tài sản', 'Khóa sổ cuối năm'],
    promptTemplate: `Vai trò: Chuyên viên kỹ thuật & nghiệp vụ đối chiếu phần mềm Quản lý Tài sản công (MISA QLTS / Toàn Cầu) với phần mềm Kế toán HCSN (MISA Mimosa).

Tình huống hiện tại: Cuối năm [NĂM QUYẾT TOÁN], tôi đối chiếu thấy số liệu giữa Sổ tài sản trên phần mềm QLTS và Tài khoản 211 / 214 trên sổ kế toán bị lệch như sau:
- Chênh lệch Nguyên giá (TK 211): [SỐ CHÊNH LỆCH NGUYÊN GIÁ]
- Chênh lệch Hao mòn lũy kế (TK 214): [SỐ CHÊNH LỆCH HAO MÒN]
- Ghi chú thêm (nếu có): [BIẾN ĐỘNG TRONG NĂM]

Hãy lập cho tôi một "Bảng Checklist Truy vết Lệch sổ" theo thứ tự từ nguyên nhân phổ biến nhất đến hiếm gặp nhất (gồm: Cách kiểm tra trên phần mềm QLTS | Cách kiểm tra trên sổ kế toán | Cách xử lý điều chỉnh khớp sổ). Trình bày ngắn gọn, dễ làm theo từng bước.`,
    variables: [
      {
        key: 'NĂM QUYẾT TOÁN',
        label: 'Năm đối chiếu',
        placeholder: 'VD: 2026',
        defaultValue: '2026',
      },
      {
        key: 'SỐ CHÊNH LỆCH NGUYÊN GIÁ',
        label: 'Mức chênh lệch Nguyên giá',
        placeholder: 'VD: Sổ kế toán cao hơn phần mềm QLTS khoảng 35 triệu',
      },
      {
        key: 'SỐ CHÊNH LỆCH HAO MÒN',
        label: 'Mức chênh lệch Hao mòn lũy kế',
        placeholder: 'VD: Phần mềm QLTS cao hơn sổ kế toán khoảng 4,2 triệu',
      },
      {
        key: 'BIẾN ĐỘNG TRONG NĂM',
        label: 'Biến động tài sản trong năm',
        placeholder: 'VD: Có thanh lý 2 máy in cũ và điều chuyển 1 bộ máy tính',
        defaultValue: 'Có ghi tăng mới và thanh lý một số thiết bị hỏng trong năm',
      },
    ],
    usageTip:
      'Kết hợp xuất 2 file Excel danh mục tài sản từ QLTS và Sổ kế toán rồi dùng Prompt nhóm Excel bên dưới để tìm chính xác mã tài sản bị lệch chỉ trong 30 giây.',
    sourceNote: 'Biên soạn thực chiến đối chiếu QLTS – Kế toán',
  },
  {
    id: 'kt-ex-01',
    roleId: 'ke-toan',
    categoryId: 'excel-du-lieu',
    title: 'Viết công thức Excel đối chiếu 2 bảng số liệu (Sổ sách vs Kho bạc / Hóa đơn)',
    summary:
      'Nhờ AI viết sẵn công thức XLOOKUP, SUMIFS hoặc INDEX/MATCH kèm giải thích cách kéo công thức để tự động phát hiện dòng bị lệch.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Excel', 'XLOOKUP', 'SUMIFS', 'Đối chiếu số liệu'],
    promptTemplate: `Bạn là chuyên gia Excel dành cho Kế toán.

Tôi cần đối chiếu 2 sheet trong cùng 1 file Excel (phiên bản [PHIÊN BẢN EXCEL]):
- Sheet 1 tên "[TÊN SHEET 1]": cột [CỘT KHÓA SHEET 1] là mã/số chứng từ, cột [CỘT SỐ TIỀN SHEET 1] là số tiền.
- Sheet 2 tên "[TÊN SHEET 2]": cột [CỘT KHÓA SHEET 2] là mã/số chứng từ, cột [CỘT SỐ TIỀN SHEET 2] là số tiền.

Hãy viết giúp tôi:
1. Công thức đặt tại dòng 2 của Sheet 1 để tìm số tiền tương ứng bên Sheet 2 và tính ngay cột "Chênh lệch".
2. Công thức tự động gắn nhãn trạng thái: "Khớp", "Lệch số tiền", hoặc "Thiếu bên Sheet 2".
3. Cung cấp cả 2 phương án: công thức dùng XLOOKUP (Excel mới) và công thức dùng SUMIFS/VLOOKUP (chạy được trên cả Excel cũ 2016/2019).
4. Chỉ ra 3 lỗi hay làm công thức trả về #N/A (như khoảng trắng thừa, định dạng Text vs Number) và cách xử lý nhanh.`,
    variables: [
      {
        key: 'PHIÊN BẢN EXCEL',
        label: 'Phiên bản Excel đang dùng',
        placeholder: 'VD: Excel 2019 / Excel 365 / Excel 2016',
        defaultValue: 'Excel 2019 / 365',
      },
      {
        key: 'TÊN SHEET 1',
        label: 'Tên Sheet 1',
        placeholder: 'VD: SoKeToan',
        defaultValue: 'SoKeToan',
      },
      {
        key: 'CỘT KHÓA SHEET 1',
        label: 'Cột mã/số chứng từ Sheet 1',
        placeholder: 'VD: Cột B (Số hóa đơn / Mã TS)',
        defaultValue: 'Cột B',
      },
      {
        key: 'CỘT SỐ TIỀN SHEET 1',
        label: 'Cột số tiền Sheet 1',
        placeholder: 'VD: Cột F',
        defaultValue: 'Cột F',
      },
      {
        key: 'TÊN SHEET 2',
        label: 'Tên Sheet 2',
        placeholder: 'VD: KhoBac hoặc BangKeThue',
        defaultValue: 'DoiChieu',
      },
      {
        key: 'CỘT KHÓA SHEET 2',
        label: 'Cột mã/số chứng từ Sheet 2',
        placeholder: 'VD: Cột A',
        defaultValue: 'Cột A',
      },
      {
        key: 'CỘT SỐ TIỀN SHEET 2',
        label: 'Cột số tiền Sheet 2',
        placeholder: 'VD: Cột E',
        defaultValue: 'Cột E',
      },
    ],
    usageTip:
      'Nếu máy tính của bạn cài dấu chấm phẩy (;) làm dấu phân cách công thức thay vì dấu phẩy (,), hãy dặn thêm AI: "Dùng dấu chấm phẩy ; trong công thức".',
    sourceNote: 'Biên soạn thực chiến Excel Kế toán (Khung CRAFT)',
  },
  {
    id: 'kt-ex-02',
    roleId: 'ke-toan',
    categoryId: 'excel-du-lieu',
    title: 'Làm sạch bảng kê hóa đơn & phát hiện trùng lặp, sai định dạng',
    summary:
      'Tạo công thức lọc hóa đơn trùng số + ký hiệu + MST, chuẩn hóa ngày tháng bị lỗi và gom tổng tiền theo nhà cung cấp.',
    framework: 'RACE',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Bảng kê hóa đơn', 'Lọc trùng', 'Chuẩn hóa Excel'],
    promptTemplate: `Vai trò: Chuyên gia xử lý dữ liệu Excel cho Kế toán.

Tôi có một bảng kê hóa đơn đầu vào tải từ trang Thuế điện tử về Excel (dữ liệu từ dòng 2 đến dòng [SỐ DÒNG DỮ LIỆU]), gồm các cột:
- Cột A: Ký hiệu hóa đơn
- Cột B: Số hóa đơn
- Cột C: Ngày lập (đang bị lẫn định dạng chữ và ngày)
- Cột D: Mã số thuế người bán
- Cột E: Tổng tiền thanh toán

Hãy hướng dẫn tôi từng bước ngắn gọn (kèm công thức sao chép dùng ngay):
1. Tạo cột kiểm tra trùng lặp hóa đơn dựa trên đồng thời 3 điều kiện (Ký hiệu + Số hóa đơn + MST người bán) — hiện rõ "TRÙNG" nếu xuất hiện từ 2 lần trở lên.
2. Công thức chuẩn hóa Cột C về đúng định dạng ngày dd/mm/yyyy trên Excel.
3. Cách dùng PivotTable trong 5 bước để tổng hợp nhanh tổng giá trị hóa đơn theo từng Mã số thuế nhằm kiểm tra ngưỡng thanh toán không dùng tiền mặt.`,
    variables: [
      {
        key: 'SỐ DÒNG DỮ LIỆU',
        label: 'Tổng số dòng bảng kê',
        placeholder: 'VD: 500',
        defaultValue: '500',
      },
    ],
    usageTip:
      'Cực kỳ hữu ích trước mỗi kỳ kê khai thuế GTGT quý/tháng hoặc khi chốt hồ sơ thanh toán cuối năm.',
    sourceNote: 'Biên soạn thực chiến Excel Kế toán (Khung RACE)',
  },
  {
    id: 'kt-ex-03',
    roleId: 'ke-toan',
    categoryId: 'excel-du-lieu',
    title: 'Tạo mã VBA / Macro tách phiếu lương hoặc tổng hợp nhiều sheet tự động',
    summary:
      'Nhờ AI viết sẵn đoạn mã VBA an toàn để tự động hóa các thao tác lặp lại nhàm chán trên Excel (gộp nhiều sheet tháng thành 1 sổ năm, tách bảng theo phòng/tổ).',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT'],
    difficulty: 'Chuyên sâu',
    tags: ['VBA', 'Macro Excel', 'Tự động hóa', 'Tiết kiệm thời gian'],
    promptTemplate: `Bạn là lập trình viên Excel VBA chuyên hỗ trợ kế toán tự động hóa sổ sách.

Tác vụ tôi đang phải làm thủ công lặp đi lặp lại mỗi tháng: [MÔ TẢ TÁC VỤ EXCEL CẦN TỰ ĐỘNG].
Cấu trúc file hiện tại: [CẤU TRÚC SHEET VÀ CỘT].

Hãy thực hiện:
1. Viết đoạn mã VBA sạch, có chú thích tiếng Việt rõ ràng ở từng khối lệnh, có kiểm tra lỗi (On Error) và KHÔNG tự động xóa dữ liệu gốc.
2. Hướng dẫn từng bước cho người chưa biết lập trình: cách mở Alt + F11, dán code, chạy thử trên file bản sao và lưu file dưới định dạng .xlsm.
3. Ghi rõ cần sửa dòng nào nếu sau này tôi đổi tên Sheet hoặc thêm cột mới.`,
    variables: [
      {
        key: 'MÔ TẢ TÁC VỤ EXCEL CẦN TỰ ĐỘNG',
        label: 'Tác vụ muốn tự động hóa',
        placeholder: 'VD: Gộp 12 sheet sổ quỹ từ T01 đến T12 thành 1 sheet TongHopNam giữ nguyên tiêu đề',
      },
      {
        key: 'CẤU TRÚC SHEET VÀ CỘT',
        label: 'Cấu trúc sheet & cột',
        placeholder: 'VD: Mỗi sheet có tiêu đề ở dòng 1–4, dữ liệu từ dòng 5, gồm các cột A đến H',
        defaultValue: 'Tiêu đề ở dòng 1–4, dữ liệu bắt đầu từ dòng 5, các cột từ A đến H',
      },
    ],
    usageTip:
      'Luôn sao lưu (copy) ra một file Excel riêng để chạy thử Macro lần đầu tiên trước khi áp dụng lên file sổ chính.',
    sourceNote: 'Biên soạn thực chiến Tự động hóa Excel',
  },
  {
    id: 'kt-tc-01',
    roleId: 'ke-toan',
    categoryId: 'thue-chung-tu',
    title: 'Checklist soát xét bộ chứng từ chi trước khi trình Thủ trưởng ký',
    summary:
      'Lập danh mục kiểm tra đầy đủ hóa đơn, hợp đồng, biên bản nghiệm thu, quy chế chi tiêu nội bộ cho một khoản chi cụ thể để tránh bị xuất toán.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Kiểm soát chi', 'Chứng từ hợp lệ', 'Chống xuất toán', 'Trình ký'],
    promptTemplate: `Bạn là chuyên gia kiểm soát hồ sơ thanh toán và kiểm toán nội bộ tại Việt Nam.

Đơn vị tôi là [LOẠI ĐƠN VỊ]. Chúng tôi chuẩn bị làm hồ sơ thanh toán khoản chi sau:
- Nội dung khoản chi: [NỘI DUNG KHOẢN CHI]
- Giá trị dự kiến: [GIÁ TRỊ KHOẢN CHI]
- Nguồn chi: [NGUỒN CHI]

Hãy lập cho tôi một "Bảng Checklist Rà soát Hồ sơ Chứng từ Trước Khi Trình Ký" chia thành 3 phần:
1. Thủ tục trước khi thực hiện (chủ trương, dự toán, báo giá/đấu thầu/chỉ định thầu rút gọn, hợp đồng).
2. Chứng từ khi thực hiện & nghiệm thu (hóa đơn điện tử theo NĐ 123/NĐ 70, biên bản bàn giao/nghiệm thu, thanh lý hợp đồng, các chữ ký bắt buộc).
3. 5 "cạm bẫy" dễ bị Kho bạc từ chối thanh toán hoặc đoàn thanh tra xuất toán đối với riêng khoản chi này.`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường mầm non công lập / Cơ quan hành chính / Doanh nghiệp thương mại',
        defaultValue: 'Trường học công lập',
      },
      {
        key: 'NỘI DUNG KHOẢN CHI',
        label: 'Nội dung khoản chi',
        placeholder: 'VD: Sửa chữa nhỏ phòng học và sơn lại hành lang / Mua sắm bàn ghế thiết bị dạy học',
      },
      {
        key: 'GIÁ TRỊ KHOẢN CHI',
        label: 'Giá trị dự kiến',
        placeholder: 'VD: 85.000.000 đồng',
      },
      {
        key: 'NGUỒN CHI',
        label: 'Nguồn kinh phí',
        placeholder: 'VD: Kinh phí tự chủ NSNN / Nguồn thu sự nghiệp / Quỹ cơ quan',
        defaultValue: 'Kinh phí giao tự chủ',
      },
    ],
    usageTip:
      'In checklist này kẹp ngay đầu tập hồ sơ trình Lãnh đạo/Hiệu trưởng ký giúp Thủ trưởng yên tâm ký duyệt và kế toán bảo vệ chặt nghiệp vụ.',
    sourceNote: 'Biên soạn thực chiến Kiểm soát chi & Chứng từ',
  },
  {
    id: 'kt-tc-02',
    roleId: 'ke-toan',
    categoryId: 'thue-chung-tu',
    title: 'Soạn công văn giải trình với Cơ quan Thuế / Kho bạc Nhà nước',
    summary:
      'Soạn nhanh bản dự thảo công văn giải trình chênh lệch số liệu, hóa đơn điều chỉnh hoặc rút dự toán với văn phong hành chính chuẩn mực, chặt chẽ.',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Công văn giải trình', 'Thuế', 'Kho bạc', 'Thể thức NĐ 30'],
    promptTemplate: `Bạn là Kế toán trưởng giàu kinh nghiệm soạn thảo văn bản giải trình gửi cơ quan quản lý nhà nước (Cơ quan Thuế / Kho bạc Nhà nước).

Bối cảnh: Đơn vị tôi ([LOẠI ĐƠN VỊ]) cần gửi Công văn giải trình tới [CƠ QUAN TIẾP NHẬN] về vấn đề: [VẤN ĐỀ CẦN GIẢI TRÌNH].
Nguyên nhân thực tế: [NGUYÊN NHÂN].
Phương án khắc phục / đề nghị của đơn vị: [ĐỀ NGHỊ CỦA ĐƠN VỊ].

Hãy soạn bản dự thảo Công văn đúng thể thức văn bản hành chính Việt Nam (Nghị định 30/2020/NĐ-CP), văn phong trang trọng, khách quan, cầu thị, trình bày ngắn gọn trong 1 trang A4 gồm:
- Tiêu đề & Kính gửi
- Nêu ngắn gọn nội dung sự việc và thời điểm phát sinh
- Giải trình rõ nguyên nhân (không đổ lỗi cảm tính)
- Biện pháp đã khắc phục và cam kết thực hiện
- Danh mục tài liệu đính kèm minh chứng.
Các thông tin định danh (tên đơn vị, MST, số công văn) để trống trong ngoặc [___] để tôi tự điền.`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Cơ sở giáo dục công lập / Công ty TNHH thương mại',
        defaultValue: 'Đơn vị sự nghiệp công lập',
      },
      {
        key: 'CƠ QUAN TIẾP NHẬN',
        label: 'Cơ quan tiếp nhận',
        placeholder: 'VD: Chi cục Thuế khu vực / Kho bạc Nhà nước quận-huyện',
        defaultValue: 'Kho bạc Nhà nước địa phương',
      },
      {
        key: 'VẤN ĐỀ CẦN GIẢI TRÌNH',
        label: 'Vấn đề cần giải trình',
        placeholder: 'VD: Chênh lệch giữa tờ khai thuế GTGT quý và doanh thu hóa đơn điện tử do hóa đơn điều chỉnh giảm',
      },
      {
        key: 'NGUYÊN NHÂN',
        label: 'Nguyên nhân thực tế',
        placeholder: 'VD: Nhà cung cấp xuất hóa đơn điều chỉnh vào đầu tháng sau do sai đơn giá',
      },
      {
        key: 'ĐỀ NGHỊ CỦA ĐƠN VỊ',
        label: 'Đề nghị / hướng khắc phục',
        placeholder: 'VD: Đã nộp tờ khai bổ sung kèm chứng từ đối chiếu, kính đề nghị cơ quan chấp nhận giải trình',
      },
    ],
    usageTip:
      'Nguyên tắc vàng: AI chỉ tạo bản nháp khung văn bản. Kế toán luôn kiểm tra lại số hiệu thông tư, số liệu khớp tuyệt đối với sổ sách trước khi trình ký.',
    securityNote: 'Không điền MST thật, tên cá nhân hay số công văn nội bộ vào ô nhập khi dùng AI công cộng.',
    sourceNote: 'Tham khảo khung công văn NĐ 30 & Sổ tay Prompt AI (HS-12)',
  },
  {
    id: 'kt-tc-03',
    roleId: 'ke-toan',
    categoryId: 'thue-chung-tu',
    title: 'Xử lý tình huống hóa đơn điện tử sai sót (NĐ 123 & NĐ 70/2025)',
    summary:
      'Xác định nhanh nên lập Hóa đơn điều chỉnh hay Hóa đơn thay thế, cần lập Biên bản thỏa thuận và Mẫu 04/SS-HĐĐT hay không.',
    framework: 'RACE',
    recommendedAI: ['NotebookLM', 'ChatGPT', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Hóa đơn điện tử', 'Sai sót hóa đơn', 'NĐ 123', 'NĐ 70/2025'],
    promptTemplate: `Vai trò: Chuyên gia tư vấn Hóa đơn điện tử và Thuế tại Việt Nam (cập nhật Nghị định 123/2020/NĐ-CP và Nghị định 70/2025/NĐ-CP sửa đổi).

Tình huống sai sót hóa đơn:
- Loại sai sót: [LOẠI SAI SÓT]
- Trạng thái hóa đơn: [TRẠNG THÁI HÓA ĐƠN]
- Đã gửi cho người mua / đã kê khai thuế chưa: [TRẠNG THÁI KÊ KHAI]

Hãy hướng dẫn tôi rõ ràng theo 4 bước:
1. Trường hợp này xử lý theo cách nào là đúng luật nhất (Thông báo 04/SS-HĐĐT, lập Hóa đơn điều chỉnh, hay lập Hóa đơn thay thế)?
2. Các bên có bắt buộc lập Biên bản thỏa thuận ghi rõ sai sót trước khi xuất hóa đơn xử lý không?
3. Cách ghi chính xác dòng diễn giải trên hóa đơn điều chỉnh/thay thế.
4. Hướng dẫn kê khai bổ sung vào kỳ nào (kỳ gốc hay kỳ phát hiện) để không bị phạt chậm nộp / kê khai sai.`,
    variables: [
      {
        key: 'LOẠI SAI SÓT',
        label: 'Loại sai sót trên hóa đơn',
        placeholder: 'VD: Sai mã số thuế / Sai tên địa chỉ / Sai đơn giá số lượng / Sai thuế suất',
      },
      {
        key: 'TRẠNG THÁI HÓA ĐƠN',
        label: 'Trạng thái hóa đơn',
        placeholder: 'VD: Đã có mã của cơ quan thuế / Hóa đơn không có mã đã gửi dữ liệu lên thuế',
        defaultValue: 'Đã có mã của cơ quan thuế',
      },
      {
        key: 'TRẠNG THÁI KÊ KHAI',
        label: 'Tình trạng gửi & kê khai',
        placeholder: 'VD: Đã gửi cho người mua nhưng cả hai bên chưa kê khai thuế quý này',
      },
    ],
    usageTip:
      'Tải văn bản Nghị định 70/2025/NĐ-CP vào NotebookLM nếu bạn muốn AI đối chiếu từng điểm sửa đổi mới nhất so với NĐ 123.',
    sourceNote: 'Biên soạn thực chiến theo NĐ 123 & NĐ 70/2025',
  },
  {
    id: 'kt-bc-01',
    roleId: 'ke-toan',
    categoryId: 'bctc-thanh-tra',
    title: 'Phân tích nhanh biến động Báo cáo tài chính & dự thảo nhận xét',
    summary:
      'Đọc số liệu tổng hợp (đã ẩn danh) để AI chỉ ra các khoản mục tăng/giảm bất thường và viết đoạn nhận xét mạch lạc phục vụ họp giao ban/Hội đồng.',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Phân tích BCTC', 'Báo cáo Lãnh đạo', 'Biến động thu chi'],
    promptTemplate: `Bạn là chuyên gia phân tích tài chính & kế toán quản trị.

Dưới đây là bảng số liệu tổng hợp đã ẩn danh (đơn vị tính: triệu đồng) so sánh giữa [KỲ TRƯỚC] và [KỲ NÀY] của một [LOẠI ĐƠN VỊ]:
[DÁN BẢNG SỐ LIỆU TỔNG HỢP ĐÃ ẨN DANH]

Hãy giúp tôi:
1. Tính toán % tăng/giảm của từng chỉ tiêu và chỉ ra TOP 3 khoản mục biến động mạnh nhất cần giải trình.
2. Đặt ra 3–5 câu hỏi phản biện mà Lãnh đạo hoặc Đoàn kiểm toán chắc chắn sẽ hỏi khi nhìn vào bảng số liệu này.
3. Viết sẵn một đoạn tóm tắt nhận xét tài chính dài khoảng 150–200 chữ, văn phong súc tích, dễ hiểu cho người không chuyên về kế toán để tôi đưa vào báo cáo tổng kết.`,
    variables: [
      {
        key: 'KỲ TRƯỚC',
        label: 'Kỳ so sánh trước',
        placeholder: 'VD: Năm 2025 / Quý 3',
        defaultValue: 'Năm 2025',
      },
      {
        key: 'KỲ NÀY',
        label: 'Kỳ hiện tại',
        placeholder: 'VD: Năm 2026 / Quý 4',
        defaultValue: 'Năm 2026',
      },
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường học công lập / Doanh nghiệp dịch vụ',
        defaultValue: 'Đơn vị sự nghiệp giáo dục',
      },
      {
        key: 'DÁN BẢNG SỐ LIỆU TỔNG HỢP ĐÃ ẨN DANH',
        label: 'Bảng số liệu tổng hợp (đã ẩn danh)',
        placeholder: 'VD: Thu NSNN: 4.500 vs 4.800; Chi lương: 3.600 vs 3.950; Chi điện nước/VP: 320 vs 410...',
      },
    ],
    usageTip:
      'Chỉ dán các con số tổng hợp đã làm tròn (triệu đồng), không dán tên đơn vị thật hay danh sách chi tiết cá nhân.',
    securityNote: 'Ẩn danh tên đơn vị, mã quan hệ ngân sách và làm tròn số liệu trước khi dán vào AI.',
    sourceNote: 'Biên soạn thực chiến phân tích BCTC',
  },
  {
    id: 'kt-bc-02',
    roleId: 'ke-toan',
    categoryId: 'bctc-thanh-tra',
    title: 'Lập Checklist tự rà soát hồ sơ trước kỳ Thanh tra / Kiểm toán',
    summary:
      'Xây dựng bảng tự chấm rủi ro theo từng mảng (Ngân sách, Tự chủ, Tài sản công, Quỹ phụ huynh/Tài trợ, Thuế) để chủ động hoàn thiện sổ sách.',
    framework: 'RACE',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Chuyên sâu',
    tags: ['Thanh tra tài chính', 'Kiểm toán', 'Phòng ngừa rủi ro', 'Hồ sơ quyết toán'],
    promptTemplate: `Vai trò: Kiểm toán viên cao cấp chuyên kiểm toán các đơn vị [LOẠI ĐƠN VỊ].

Đơn vị tôi chuẩn bị đón đoàn kiểm tra/quyết toán tài chính cho giai đoạn [GIAI ĐOẠN KIỂM TRA].
Các mảng nghiệp vụ trọng tâm có phát sinh trong giai đoạn này: [CÁC MẢNG PHÁT SINH].

Hãy xây dựng cho tôi một "Bộ Checklist Tự Rà Soát Trước Thanh Tra" trình bày dạng bảng gồm:
| STT | Mảng nghiệp vụ | Hồ sơ/Sổ sách bắt buộc phải có | Lỗi sai phổ biến đoàn hay soi | Mức độ rủi ro (Cao/TB) |

Cuối bảng, đề xuất lộ trình sắp xếp kẹp chứng từ khoa học trong 3 ngày để khi đoàn hỏi đến khoản mục nào là rút hồ sơ trình ngay được trong 1 phút.`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Cơ sở giáo dục công lập / UBND xã-phường / Doanh nghiệp SME',
        defaultValue: 'Cơ sở giáo dục công lập',
      },
      {
        key: 'GIAI ĐOẠN KIỂM TRA',
        label: 'Niên độ kiểm tra',
        placeholder: 'VD: Năm tài chính 2025–2026',
        defaultValue: 'Năm tài chính 2025–2026',
      },
      {
        key: 'CÁC MẢNG PHÁT SINH',
        label: 'Các mảng phát sinh chính',
        placeholder: 'VD: Chi lương & phụ cấp, sửa chữa nhỏ, mua sắm thiết bị, thu dịch vụ bán trú, tài trợ TT 16, quỹ phụ huynh TT 55',
        defaultValue: 'Chi thường xuyên NSNN, sửa chữa nhỏ, mua sắm thiết bị, quản lý tài sản công, nguồn thu dịch vụ & tài trợ',
      },
    ],
    usageTip:
      'Dùng checklist này rà soát định kỳ cuối mỗi quý sẽ giúp cuối năm khóa sổ và quyết toán cực kỳ nhẹ nhàng.',
    sourceNote: 'Biên soạn thực chiến chuẩn bị Thanh tra / Kiểm toán',
  },
  {
    id: 'kt-bc-03',
    roleId: 'ke-toan',
    categoryId: 'bctc-thanh-tra',
    title: 'Viết dự thảo Thuyết minh Báo cáo tài chính rõ ràng, đúng chuẩn',
    summary:
      'Chuyển hóa các gạch đầu dòng về chính sách kế toán, biến động tài sản và công nợ thành lời văn Thuyết minh BCTC mạch lạc, chuyên nghiệp.',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Thuyết minh BCTC', 'Quyết toán năm', 'Soạn thảo báo cáo'],
    promptTemplate: `Bạn là Kế toán trưởng giàu kinh nghiệm lập Báo cáo tài chính năm theo [CHẾ ĐỘ KẾ TOÁN ÁP DỤNG].

Hãy giúp tôi viết dự thảo lời văn cho mục "[MỤC THUYẾT MINH CẦN VIẾT]" trong Thuyết minh Báo cáo tài chính năm [NĂM BÁO CÁO] dựa trên các ý chính sau:
[CÁC Ý CHÍNH & SỐ LIỆU TÓM TẮT]

Yêu cầu:
- Ngôn từ chuẩn mực kế toán Việt Nam, ngắn gọn, súc tích, không viết lan man.
- Chia tiểu mục rõ ràng, dễ đối chiếu với các chỉ tiêu trên Báo cáo tình hình tài chính và Báo cáo kết quả hoạt động.
- Đánh dấu [CẦN BỔ SUNG SỐ LIỆU] ở những chỗ còn thiếu thông tin để tôi tự kiểm tra và điền nốt.`,
    variables: [
      {
        key: 'CHẾ ĐỘ KẾ TOÁN ÁP DỤNG',
        label: 'Chế độ kế toán áp dụng',
        placeholder: 'VD: Thông tư 24/2024/TT-BTC / Thông tư 200 / Thông tư 133',
        defaultValue: 'Thông tư 24/2024/TT-BTC',
      },
      {
        key: 'MỤC THUYẾT MINH CẦN VIẾT',
        label: 'Mục thuyết minh cần viết',
        placeholder: 'VD: Chính sách kế toán áp dụng / Thuyết minh biến động TSCĐ & Nguồn kinh phí',
        defaultValue: 'Thuyết minh biến động Tài sản cố định và Nguồn kinh phí trong năm',
      },
      {
        key: 'NĂM BÁO CÁO',
        label: 'Năm báo cáo',
        placeholder: 'VD: 2026',
        defaultValue: '2026',
      },
      {
        key: 'CÁC Ý CHÍNH & SỐ LIỆU TÓM TẮT',
        label: 'Các ý chính cần đưa vào',
        placeholder: 'VD: Đầu năm tổng nguyên giá 12 tỷ; trong năm mua mới 450tr, thanh lý 120tr; áp dụng tỷ lệ hao mòn theo TT 141...',
      },
    ],
    usageTip:
      'Làm từng phần nhỏ (Chính sách kế toán → Tiền & Công nợ → TSCĐ → Thu/Chi) sẽ cho bản thuyết minh chi tiết và chính xác hơn viết gộp 1 lần.',
    sourceNote: 'Biên soạn thực chiến Thuyết minh BCTC',
  },
  {
    id: 'kt-em-01',
    roleId: 'ke-toan',
    categoryId: 'email-cong-van',
    title: 'Soạn tin nhắn / Email nhắc nộp chứng từ hoàn ứng lịch sự, đúng hạn',
    summary:
      'Viết thông báo gửi đồng nghiệp, giáo viên hoặc các phòng ban nhắc nộp hóa đơn thanh toán/hoàn ứng vừa mềm mỏng giữ hòa khí, vừa rõ mốc thời gian khóa sổ.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Hoàn ứng', 'Nhắc chứng từ', 'Email nội bộ', 'Tin nhắn Zalo'],
    promptTemplate: `Bạn là Kế toán viên chuyên nghiệp, giao tiếp khéo léo và rõ ràng.

Hãy giúp tôi soạn [HÌNH THỨC GỬI] gửi tới [ĐỐI TƯỢNG NHẬN] để nhắc hoàn thiện chứng từ thanh toán / hoàn ứng cho hoạt động [TÊN HOẠT ĐỘNG].
Hạn chót nộp hồ sơ: [HẠN CHÓT].
Các giấy tờ cần nộp gồm: [DANH SÁCH GIẤY TỜ].

Yêu cầu:
- Giọng điệu lịch sự, tôn trọng, hỗ trợ đồng nghiệp nhưng thể hiện rõ tính cấp thiết của mốc khóa sổ Kho bạc / kế toán.
- Đưa ra 2 phiên bản: (1) Phiên bản ngắn gọn ~5 dòng để gửi nhanh vào nhóm Zalo cơ quan; (2) Phiên bản đầy đủ, trang trọng để gửi qua Email công vụ.`,
    variables: [
      {
        key: 'HÌNH THỨC GỬI',
        label: 'Hình thức gửi',
        placeholder: 'VD: Tin nhắn nhóm Zalo & Email nội bộ',
        defaultValue: 'Tin nhắn nhóm Zalo và Email nội bộ',
      },
      {
        key: 'ĐỐI TƯỢNG NHẬN',
        label: 'Đối tượng nhận',
        placeholder: 'VD: Quý thầy/cô phụ trách các tổ chuyên môn / Cán bộ các phòng ban',
        defaultValue: 'Quý thầy/cô và các tổ chuyên môn',
      },
      {
        key: 'TÊN HOẠT ĐỘNG',
        label: 'Tên hoạt động cần hoàn ứng',
        placeholder: 'VD: Chương trình ngoại khóa tháng 11 / Mua văn phòng phẩm quý IV',
      },
      {
        key: 'HẠN CHÓT',
        label: 'Hạn chót nộp hồ sơ',
        placeholder: 'VD: 16h00 thứ Sáu ngày 15/12',
      },
      {
        key: 'DANH SÁCH GIẤY TỜ',
        label: 'Giấy tờ cần nộp',
        placeholder: 'VD: Hóa đơn điện tử (PDF/XML), giấy đề nghị thanh toán, danh sách ký nhận',
        defaultValue: 'Hóa đơn điện tử hợp lệ, bảng kê chi tiết và biên bản nghiệm thu/ký nhận',
      },
    ],
    usageTip:
      'Phiên bản Zalo ngắn gọn giúp đồng nghiệp đọc là làm theo ngay mà không cảm thấy bị "giục gắt".',
    sourceNote: 'Biên soạn thực chiến giao tiếp nội bộ Kế toán',
  },
  {
    id: 'kt-em-02',
    roleId: 'ke-toan',
    categoryId: 'email-cong-van',
    title: 'Tóm tắt Thông tư / Nghị định tài chính mới thành 1 trang báo cáo Lãnh đạo',
    summary:
      'Chuyển văn bản pháp quy dài hàng chục trang thành bản tóm tắt 1 trang dễ hiểu: cái gì đổi, ảnh hưởng gì đến đơn vị và cần làm gì ngay.',
    framework: 'RACE',
    recommendedAI: ['NotebookLM', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Tóm tắt văn bản', 'Báo cáo Hiệu trưởng', 'Cập nhật pháp lý'],
    promptTemplate: `Vai trò: Kế toán viên tham mưu tổng hợp cho Thủ trưởng đơn vị ([CHỨC DANH LÃNH ĐẠO]).

Tôi cần tóm tắt nhanh những điểm mới cốt lõi của văn bản: [TÊN VĂN BẢN PHÁP QUY] (hoặc dựa trên đoạn văn bản tôi dán kèm bên dưới) để báo cáo [CHỨC DANH LÃNH ĐẠO] nắm bắt trong 3 phút.

Nội dung trích đoạn văn bản (nếu có): [DÁN ĐOẠN VĂN BẢN HOẶC GHI "TÓM TẮT THEO HIỂU BIẾT CHUNG"].

Hãy trình bày gọn trong tối đa 1 trang theo đúng 4 mục:
1. Văn bản này thay thế quy định cũ nào và có hiệu lực từ ngày nào?
2. 3–5 điểm thay đổi ảnh hưởng TRỰC TIẾP tới đơn vị chúng ta (dùng ngôn ngữ đời thường, tránh thuật ngữ kế toán nặng nề).
3. Những đầu việc đơn vị cần điều chỉnh ngay (quy chế nội bộ, phần mềm, biểu mẫu).
4. Đề xuất của bộ phận Kế toán trình Lãnh đạo phê duyệt.`,
    variables: [
      {
        key: 'CHỨC DANH LÃNH ĐẠO',
        label: 'Người nhận báo cáo',
        placeholder: 'VD: Hiệu trưởng / Giám đốc / Chủ tịch UBND xã',
        defaultValue: 'Ban Giám hiệu nhà trường',
      },
      {
        key: 'TÊN VĂN BẢN PHÁP QUY',
        label: 'Tên Thông tư / Nghị định',
        placeholder: 'VD: Thông tư 141/2025/TT-BTC về quản lý, tính hao mòn TSCĐ',
      },
      {
        key: 'DÁN ĐOẠN VĂN BẢN HOẶC GHI "TÓM TẮT THEO HIỂU BIẾT CHUNG"',
        label: 'Đoạn văn bản đính kèm (tùy chọn)',
        placeholder: 'Dán các điều khoản quan trọng vào đây để AI tóm tắt chuẩn 100%, không suy diễn',
        defaultValue: 'Tóm tắt theo nội dung chính của văn bản và nhắc các điều khoản cần kiểm chứng lại bản gốc',
      },
    ],
    usageTip:
      'Tải toàn văn file PDF văn bản lên NotebookLM hoặc Claude rồi chạy Prompt này sẽ giúp Lãnh đạo đánh giá rất cao năng lực tham mưu của kế toán.',
    sourceNote: 'Biên soạn thực chiến tham mưu pháp lý Kế toán',
  },
  {
    id: 'kt-em-03',
    roleId: 'ke-toan',
    categoryId: 'email-cong-van',
    title: 'Rà soát & đề xuất cập nhật Quy chế chi tiêu nội bộ đầu năm',
    summary:
      'Kiểm tra các điều khoản còn thiếu hoặc lỗi thời trong Quy chế chi tiêu nội bộ, gợi ý câu chữ chặt chẽ để đảm bảo cơ sở pháp lý cho mọi khoản chi.',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Quy chế chi tiêu nội bộ', 'Định mức chi', 'Tự chủ tài chính'],
    promptTemplate: `Bạn là chuyên gia tư vấn Quản trị tài chính công và xây dựng Quy chế chi tiêu nội bộ cho đơn vị [LOẠI ĐƠN VỊ].

Đơn vị tôi đang rà soát để sửa đổi, bổ sung Quy chế chi tiêu nội bộ năm [NĂM ÁP DỤNG] cho các khoản mục sau:
[CÁC KHOẢN MỤC CẦN BỔ SUNG / ĐIỀU CHỈNH]

Hãy hỗ trợ tôi:
1. Gợi ý dự thảo câu chữ điều khoản quy định chặt chẽ, rõ định mức trần, rõ điều kiện thanh toán và rõ chứng từ đi kèm cho từng khoản mục nêu trên.
2. Liệt kê 5 điểm hay bị thiếu trong Quy chế chi tiêu nội bộ khiến kế toán gặp khó khi thanh toán thực tế (như công tác phí, làm thêm giờ, sửa chữa nhỏ, chi hội nghị, phúc lợi).
3. Nhắc rõ các căn cứ pháp lý (Nghị định tự chủ, thông tư định mức địa phương) mà đơn vị cần rà lại để đảm bảo không quy định vượt khung của Nhà nước và HĐND tỉnh/thành phố.`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường THPT công lập / Trường Tiểu học / Cơ quan hành chính',
        defaultValue: 'Trường học công lập',
      },
      {
        key: 'NĂM ÁP DỤNG',
        label: 'Năm áp dụng',
        placeholder: 'VD: 2026',
        defaultValue: '2026',
      },
      {
        key: 'CÁC KHOẢN MỤC CẦN BỔ SUNG / ĐIỀU CHỈNH',
        label: 'Khoản mục cần cập nhật',
        placeholder: 'VD: Định mức chi văn phòng phẩm, công tác phí tập huấn, hỗ trợ công nghệ thông tin & phần mềm, chi sửa chữa nhỏ',
      },
    ],
    usageTip:
      'Mọi khoản chi nằm rõ trong Quy chế chi tiêu nội bộ đã thông qua Hội nghị CBVC đầu năm là "tấm khiên" pháp lý quan trọng nhất cho cả Hiệu trưởng và Kế toán.',
    sourceNote: 'Biên soạn thực chiến Quản trị tài chính đơn vị SNCL',
  },
];

// =============================================================================
// 2. BỘ 12 PROMPT CƠ BẢN CHỌN LỌC CHO GIÁO VIÊN
// (Chắt lọc từ Sổ tay AI RMIT–Bộ GD&ĐT & Sổ tay Prompt AI – TS. Trần Quyết Thắng)
// =============================================================================
export const TEACHER_PROMPTS: PromptItem[] = [
  {
    id: 'gv-ga-01',
    roleId: 'giao-vien',
    categoryId: 'giao-an-slide',
    title: 'Soạn Kế hoạch bài dạy (Giáo án) có bảng tiến trình & phân bổ thời gian',
    summary:
      'Tạo khung giáo án 1 tiết học chuẩn 45 phút (hoặc 35 phút Tiểu học) gồm mục tiêu, 4 hoạt động cốt lõi và bảng phân bổ thời gian dễ áp dụng ngay.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Giáo án', 'Kế hoạch bài dạy', 'CV 5512', 'Tiến trình dạy học'],
    promptTemplate: `Hãy đóng vai giáo viên giàu kinh nghiệm sư phạm, am hiểu chương trình GDPT 2018.

Hãy giúp tôi soạn Kế hoạch bài dạy cho một tiết học với thông tin sau:
- Môn học & Lớp: [MÔN HỌC VÀ LỚP] (bộ sách: [BỘ SÁCH GIÁO KHOA])
- Tên bài học: [TÊN BÀI HỌC]
- Thời lượng: [THỜI LƯỢNG TIẾT HỌC]
- Đặc điểm học sinh lớp tôi: [ĐẶC ĐIỂM LỚP HỌC]

Yêu cầu cấu trúc đầu ra:
1. Mục tiêu bài học (Kiến thức, Năng lực, Phẩm chất) viết ngắn gọn, đo lường được.
2. Chuẩn bị của giáo viên và học sinh.
3. Bảng tiến trình 4 hoạt động (Khởi động – Hình thành kiến thức – Luyện tập – Vận dụng) gồm các cột: Hoạt động | Thời gian | Hoạt động của GV | Hoạt động của HS | Sản phẩm dự kiến.
4. Một câu hỏi mở gợi tư duy cuối tiết để học sinh tự liên hệ thực tế.`,
    variables: [
      {
        key: 'MÔN HỌC VÀ LỚP',
        label: 'Môn học & Lớp',
        placeholder: 'VD: Khoa học tự nhiên lớp 7 / Toán lớp 4 / Ngữ văn lớp 10',
        defaultValue: 'Toán lớp 5',
      },
      {
        key: 'BỘ SÁCH GIÁO KHOA',
        label: 'Bộ sách giáo khoa',
        placeholder: 'VD: Kết nối tri thức / Cánh Diều / Chân trời sáng tạo',
        defaultValue: 'Kết nối tri thức với cuộc sống',
      },
      {
        key: 'TÊN BÀI HỌC',
        label: 'Tên bài học',
        placeholder: 'VD: Diện tích hình tam giác / Luyện tập về động từ',
      },
      {
        key: 'THỜI LƯỢNG TIẾT HỌC',
        label: 'Thời lượng',
        placeholder: 'VD: 35 phút (Tiểu học) hoặc 45 phút (THCS/THPT)',
        defaultValue: '45 phút',
      },
      {
        key: 'ĐẶC ĐIỂM LỚP HỌC',
        label: 'Đặc điểm lớp học',
        placeholder: 'VD: 38 học sinh, trình độ không đều, thích hoạt động nhóm và trò chơi',
        defaultValue: 'Học sinh năng động, trình độ không đồng đều, cần nhiều ví dụ trực quan',
      },
    ],
    usageTip:
      'Nếu muốn giáo án bám sát từng dòng sách giáo khoa, hãy chụp ảnh trang sách hoặc dán đoạn nội dung bài học vào cuối Prompt trước khi gửi.',
    sourceNote: 'Tham khảo Mục 2.1 Sổ tay AI Nhà giáo (RMIT – Bộ GD&ĐT) & GD-04 Sổ tay Prompt AI',
  },
  {
    id: 'gv-ga-02',
    roleId: 'giao-vien',
    categoryId: 'giao-an-slide',
    title: 'Chuyển giáo án thành dàn ý Slide cô đọng kèm ghi chú thuyết trình',
    summary:
      'Tách nội dung bài giảng thành 8–12 slide trình chiếu ít chữ, rõ trọng tâm, kèm gợi ý hình minh họa và lời giảng tự nhiên cho từng slide.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Slide PowerPoint', 'Avina', 'Gamma', 'Canva AI'],
    promptTemplate: `Bạn là chuyên gia thiết kế bài giảng trực quan và sư phạm số.

Tôi cần chuyển nội dung bài học "[TÊN BÀI HỌC]" (môn [MÔN VÀ LỚP]) thành bộ dàn ý gồm khoảng [SỐ LƯỢNG SLIDE] slide để thiết kế trên PowerPoint / Avina / Canva.

Tóm tắt nội dung chính bài học (hoặc dán giáo án):
[NỘI DUNG BÀI HỌC]

Hãy trình bày từng slide theo đúng 4 dòng gọn gàng:
- Tiêu đề slide (ngắn gọn ≤ 10 từ)
- Nội dung hiển thị trên slide (tối đa 3–4 gạch đầu dòng, mỗi dòng ≤ 12 từ, KHÔNG viết đoạn văn dài)
- Gợi ý hình ảnh / sơ đồ / hoạt động tương tác nên chèn
- Ghi chú lời giảng (2–3 câu tự nhiên để giáo viên dẫn dắt trên lớp).`,
    variables: [
      {
        key: 'TÊN BÀI HỌC',
        label: 'Tên bài học',
        placeholder: 'VD: Vòng tuần hoàn của nước trong tự nhiên',
      },
      {
        key: 'MÔN VÀ LỚP',
        label: 'Môn & Lớp',
        placeholder: 'VD: Khoa học lớp 4 / Địa lí lớp 8',
        defaultValue: 'Khoa học tự nhiên lớp 6',
      },
      {
        key: 'SỐ LƯỢNG SLIDE',
        label: 'Số slide mong muốn',
        placeholder: 'VD: 10',
        defaultValue: '10',
      },
      {
        key: 'NỘI DUNG BÀI HỌC',
        label: 'Ý chính hoặc nội dung giáo án',
        placeholder: 'Dán các đề mục chính của bài học vào đây...',
      },
    ],
    usageTip:
      'Sau khi có dàn ý này, thầy/cô có thể dán thẳng vào Canva AI, Gamma hoặc đưa vào Avina Authoring Tool để tạo bài giảng tương tác cực nhanh.',
    sourceNote: 'Tham khảo GD-07/GD-08 Sổ tay Prompt AI (TS. Trần Quyết Thắng) & Mục 2.2 Sổ tay AI RMIT–Bộ GD&ĐT',
  },
  {
    id: 'gv-ga-03',
    roleId: 'giao-vien',
    categoryId: 'giao-an-slide',
    title: 'Thiết kế hoạt động học tích cực & trò chơi khởi động 5–10 phút',
    summary:
      'Gợi ý 3 ý tưởng khởi động hoặc thảo luận nhóm gần gũi thực tế, dễ tổ chức ngay trong lớp học bình thường mà không cần đạo cụ cầu kỳ.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Khởi động', 'Trò chơi học tập', 'Dạy học tích cực'],
    promptTemplate: `Đóng vai chuyên gia phương pháp dạy học tích cực cho bậc [CẤP HỌC].

Tôi chuẩn bị dạy bài "[TÊN BÀI HỌC]" môn [MÔN HỌC]. Tôi muốn tạo không khí hào hứng ngay đầu giờ hoặc giữa tiết trong thời lượng [THỜI LƯỢNG] phút.
Điều kiện lớp học: [ĐIỀU KIỆN LỚP HỌC].

Hãy đề xuất giúp tôi 3 hoạt động/trò chơi học tập khác nhau (ví dụ: đố vui tình huống, ghép cặp nhanh, trạm học tập). Với mỗi phương án ghi rõ:
1. Tên hoạt động & mục tiêu kết nối vào bài học.
2. Luật chơi / cách tổ chức trong 4 bước ngắn.
3. 3–5 câu hỏi hoặc tình huống mẫu dùng được ngay.
4. Cách chốt kiến thức sau khi kết thúc trò chơi (1 phút).`,
    variables: [
      {
        key: 'CẤP HỌC',
        label: 'Cấp học',
        placeholder: 'VD: Tiểu học / THCS / THPT / Mầm non',
        defaultValue: 'THCS',
      },
      {
        key: 'TÊN BÀI HỌC',
        label: 'Tên bài học',
        placeholder: 'VD: Bảo vệ môi trường / Phép nhân phân số',
      },
      {
        key: 'MÔN HỌC',
        label: 'Môn học',
        placeholder: 'VD: Giáo dục công dân / Toán / Tiếng Anh',
      },
      {
        key: 'THỜI LƯỢNG',
        label: 'Thời lượng (phút)',
        placeholder: 'VD: 5–7',
        defaultValue: '5–7',
      },
      {
        key: 'ĐIỀU KIỆN LỚP HỌC',
        label: 'Thiết bị sẵn có trong lớp',
        placeholder: 'VD: Chỉ có bảng phấn và tivi/máy chiếu, học sinh không dùng điện thoại',
        defaultValue: 'Có máy chiếu/tivi và bảng phấn, học sinh không mang điện thoại',
      },
    ],
    usageTip:
      'Nêu rõ "học sinh không dùng điện thoại" hoặc "có máy chiếu" sẽ giúp AI gợi ý trò chơi sát thực tế lớp học Việt Nam.',
    sourceNote: 'Tham khảo GD-05 Sổ tay Prompt AI & Chương 4 Sổ tay AI Nhà giáo (RMIT–Bộ GD&ĐT)',
  },
  {
    id: 'gv-kt-01',
    roleId: 'giao-vien',
    categoryId: 'kiem-tra-rubric',
    title: 'Ra đề trắc nghiệm bám sát SGK & Ma trận (Chống AI bịa kiến thức)',
    summary:
      'Dùng cấu trúc 4 khối #NGỮ CẢNH / #HƯỚNG DẪN / #DỮ LIỆU / #YÊU CẦU để AI tạo câu hỏi theo đúng mức độ Nhận biết – Thông hiểu – Vận dụng.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude', 'NotebookLM'],
    difficulty: 'Cơ bản',
    tags: ['Ra đề thi', 'Ma trận đề', 'Trắc nghiệm', 'Chống ảo giác AI'],
    promptTemplate: `#NGỮ CẢNH
Bạn là giáo viên môn [MÔN VÀ LỚP] giàu kinh nghiệm ra đề kiểm tra đánh giá theo định hướng phát triển năng lực.

#HƯỚNG DẪN
Hãy tạo bộ câu hỏi trắc nghiệm 4 lựa chọn (A, B, C, D) CHỈ DỰA TRÊN tài liệu học tập tôi cung cấp ở phần #DỮ LIỆU bên dưới. Không đưa kiến thức ngoài tài liệu.

#DỮ LIỆU
[DÁN ĐOẠN BÀI HỌC / KIẾN THỨC TRỌNG TÂM TỪ SGK]

#YÊU CẦU
- Tổng số câu: [TỔNG SỐ CÂU] câu, phân bổ theo ma trận: [PHÂN BỔ MỨC ĐỘ].
- Mỗi câu có đúng 1 đáp án đúng, các phương án nhiễu hợp lý, độ dài tương đương nhau.
- Trình bày cuối cùng gồm: Bảng đáp án + Giải thích ngắn gọn 1 câu cho từng đáp án đúng + Ghi rõ mức độ nhận thức của từng câu.`,
    variables: [
      {
        key: 'MÔN VÀ LỚP',
        label: 'Môn & Lớp',
        placeholder: 'VD: Lịch sử và Địa lí lớp 6 / Sinh học lớp 9',
        defaultValue: 'Khoa học tự nhiên lớp 8',
      },
      {
        key: 'TỔNG SỐ CÂU',
        label: 'Tổng số câu hỏi',
        placeholder: 'VD: 10',
        defaultValue: '10',
      },
      {
        key: 'PHÂN BỔ MỨC ĐỘ',
        label: 'Phân bổ mức độ nhận thức',
        placeholder: 'VD: 5 Nhận biết, 3 Thông hiểu, 2 Vận dụng',
        defaultValue: '5 Nhận biết, 3 Thông hiểu, 2 Vận dụng',
      },
      {
        key: 'DÁN ĐOẠN BÀI HỌC / KIẾN THỨC TRỌNG TÂM TỪ SGK',
        label: 'Nội dung kiến thức gốc từ SGK',
        placeholder: 'Dán văn bản bài học vào đây để AI không bịa kiến thức ngoài chương trình...',
      },
    ],
    usageTip:
      'Khung 4 khối (#NGỮ CẢNH / #HƯỚNG DẪN / #DỮ LIỆU / #YÊU CẦU) là kỹ thuật chuẩn giúp AI bám sát 100% nội dung SGK khi ra đề.',
    sourceNote: 'Tham khảo Mục 3.2 Sổ tay AI Nhà giáo (RMIT & Bộ GD&ĐT – ieeai.net/SoTayAi)',
  },
  {
    id: 'gv-kt-02',
    roleId: 'giao-vien',
    categoryId: 'kiem-tra-rubric',
    title: 'Xây dựng bảng tiêu chí đánh giá (Rubric 4 mức độ) rõ ràng',
    summary:
      'Tạo bảng Rubric chấm bài thuyết trình, sản phẩm nhóm, bài thực hành hoặc bài viết với mô tả rõ ràng ở 4 mức từ Chưa đạt đến Rất tốt.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Rubric', 'Đánh giá quá trình', 'Thang điểm', 'Sản phẩm học tập'],
    promptTemplate: `Đóng vai chuyên gia kiểm tra đánh giá giáo dục phổ thông.

Hãy xây dựng một bảng tiêu chí đánh giá (Rubric) dành cho học sinh [LỚP / CẤP HỌC] thực hiện nhiệm vụ: "[TÊN NHIỆM VỤ / SẢN PHẨM ĐÁNH GIÁ]" (môn [MÔN HỌC]).
Tổng điểm: [TỔNG ĐIỂM].

Yêu cầu trình bày dạng bảng gồm 4 mức độ (Rất tốt – Tốt – Đạt – Chưa đạt) với 4–5 tiêu chí cốt lõi (ví dụ: Nội dung kiến thức, Trình bày/Sáng tạo, Hợp tác nhóm, Đúng hạn).
Mô tả ở mỗi ô phải cụ thể, quan sát và chấm điểm được ngay, tránh dùng từ chung chung như "làm tốt" hay "khá ổn".`,
    variables: [
      {
        key: 'LỚP / CẤP HỌC',
        label: 'Lớp / Cấp học',
        placeholder: 'VD: Học sinh lớp 7 / Học sinh lớp 11',
        defaultValue: 'Học sinh lớp 7',
      },
      {
        key: 'MÔN HỌC',
        label: 'Môn học',
        placeholder: 'VD: Ngữ văn / Tin học / Khoa học tự nhiên',
      },
      {
        key: 'TÊN NHIỆM VỤ / SẢN PHẨM ĐÁNH GIÁ',
        label: 'Sản phẩm / nhiệm vụ cần chấm',
        placeholder: 'VD: Poster tuyên truyền bảo vệ nguồn nước / Bài thuyết trình nhóm 5 phút',
      },
      {
        key: 'TỔNG ĐIỂM',
        label: 'Thang điểm',
        placeholder: 'VD: 10 điểm (hoặc đánh giá bằng nhận xét Đạt/Chưa đạt)',
        defaultValue: '10 điểm',
      },
    ],
    usageTip:
      'Gửi bảng Rubric này cho học sinh TRƯỚC khi giao bài giúp các em biết rõ cần làm gì để đạt điểm cao và giảm thắc mắc khi chấm điểm.',
    sourceNote: 'Tham khảo Mục 3.4 Sổ tay AI Nhà giáo (RMIT & Bộ GD&ĐT)',
  },
  {
    id: 'gv-kt-03',
    roleId: 'giao-vien',
    categoryId: 'kiem-tra-rubric',
    title: 'Viết nhận xét học sinh / học bạ mang tính khích lệ (Cấu trúc 3 phần)',
    summary:
      'Tạo lời nhận xét cá nhân hóa, chân thành và xây dựng theo đúng 3 phần: Điểm mạnh – Điểm cần cải thiện – 1 gợi ý hành động cụ thể.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Nhận xét học bạ', 'Phản hồi học sinh', 'TT 27 / TT 22'],
    promptTemplate: `Bạn là giáo viên tâm lý, luôn viết nhận xét mang tính khích lệ và giúp học sinh tiến bộ.

Hãy viết lời nhận xét ngắn gọn (2–3 câu, khoảng 35–50 từ) cho [MỤC ĐÍCH NHẬN XÉT] của học sinh (đã ẩn danh là HS-01, học lớp [LỚP]):
- Điểm mạnh quan sát được: [ĐIỂM MẠNH]
- Điểm cần rèn thêm: [ĐIỂM CẦN CẢI THIỆN]

Yêu cầu:
- Cấu trúc rõ 3 ý: (1) Ghi nhận điểm mạnh cụ thể, (2) Góp ý nhẹ nhàng điểm cần khắc phục, (3) Đề xuất 1 việc nhỏ học sinh có thể làm ngay.
- Ngôn từ ấm áp, tự nhiên như lời giáo viên Việt Nam, không sáo rỗng hay lặp mẫu máy móc.
- Gợi ý 3 cách diễn đạt khác nhau để tôi chọn câu phù hợp nhất.`,
    variables: [
      {
        key: 'MỤC ĐÍCH NHẬN XÉT',
        label: 'Mục đích nhận xét',
        placeholder: 'VD: Học bạ cuối học kỳ / Nhận xét bài kiểm tra giữa kỳ',
        defaultValue: 'Nhận xét học bạ cuối kỳ',
      },
      {
        key: 'LỚP',
        label: 'Khối lớp',
        placeholder: 'VD: Lớp 4 / Lớp 8',
        defaultValue: 'Lớp 5',
      },
      {
        key: 'ĐIỂM MẠNH',
        label: 'Điểm mạnh của học sinh',
        placeholder: 'VD: Chăm phát biểu, tính toán nhanh, chữ viết sạch đẹp',
      },
      {
        key: 'ĐIỂM CẦN CẢI THIỆN',
        label: 'Điểm cần rèn thêm',
        placeholder: 'VD: Đôi khi đọc đề vội, cần kiểm tra lại phép tính trước khi nộp bài',
      },
    ],
    usageTip:
      'Có thể nhập 1 danh sách ẩn danh (HS-01, HS-02, HS-03...) kèm 2 gạch đầu dòng đặc điểm để AI gợi ý lời nhận xét đa dạng cho cả nhóm học sinh.',
    securityNote: 'Tuyệt đối KHÔNG ghi họ tên thật, ngày sinh hay mã định danh của học sinh khi dán vào AI.',
    sourceNote: 'Tham khảo Mục 3.6 Sổ tay AI Nhà giáo (RMIT – Bộ GD&ĐT) & GD-17 Sổ tay Prompt AI',
  },
  {
    id: 'gv-hl-01',
    roleId: 'giao-vien',
    categoryId: 'hoc-lieu-tuong-tac',
    title: 'Tạo phiếu bài tập phân hóa theo 3 nhóm trình độ học sinh',
    summary:
      'Từ cùng một mục tiêu bài học, tự động tách thành 3 phiếu bài tập phù hợp học sinh cần củng cố, học sinh đạt chuẩn và học sinh khá giỏi.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Phiếu bài tập', 'Dạy học phân hóa', 'Học liệu'],
    promptTemplate: `Bạn là giáo viên môn [MÔN VÀ LỚP] có kinh nghiệm dạy học phân hóa theo năng lực học sinh.

Chủ đề bài học: [TÊN CHỦ ĐỀ / BÀI HỌC].
Mục tiêu trọng tâm: [MỤC TIÊU CẦN ĐẠT].

Hãy thiết kế 3 phiếu học tập ngắn gọn (mỗi phiếu làm trong khoảng 10 phút) cho 3 nhóm học sinh:
- Phiếu 1 (Cơ bản – Cần hỗ trợ): Có ví dụ mẫu điền sẵn và 3 bài tập nền tảng, gợi ý từng bước.
- Phiếu 2 (Tiêu chuẩn): 3–4 bài tập vận dụng trực tiếp kiến thức bài học.
- Phiếu 3 (Mở rộng – Thử thách): 2 bài tập tình huống thực tế hoặc câu hỏi mở phát triển tư duy phản biện.

Kèm đáp án ngắn gọn ở cuối để giáo viên thuận tiện chữa bài.`,
    variables: [
      {
        key: 'MÔN VÀ LỚP',
        label: 'Môn & Lớp',
        placeholder: 'VD: Toán lớp 6 / Tiếng Anh lớp 5',
        defaultValue: 'Toán lớp 6',
      },
      {
        key: 'TÊN CHỦ ĐỀ / BÀI HỌC',
        label: 'Chủ đề bài học',
        placeholder: 'VD: Cộng trừ số nguyên / Thì hiện tại đơn',
      },
      {
        key: 'MỤC TIÊU CẦN ĐẠT',
        label: 'Mục tiêu trọng tâm',
        placeholder: 'VD: Học sinh thực hiện đúng phép cộng hai số nguyên khác dấu và giải bài toán thực tế',
      },
    ],
    usageTip:
      'Rất hữu ích cho tiết luyện tập hoặc phụ đạo học sinh cuối buổi để em nào cũng có bài vừa sức làm được.',
    sourceNote: 'Biên soạn từ khung học liệu phân hóa (Chương trình AI Sư phạm – Hương Việt)',
  },
  {
    id: 'gv-hl-02',
    roleId: 'giao-vien',
    categoryId: 'hoc-lieu-tuong-tac',
    title: 'Tóm tắt bài học thành Phiếu ôn tập 1 trang & sơ đồ ý chính',
    summary:
      'Biến kiến thức một chương hoặc một bài dài thành tờ tóm tắt 1 trang dễ nhớ, có sơ đồ nhánh (Mindmap dạng chữ) và 5 câu tự kiểm tra.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Gemini', 'NotebookLM'],
    difficulty: 'Cơ bản',
    tags: ['Ôn tập', 'Tóm tắt kiến thức', 'Mindmap', 'Tài liệu học sinh'],
    promptTemplate: `Đóng vai giáo viên môn [MÔN VÀ LỚP] giỏi hệ thống hóa kiến thức cho học sinh ôn thi.

Hãy chuyển nội dung bài/chương "[TÊN BÀI / CHƯƠNG]" (dán bên dưới) thành một "Tờ ôn tập 1 trang" thân thiện, dễ thuộc:
[NỘI DUNG CẦN TÓM TẮT]

Yêu cầu trình bày:
1. Sơ đồ cây kiến thức (dạng gạch đầu dòng phân cấp 2–3 tầng) để học sinh nhìn phát hiểu toàn bài.
2. Bảng "Các khái niệm / công thức dễ nhầm lẫn" và mẹo phân biệt nhanh.
3. 5 câu hỏi tự kiểm tra nhanh (dạng Đúng/Sai hoặc điền khuyết) kèm đáp án ở cuối trang.`,
    variables: [
      {
        key: 'MÔN VÀ LỚP',
        label: 'Môn & Lớp',
        placeholder: 'VD: Vật lí lớp 10 / Lịch sử lớp 9',
        defaultValue: 'Lịch sử lớp 9',
      },
      {
        key: 'TÊN BÀI / CHƯƠNG',
        label: 'Tên bài / chương ôn tập',
        placeholder: 'VD: Ôn tập Chương II – Các định luật Newton',
      },
      {
        key: 'NỘI DUNG CẦN TÓM TẮT',
        label: 'Nội dung tóm tắt hoặc ghi chú chính',
        placeholder: 'Dán dàn ý chương hoặc nội dung trọng tâm cần cô đọng...',
      },
    ],
    usageTip:
      'Thầy/cô có thể sao chép sơ đồ cây này đưa vào phần mềm vẽ Mindmap (hoặc Avina/Canva) để xuất ảnh gửi nhóm lớp ôn tập trước kỳ thi.',
    sourceNote: 'Tham khảo GD-12 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'gv-hl-03',
    roleId: 'giao-vien',
    categoryId: 'hoc-lieu-tuong-tac',
    title: 'Kỹ thuật "Câu lệnh đảo ngược" — Để AI hỏi ngược lại trước khi làm',
    summary:
      'Kỹ thuật cực hay cho người mới: khi chưa biết viết prompt chi tiết thế nào, hãy để AI hỏi ngược lại thầy/cô 5 câu ngắn rồi mới tạo sản phẩm chuẩn ý.',
    framework: 'Đảo ngược',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Câu lệnh đảo ngược', 'Người mới dùng AI', 'Kỹ thuật Prompt'],
    promptTemplate: `Tôi là giáo viên [MÔN / CẤP HỌC]. Tôi đang muốn nhờ bạn giúp tôi tạo: [SẢN PHẨM MUỐN TẠO].

Tuy nhiên, trước khi viết kết quả ngay, hãy áp dụng kỹ thuật "Câu lệnh đảo ngược":
1. Đặt cho tôi tối đa 5 câu hỏi ngắn gọn, dễ trả lời nhất để bạn hiểu rõ bối cảnh lớp học, trình độ học sinh và yêu cầu cụ thể của tôi.
2. Sau khi tôi trả lời 5 câu hỏi đó, bạn mới bắt đầu soạn bản hoàn chỉnh bám sát câu trả lời của tôi.

Bắt đầu bằng 5 câu hỏi ngay bây giờ.`,
    variables: [
      {
        key: 'MÔN / CẤP HỌC',
        label: 'Môn dạy & Cấp học',
        placeholder: 'VD: Giáo viên Tiểu học / Giáo viên Tiếng Anh THCS',
        defaultValue: 'Giáo viên phổ thông',
      },
      {
        key: 'SẢN PHẨM MUỐN TẠO',
        label: 'Thứ bạn đang muốn AI làm giúp',
        placeholder: 'VD: Kịch bản tiết thao giảng cấp trường / Chuyên đề sinh hoạt tổ chuyên môn / Đề kiểm tra 15 phút',
      },
    ],
    usageTip:
      'Đây là câu lệnh "vạn năng" trong Chương 1 Sổ tay AI RMIT–Bộ GD&ĐT: dùng được cho mọi tình huống khi thầy/cô chưa biết bắt đầu viết prompt từ đâu.',
    sourceNote: 'Tham khảo Mục 1.3 (Câu lệnh đảo ngược) – Sổ tay AI Nhà giáo (RMIT & Bộ GD&ĐT)',
  },
  {
    id: 'gv-cn-01',
    roleId: 'giao-vien',
    categoryId: 'chu-nhiem-phu-huynh',
    title: 'Soạn thông báo lớp học & tin nhắn trao đổi khéo léo với Phụ huynh',
    summary:
      'Viết thông báo gửi nhóm Zalo phụ huynh rõ ràng, lịch sự hoặc tin nhắn trao đổi riêng về tình hình học tập của học sinh mà không gây căng thẳng.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Giáo viên chủ nhiệm', 'Nhóm Zalo phụ huynh', 'Giao tiếp sư phạm'],
    promptTemplate: `Đóng vai giáo viên chủ nhiệm lớp [LỚP] tâm lý, giao tiếp chuẩn mực và giàu thiện chí.

Hãy giúp tôi soạn tin nhắn gửi [ĐỐI TƯỢNG NHẬN] về nội dung: [NỘI DUNG CẦN TRAO ĐỔI].
Mục tiêu mong muốn phụ huynh phối hợp: [ĐIỀU MONG MUỐN PHỐI HỢP].

Yêu cầu:
- Giọng văn ấm áp, tôn trọng, tích cực (ghi nhận sự cố gắng của học sinh trước khi nêu vấn đề cần phối hợp).
- Trình bày ngắn gọn, rõ ý, dễ đọc trên điện thoại (khoảng 100–150 chữ).
- Tránh ngôn từ phán xét hay ra lệnh.`,
    variables: [
      {
        key: 'LỚP',
        label: 'Lớp chủ nhiệm',
        placeholder: 'VD: Lớp 3A / Lớp 8B',
        defaultValue: 'Lớp chủ nhiệm',
      },
      {
        key: 'ĐỐI TƯỢNG NHẬN',
        label: 'Người nhận tin nhắn',
        placeholder: 'VD: Nhóm Zalo Phụ huynh cả lớp / Riêng phụ huynh 1 học sinh',
        defaultValue: 'Nhóm Zalo Phụ huynh lớp',
      },
      {
        key: 'NỘI DUNG CẦN TRAO ĐỔI',
        label: 'Nội dung chính',
        placeholder: 'VD: Nhắc lịch họp phụ huynh cuối kỳ I / Trao đổi về việc con hay quên làm bài tập về nhà',
      },
      {
        key: 'ĐIỀU MONG MUỐN PHỐI HỢP',
        label: 'Mong muốn phối hợp',
        placeholder: 'VD: Phụ huynh nhắc con dành 20 phút buổi tối xem lại bài và ký xác nhận vào sổ liên lạc',
      },
    ],
    usageTip:
      'Giữ ẩn danh tên học sinh khi nhập vào AI, sau khi sao chép ra ngoài thầy/cô mới tự điền tên con và xưng hô phù hợp.',
    securityNote: 'Không nhập họ tên thật hay hoàn cảnh riêng tư nhạy cảm của học sinh/phụ huynh vào AI.',
    sourceNote: 'Tham khảo Chương 5 Sổ tay AI Nhà giáo (RMIT – Bộ GD&ĐT) & GD-19 Sổ tay Prompt AI',
  },
  {
    id: 'gv-cn-02',
    roleId: 'giao-vien',
    categoryId: 'chu-nhiem-phu-huynh',
    title: 'Tổng hợp tài liệu chuyên đề có kiểm chứng nguồn (dùng với NotebookLM)',
    summary:
      'Ràng buộc AI chỉ tổng hợp từ các tài liệu PDF/Văn bản thầy/cô đã tải lên và bắt buộc gắn trích dẫn nguồn để dễ dàng kiểm chứng.',
    framework: 'RACE',
    recommendedAI: ['NotebookLM', 'Claude', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['NotebookLM', 'Kiểm chứng nguồn', 'Bồi dưỡng chuyên môn', 'Chống bịa'],
    promptTemplate: `Vai trò: Trợ lý nghiên cứu chuyên môn giáo dục.

Nhiệm vụ: CHỈ DỰA TRÊN các tài liệu nguồn tôi đã tải lên trong Notebook này, hãy giúp tôi lập dàn ý cho chuyên đề "[TÊN CHUYÊN ĐỀ]".

Yêu cầu bắt buộc:
1. Tóm tắt 4–5 luận điểm cốt lõi nhất theo từng phần rõ ràng.
2. Sau mỗi ý hoặc số liệu, ghi kèm trích dẫn nguồn (tên tài liệu / trang) để tôi kiểm chứng ngay.
3. Nếu có ý nào KHÔNG xuất hiện trong các tài liệu đã tải lên, ghi rõ "Tài liệu nguồn chưa đề cập" — tuyệt đối không tự suy đoán hay bổ sung kiến thức bên ngoài.`,
    variables: [
      {
        key: 'TÊN CHUYÊN ĐỀ',
        label: 'Tên chuyên đề / bài báo cáo',
        placeholder: 'VD: Đổi mới kiểm tra đánh giá theo Thông tư 22 / Ứng dụng AI an toàn trong dạy học',
      },
    ],
    usageTip:
      'Mở notebooklm.google.com, tải file PDF thông tư, SGK hoặc tài liệu tập huấn lên trước rồi dán Prompt này vào ô hỏi đáp.',
    sourceNote: 'Tham khảo Mục 2.4 & 6.2 Sổ tay AI Nhà giáo (RMIT & Bộ GD&ĐT)',
  },
  {
    id: 'gv-cn-03',
    roleId: 'giao-vien',
    categoryId: 'chu-nhiem-phu-huynh',
    title: 'Xây dựng quy ước dùng AI trung thực & an toàn cho lớp học',
    summary:
      'Tạo bảng hướng dẫn ngắn gọn cho học sinh biết rõ khâu nào được dùng AI hỗ trợ học tập, khâu nào phải tự làm và cách ghi chú trung thực.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Đạo đức AI', 'An toàn số', 'Quy ước lớp học'],
    promptTemplate: `Bạn là giáo viên môn [MÔN VÀ LỚP] muốn hướng dẫn học sinh sử dụng AI đúng đắn, không ỷ lại làm bài hộ.

Hãy soạn một bảng "Quy ước 3 đèn giao thông khi dùng AI" ngắn gọn, dễ hiểu với lứa tuổi học sinh lớp [MÔN VÀ LỚP]:
- Đèn Xanh (Được phép dùng để học tốt hơn): 3–4 ví dụ cụ thể (như nhờ giải thích khái niệm khó, gợi ý ý tưởng, tự ôn tập).
- Đèn Vàng (Dùng có kiểm soát & phải ghi rõ đã dùng AI): 2–3 ví dụ.
- Đèn Đỏ (Không được phép): 3 ví dụ (chép nguyên văn bài làm, đưa thông tin cá nhân/ảnh bạn bè lên AI...).

Viết bằng ngôn ngữ thân thiện, tích cực, có thể in ra 1 trang A4 dán ở góc lớp.`,
    variables: [
      {
        key: 'MÔN VÀ LỚP',
        label: 'Môn & Lớp',
        placeholder: 'VD: Ngữ văn lớp 9 / Tin học lớp 10',
        defaultValue: 'Học sinh THCS / THPT',
      },
    ],
    usageTip:
      'Áp dụng ngay đầu học kỳ giúp học sinh hiểu AI là "gia sư gợi ý", không phải "máy chép bài hộ".',
    sourceNote: 'Tham khảo GD-20 Sổ tay Prompt AI (TS. Trần Quyết Thắng) & Chương 1 Sổ tay AI RMIT–Bộ GD&ĐT',
  },
];

// =============================================================================
// 3. BỘ 10 PROMPT CƠ BẢN CHỌN LỌC CHO NHÂN VIÊN VĂN PHÒNG / CÔNG CHỨC
// (Chắt lọc từ Sổ tay Prompt AI, Sổ tay AI RMIT–Bộ GD&ĐT & Khung AI Hành chính công)
// =============================================================================
export const OFFICE_PROMPTS: PromptItem[] = [
  {
    id: 'vp-vb-01',
    roleId: 'van-phong',
    categoryId: 'van-ban-email',
    title: 'Soạn dự thảo Công văn / Tờ trình / Thông báo chuẩn thể thức NĐ 30',
    summary:
      'Tạo nhanh bản nháp văn bản hành chính rõ bố cục, chuẩn văn phong cơ quan nhà nước/doanh nghiệp, chừa sẵn ô trống cho số hiệu và đánh dấu căn cứ cần kiểm tra.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Công văn', 'Tờ trình', 'Nghị định 30', 'Hành chính công'],
    promptTemplate: `Bạn là chuyên viên hành chính – văn phòng giàu kinh nghiệm soạn thảo văn bản chuẩn Nghị định 30/2020/NĐ-CP.

Hãy soạn giúp tôi bản dự thảo [LOẠI VĂN BẢN]:
- Cơ quan/Đơn vị ban hành: [ĐƠN VỊ BAN HÀNH]
- Kính gửi: [NƠI NHẬN]
- Mục đích / Nội dung chính: [NỘI DUNG CHÍNH]
- Thời hạn hoặc đề nghị cụ thể: [ĐỀ NGHỊ / THỜI HẠN]

Yêu cầu bắt buộc:
1. Bố cục chuẩn thể thức văn bản hành chính Việt Nam, ngắn gọn trong 1 trang A4.
2. Văn phong khách quan, chuẩn mực, câu chữ rành mạch, không hoa mỹ.
3. Mọi số hiệu văn bản, căn cứ pháp lý chưa được tôi cung cấp hãy ghi rõ [CẦN KIỂM TRA CĂN CỨ] — tuyệt đối không tự bịa số văn bản.
4. Các thông tin định danh (số công văn, ngày tháng, người ký) để trống dạng [___].`,
    variables: [
      {
        key: 'LOẠI VĂN BẢN',
        label: 'Loại văn bản',
        placeholder: 'VD: Công văn / Tờ trình / Thông báo / Kế hoạch',
        defaultValue: 'Công văn',
      },
      {
        key: 'ĐƠN VỊ BAN HÀNH',
        label: 'Đơn vị ban hành (có thể ghi chung)',
        placeholder: 'VD: Phòng Văn hóa – Xã hội / Văn phòng UBND xã / Phòng Hành chính',
        defaultValue: 'Phòng Hành chính – Tổng hợp',
      },
      {
        key: 'NƠI NHẬN',
        label: 'Kính gửi / Nơi nhận',
        placeholder: 'VD: Các trường học trên địa bàn / Lãnh đạo đơn vị',
      },
      {
        key: 'NỘI DUNG CHÍNH',
        label: 'Nội dung chính cần truyền đạt',
        placeholder: 'VD: Đề nghị rà soát và gửi danh sách cán bộ tham gia lớp tập huấn kỹ năng số',
      },
      {
        key: 'ĐỀ NGHỊ / THỜI HẠN',
        label: 'Đề nghị & Thời hạn phản hồi',
        placeholder: 'VD: Gửi danh sách trước 16h00 ngày 20/12 về địa chỉ email công vụ',
      },
    ],
    usageTip:
      'Luôn nhớ nguyên tắc: AI chỉ tạo bản nháp khung văn bản. Người soạn bắt buộc kiểm tra lại thể thức, căn cứ pháp lý và số liệu trước khi trình ký.',
    securityNote: 'Không đưa văn bản mật hoặc thông tin cá nhân công dân vào AI công cộng.',
    sourceNote: 'Tham khảo HS-12 Sổ tay Prompt AI (TS. Trần Quyết Thắng) & Khung AI Hành chính công',
  },
  {
    id: 'vp-vb-02',
    roleId: 'van-phong',
    categoryId: 'van-ban-email',
    title: 'Soát lỗi chính tả, câu chữ & văn phong hành chính (Không tự bịa)',
    summary:
      'Biến AI thành "máy quét lỗi" giúp soát lỗi chính tả, câu dài lủng củng, lặp từ nhưng giữ nguyên 100% số liệu và ý định gốc của người viết.',
    framework: 'RACE',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Soát lỗi văn bản', 'Hiệu đính', 'Chính tả', 'Văn phong chuẩn'],
    promptTemplate: `Vai trò: Biên tập viên văn bản hành chính kỹ tính.

Nhiệm vụ: Rà soát và hiệu đính đoạn văn bản dự thảo bên dưới theo nguyên tắc "KHÔNG SÁNG TẠO THÊM Ý, KHÔNG ĐỔI SỐ LIỆU".

Văn bản cần rà soát:
[DÁN ĐOẠN VĂN BẢN DỰ THẢO ĐÃ ẨN DANH]

Hãy trả kết quả theo đúng 2 phần:
1. Bảng lỗi đã phát hiện: | Đoạn gốc | Lỗi (chính tả / lặp từ / câu quá dài / văn phong chưa trang trọng) | Gợi ý sửa |.
2. Bản văn bản hoàn chỉnh sau khi chỉnh sửa sạch sẽ, mạch lạc, giữ nguyên toàn bộ số liệu và mốc thời gian gốc.`,
    variables: [
      {
        key: 'DÁN ĐOẠN VĂN BẢN DỰ THẢO ĐÃ ẨN DANH',
        label: 'Đoạn văn bản cần soát lỗi',
        placeholder: 'Dán đoạn dự thảo công văn, báo cáo hoặc email của bạn vào đây...',
      },
    ],
    usageTip:
      'Đây là 1 trong những cách dùng AI an toàn và tiết kiệm thời gian nhất trước khi in văn bản trình Lãnh đạo ký.',
    sourceNote: 'Biên soạn theo nguyên tắc nghiệm thu văn bản 3 bước (dxccvc.cls.vn)',
  },
  {
    id: 'vp-vb-03',
    roleId: 'van-phong',
    categoryId: 'van-ban-email',
    title: 'Soạn Thư mời họp / Thư mời chuyên gia & Email công vụ lịch sự',
    summary:
      'Viết nhanh thư mời đại biểu, báo cáo viên hoặc email phối hợp liên phòng ban với 2 phiên bản: Email trang trọng và Tin nhắn Zalo gọn gàng.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Thư mời', 'Email công vụ', 'Zalo công việc'],
    promptTemplate: `Đóng vai cán bộ văn phòng giao tiếp chuyên nghiệp, lịch sự.

Hãy giúp tôi soạn nội dung mời/trao đổi gửi tới [ĐỐI TƯỢNG NHẬN] về việc: [NỘI DUNG SỰ KIỆN / CÔNG VIỆC].
- Thời gian: [THỜI GIAN]
- Địa điểm / Hình thức: [ĐỊA ĐIỂM]
- Đầu mối liên hệ: [TÊN CHỨC DANH ĐẦU MỐI (để trống SĐT)]

Hãy viết 2 phiên bản:
1. Bản Email công vụ chuẩn mực (có sẵn Tiêu đề Email rõ ràng, nội dung ngắn gọn, lời cảm ơn lịch sự).
2. Bản tin nhắn Zalo rút gọn (dễ đọc trên điện thoại trong 10 giây, có đầu mục rõ ràng).`,
    variables: [
      {
        key: 'ĐỐI TƯỢNG NHẬN',
        label: 'Người nhận',
        placeholder: 'VD: Đại diện Ban Giám hiệu các trường / Báo cáo viên tập huấn / Đối tác',
      },
      {
        key: 'NỘI DUNG SỰ KIỆN / CÔNG VIỆC',
        label: 'Nội dung sự kiện / cuộc họp',
        placeholder: 'VD: Hội nghị tập huấn ứng dụng AI trong công việc hành chính',
      },
      {
        key: 'THỜI GIAN',
        label: 'Thời gian',
        placeholder: 'VD: 08h00 thứ Năm ngày 10/12/2026',
      },
      {
        key: 'ĐỊA ĐIỂM',
        label: 'Địa điểm / Hình thức',
        placeholder: 'VD: Hội trường tầng 2 UBND xã / Trực tuyến qua Zoom',
      },
      {
        key: 'TÊN CHỨC DANH ĐẦU MỐI (để trống SĐT)',
        label: 'Đầu mối liên hệ',
        placeholder: 'VD: Văn phòng đơn vị (SĐT: [___])',
        defaultValue: 'Bộ phận Văn phòng (SĐT: [___])',
      },
    ],
    usageTip:
      'Có sẵn cả bản Email lẫn bản Zalo giúp gửi đồng bộ 2 kênh chỉ trong 1 phút mà văn phong vẫn nhất quán.',
    sourceNote: 'Tham khảo HS-10/HS-11 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'vp-hh-01',
    roleId: 'van-phong',
    categoryId: 'hop-bien-ban',
    title: 'Chuyển ghi chép thô thành Biên bản cuộc họp kèm Bảng phân công',
    summary:
      'Dán ghi chú lộn xộn ghi vội trong cuộc họp → AI tự sắp xếp thành Biên bản họp chuẩn mực kèm bảng Action Items (Ai làm – Việc gì – Hạn chót).',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Biên bản họp', 'Phân công việc', 'Thư ký cuộc họp'],
    promptTemplate: `Bạn là thư ký cuộc họp chuyên nghiệp.

Dưới đây là phần ghi chép thô tôi ghi nhanh trong cuộc họp "[TÊN CUỘC HỌP]" (ngày [NGÀY HỌP]):
[DÁN GHI CHÉP THÔ CỦA CUỘC HỌP]

Hãy chuyển hóa ghi chép trên thành:
1. Bản dự thảo Biên bản cuộc họp gọn gàng, đúng bố cục (Thành phần để trống [___], Nội dung thảo luận theo từng vấn đề, Kết luận thống nhất của Chủ trì).
2. Bảng phân công nhiệm vụ sau cuộc họp gồm 4 cột: | STT | Đầu việc cần làm | Người/Bộ phận phụ trách | Thời hạn hoàn thành |.
3. Ghi rõ [CẦN XÁC NHẬN LẠI] nếu ghi chép thiếu người phụ trách hoặc thiếu hạn chót, tuyệt đối không tự suy diễn.`,
    variables: [
      {
        key: 'TÊN CUỘC HỌP',
        label: 'Tên cuộc họp',
        placeholder: 'VD: Họp giao ban đầu tuần / Họp sinh hoạt chuyên môn tháng 12',
        defaultValue: 'Họp giao ban công tác tháng',
      },
      {
        key: 'NGÀY HỌP',
        label: 'Ngày họp',
        placeholder: 'VD: 02/12/2026',
        defaultValue: '02/12/2026',
      },
      {
        key: 'DÁN GHI CHÉP THÔ CỦA CUỘC HỌP',
        label: 'Ghi chép thô trong cuộc họp',
        placeholder: 'Dán các gạch đầu dòng ghi vội vào đây (nên dùng ký hiệu tắt A, B thay cho tên thật nếu cần bảo mật)...',
      },
    ],
    usageTip:
      'Gửi ngay bảng phân công 4 cột vào nhóm chat nội bộ sau cuộc họp giúp mọi người nhớ đúng việc, đúng hạn, không bị trôi việc.',
    sourceNote: 'Tham khảo HS-07 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'vp-hh-02',
    roleId: 'van-phong',
    categoryId: 'hop-bien-ban',
    title: 'Lập chương trình hội nghị & Checklist chuẩn bị hậu cần',
    summary:
      'Lên kịch bản khung thời gian cho buổi họp/hội nghị/tập huấn và danh mục kiểm tra hậu cần trước – trong – sau sự kiện để không sót việc.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Tổ chức hội nghị', 'Hậu cần', 'Lịch trình', 'Checklist'],
    promptTemplate: `Đóng vai cán bộ phụ trách tổ chức sự kiện và hành chính tổng hợp.

Tôi cần tổ chức: "[TÊN HỘI NGHỊ / BUỔI TẬP HUẤN]" cho khoảng [SỐ LƯỢNG ĐẠI BIỂU] người, thời lượng [THỜI LƯỢNG].
Mục tiêu chính của buổi làm việc: [MỤC TIÊU].

Hãy lập giúp tôi 2 bảng thực hành dùng ngay:
1. Chương trình chi tiết theo khung giờ (Đón tiếp, Khai mạc, Nội dung chính, Thảo luận, Kết luận).
2. Checklist chuẩn bị hậu cần chia 3 chặng: Trước 3 ngày – Sáng diễn ra – Sau khi kết thúc (âm thanh, máy chiếu, tài liệu, danh sách điểm danh, chụp ảnh, biên bản).`,
    variables: [
      {
        key: 'TÊN HỘI NGHỊ / BUỔI TẬP HUẤN',
        label: 'Tên sự kiện / cuộc họp',
        placeholder: 'VD: Hội nghị tổng kết năm / Buổi tập huấn chuyển đổi số cấp xã',
      },
      {
        key: 'SỐ LƯỢNG ĐẠI BIỂU',
        label: 'Số lượng người tham dự',
        placeholder: 'VD: 60 người',
        defaultValue: '50 người',
      },
      {
        key: 'THỜI LƯỢNG',
        label: 'Thời lượng',
        placeholder: 'VD: 1 buổi sáng (08h00 – 11h30)',
        defaultValue: '1 buổi sáng (08h00 – 11h30)',
      },
      {
        key: 'MỤC TIÊU',
        label: 'Mục tiêu chính',
        placeholder: 'VD: Phổ biến kế hoạch quý tới và thống nhất phân công triển khai',
      },
    ],
    usageTip:
      'In Checklist hậu cần này ra giấy để đánh dấu từng hạng mục trước giờ khai mạc 30 phút sẽ tránh tối đa sự cố kỹ thuật hoặc thiếu giấy tờ.',
    sourceNote: 'Biên soạn khung nghiệp vụ Hành chính – Văn phòng',
  },
  {
    id: 'vp-bc-01',
    roleId: 'van-phong',
    categoryId: 'bao-cao-faq',
    title: 'Tổng hợp báo cáo tuần / tháng / quý từ nhiều ghi chú rời rạc',
    summary:
      'Gom thông tin rời rạc từ nhiều bộ phận thành 1 báo cáo tổng hợp mạch lạc theo đúng 3 phần: Kết quả – Tồn tại – Kế hoạch kỳ tới, không bịa số liệu.',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Báo cáo tổng hợp', 'Báo cáo tháng', 'Văn phòng'],
    promptTemplate: `Bạn là chuyên viên tổng hợp báo cáo tại cơ quan/đơn vị.

Hãy tổng hợp các ghi chú rời rạc bên dưới thành một bản dự thảo Báo cáo [KỲ BÁO CÁO] ngắn gọn, mạch lạc để trình Lãnh đạo:

Dữ liệu ghi chú thô từ các bộ phận:
[DÁN CÁC GHI CHÚ / BÁO CÁO LẺ ĐÃ ẨN DANH]

Yêu cầu nghiêm ngặt:
1. Chia 3 mục rõ ràng: I. Kết quả nổi bật đạt được (nhóm theo mảng việc) · II. Khó khăn, tồn tại · III. Nhiệm vụ trọng tâm kỳ tới.
2. CHỈ SỬ DỤNG số liệu có trong phần dữ liệu tôi dán ở trên. Nếu phép cộng hoặc con số nào mâu thuẫn, liệt kê riêng ở cuối mục "Điểm cần kiểm tra lại" để tôi đối chiếu.
3. Ngôn từ súc tích, bỏ các câu dài lặp ý.`,
    variables: [
      {
        key: 'KỲ BÁO CÁO',
        label: 'Kỳ báo cáo',
        placeholder: 'VD: Tuần 48 / Tháng 11/2026 / Quý IV',
        defaultValue: 'Tháng',
      },
      {
        key: 'DÁN CÁC GHI CHÚ / BÁO CÁO LẺ ĐÃ ẨN DANH',
        label: 'Các ghi chú / báo cáo lẻ',
        placeholder: 'Dán gạch đầu dòng công việc của từng bộ phận vào đây...',
      },
    ],
    usageTip:
      'Rất hữu ích khi phải gom tin nhắn báo cáo từ 5–7 tổ/bộ phận trên nhóm Zalo thành 1 văn bản báo cáo thống nhất trong 2 phút.',
    sourceNote: 'Tham khảo HS-02/HS-04 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'vp-bc-02',
    roleId: 'van-phong',
    categoryId: 'bao-cao-faq',
    title: 'Tóm tắt văn bản dài & trích xuất nhanh đầu việc phải làm',
    summary:
      'Đọc nhanh công văn/hướng dẫn dài hàng chục trang để tách ngay 3 thứ quan trọng nhất: Đơn vị mình phải làm gì, hạn chót khi nào, mẫu biểu nào kèm theo.',
    framework: 'RACE',
    recommendedAI: ['NotebookLM', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Tóm tắt văn bản', 'Trích xuất đầu việc', 'Hạn chót'],
    promptTemplate: `Vai trò: Trợ lý văn phòng giỏi đọc hiểu và tóm tắt văn bản hướng dẫn.

Tôi cần nắm nhanh nội dung cốt lõi của văn bản bên dưới (đối tượng áp dụng là [VAI TRÒ / ĐƠN VỊ CỦA BẠN]):
[DÁN NỘI DUNG VĂN BẢN HOẶC HỎI TRONG NOTEBOOKLM]

Hãy trích xuất gọn trong nửa trang theo 4 mục:
1. Tóm tắt mục đích văn bản trong tối đa 3 câu dễ hiểu.
2. Danh sách đầu việc ĐƠN VỊ TÔI PHẢI LÀM (dạng checklist).
3. Các mốc thời gian / hạn chót bắt buộc (in đậm ngày giờ).
4. Các biểu mẫu, phụ lục hoặc hồ sơ cần nộp kèm.`,
    variables: [
      {
        key: 'VAI TRÒ / ĐƠN VỊ CỦA BẠN',
        label: 'Đơn vị của bạn',
        placeholder: 'VD: UBND cấp xã / Trường phổ thông / Bộ phận văn thư – hành chính',
        defaultValue: 'Cấp cơ sở (xã/phường hoặc trường học)',
      },
      {
        key: 'DÁN NỘI DUNG VĂN BẢN HOẶC HỎI TRONG NOTEBOOKLM',
        label: 'Đoạn văn bản cần tóm tắt',
        placeholder: 'Dán văn bản công khai vào đây (hoặc tải PDF lên NotebookLM rồi dùng câu lệnh này)...',
      },
    ],
    usageTip:
      'Với file PDF dài 20–50 trang, tải trực tiếp lên NotebookLM hoặc Gemini rồi dùng câu lệnh này sẽ tiết kiệm hàng giờ đọc lướt.',
    sourceNote: 'Biên soạn từ kỹ thuật tóm tắt & trích xuất (Khung AI Hành chính công)',
  },
  {
    id: 'vp-bc-03',
    roleId: 'van-phong',
    categoryId: 'bao-cao-faq',
    title: 'Gom câu hỏi & phản hồi thành bảng Hỏi–Đáp (FAQ) tra cứu nhanh',
    summary:
      'Phân nhóm các câu hỏi hay gặp của người dân, học viên hoặc đồng nghiệp thành bộ Hỏi–Đáp chuẩn để trả lời nhanh và nhất quán.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['FAQ', 'Tổng hợp phản hồi', 'Chăm sóc & Hỗ trợ'],
    promptTemplate: `Bạn là chuyên viên tổng hợp thông tin và truyền thông nội bộ.

Dưới đây là danh sách các câu hỏi / vướng mắc lặp đi lặp lại trong chủ đề "[CHỦ ĐỀ HỎI ĐÁP]":
[DÁN DANH SÁCH CÂU HỎI / PHẢN HỒI THÔ]

Hãy giúp tôi:
1. Gộp các câu hỏi trùng ý và phân thành 3–4 nhóm chủ đề rõ ràng.
2. Với mỗi câu hỏi tiêu biểu, đề xuất khung câu trả lời ngắn gọn (2–4 câu), rõ ràng, dễ hiểu cho người không rành kỹ thuật.
3. Gắn nhãn [CẦN CƠ QUAN XÁC NHẬN] ở những chi tiết cần kiểm tra lại quy định thực tế của đơn vị trước khi công bố.`,
    variables: [
      {
        key: 'CHỦ ĐỀ HỎI ĐÁP',
        label: 'Chủ đề FAQ',
        placeholder: 'VD: Thủ tục tiếp nhận hồ sơ trực tuyến / Hướng dẫn đăng nhập khóa học online',
      },
      {
        key: 'DÁN DANH SÁCH CÂU HỎI / PHẢN HỒI THÔ',
        label: 'Các câu hỏi thực tế thu thập được',
        placeholder: 'Dán các câu hỏi người dùng hay hỏi trên nhóm Zalo hoặc phiếu khảo sát...',
      },
    ],
    usageTip:
      'Rất phù hợp khi phụ trách triển khai đợt tập huấn, tuyển sinh hoặc phổ biến thủ tục mới có hàng chục người hỏi đi hỏi lại cùng một thắc mắc.',
    sourceNote: 'Tham khảo BD-12 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'vp-td-01',
    roleId: 'van-phong',
    categoryId: 'mau-kiem-chung',
    title: 'Kỹ thuật "Câu lệnh đảo ngược" từ văn bản mẫu chuẩn của đơn vị',
    summary:
      'Gửi cho AI một công văn/báo cáo mẫu cũ đã chuẩn của cơ quan → nhờ AI phân tích bố cục & giọng văn rồi tạo sẵn mẫu tái sử dụng cho lần sau.',
    framework: 'Đảo ngược',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Câu lệnh đảo ngược', 'Học theo mẫu', 'Chuẩn hóa văn bản'],
    promptTemplate: `Tôi có một mẫu văn bản chuẩn mà đơn vị tôi thường dùng (đã ẩn danh thông tin nhạy cảm) bên dưới:
[DÁN MẪU VĂN BẢN CHUẨN CỦA ĐƠN VỊ]

Hãy áp dụng kỹ thuật "Câu lệnh đảo ngược":
1. Phân tích giúp tôi cấu trúc bố cục, cách đặt tiêu đề và đặc trưng giọng văn của mẫu này.
2. Chuyển mẫu trên thành một "Khung mẫu tái sử dụng" với các vị trí thay đổi được đặt trong ngoặc vuông [...].
3. Viết sẵn cho tôi 1 câu lệnh (Prompt) hoàn chỉnh để lần sau tôi chỉ cần điền nội dung mới là bạn viết ra văn bản đúng y hệt phong cách của cơ quan tôi.`,
    variables: [
      {
        key: 'DÁN MẪU VĂN BẢN CHUẨN CỦA ĐƠN VỊ',
        label: 'Văn bản mẫu đã ẩn danh',
        placeholder: 'Dán 1 mẫu báo cáo, thông báo hoặc tờ trình chuẩn của cơ quan bạn...',
      },
    ],
    usageTip:
      'Chỉ cần làm 1 lần cho mỗi loại giấy tờ hay dùng, bạn sẽ có riêng "thư viện mẫu chuẩn gu sếp" dùng suốt cả năm.',
    sourceNote: 'Tham khảo Mục 1.3 (Câu lệnh đảo ngược) – Sổ tay AI (RMIT & Bộ GD&ĐT)',
  },
  {
    id: 'vp-td-02',
    roleId: 'van-phong',
    categoryId: 'mau-kiem-chung',
    title: 'Kiểm chứng thông tin chính thống trước khi phát hành thông báo',
    summary:
      'Rà soát độ chính xác của một thông tin/trích dẫn, phân tách rõ phần chính xác, phần dễ gây hiểu nhầm và nguồn chính thống cần đối chiếu.',
    framework: 'RACE',
    recommendedAI: ['Gemini', 'ChatGPT', 'NotebookLM'],
    difficulty: 'Cơ bản',
    tags: ['Kiểm chứng nguồn', 'Chống tin giả', 'An toàn thông tin'],
    promptTemplate: `Vai trò: Chuyên viên rà soát và kiểm chứng thông tin truyền thông công vụ.

Trước khi đưa nội dung sau vào thông báo/tài liệu phổ biến cho đơn vị, hãy giúp tôi kiểm chứng:
"[NỘI DUNG / THÔNG TIN CẦN KIỂM CHỨNG]"

Yêu cầu trình bày rõ 4 mục:
1. Các điểm có cơ sở rõ ràng (nêu rõ tên cơ quan/nguồn chính thống cần đối chiếu như Cổng TT Chính phủ, Bộ GD&ĐT, Bộ Tài chính...).
2. Các điểm chưa chắc chắn, dễ gây hiểu nhầm hoặc có nguy cơ lỗi thời.
3. Những số hiệu văn bản/số liệu bắt buộc phải tra cứu lại trên cổng thông tin chính thức trước khi đăng.
4. Gợi ý cách diễn đạt lại 1 đoạn ngắn gọn, chính xác và an toàn.`,
    variables: [
      {
        key: 'NỘI DUNG / THÔNG TIN CẦN KIỂM CHỨNG',
        label: 'Thông tin cần kiểm chứng',
        placeholder: 'Dán đoạn tin tức, trích dẫn quy định hoặc số liệu bạn muốn kiểm tra lại...',
      },
    ],
    usageTip:
      'Bật tính năng Tìm kiếm Web / Deep Research trên Gemini hoặc ChatGPT khi dùng câu lệnh này để AI dẫn link nguồn chính thống giúp bạn bấm kiểm tra trực tiếp.',
    sourceNote: 'Tham khảo Mục 6.3 Sổ tay AI (RMIT & Bộ GD&ĐT – ieeai.net/SoTayAi)',
  },
];

// =============================================================================
// 4. BỘ 10 PROMPT CƠ BẢN CHỌN LỌC CHO LÃNH ĐẠO / QUẢN LÝ
// (Chắt lọc từ Sổ tay Prompt AI, Sổ tay AI RMIT–Bộ GD&ĐT & Chương trình Lãnh đạo CLS)
// =============================================================================
export const LEADER_PROMPTS: PromptItem[] = [
  {
    id: 'ld-rs-01',
    roleId: 'lanh-dao',
    categoryId: 'ra-soat-quyet-dinh',
    title: 'Checklist "10 phút trước khi ký" hồ sơ tài chính & hành chính',
    summary:
      'Tạo danh mục rà soát nhanh 3 lớp (Thẩm quyền/Nguồn tiền – Quy chế nội bộ – Chứng từ/Chữ ký) giúp Thủ trưởng an toàn chữ ký trước khi phê duyệt.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['An toàn chữ ký', 'Phê duyệt hồ sơ', 'Quản trị rủi ro'],
    promptTemplate: `Bạn là cố vấn quản trị và kiểm soát nội bộ cho Thủ trưởng đơn vị ([CHỨC DANH LÃNH ĐẠO]).

Tôi chuẩn bị xem xét ký duyệt hồ sơ về việc: "[NỘI DUNG HỒ SƠ TRÌNH KÝ]".
Loại hình đơn vị: [LOẠI HÌNH ĐƠN VỊ].

Hãy lập cho tôi một "Checklist 10 phút trước khi ký" thật cô đọng (tối đa 10 gạch đầu dòng) chia theo 3 lớp:
1. Lớp Thẩm quyền & Căn cứ (Việc này có đúng thẩm quyền ký và đúng nguồn kinh phí/chủ trương không?).
2. Lớp Quy chế & Định mức (Đã nằm trong Quy chế chi tiêu nội bộ / Quy chế làm việc đã thông qua chưa?).
3. Lớp Hồ sơ & Chữ ký tham mưu (Đã đủ chữ ký chịu trách nhiệm của bộ phận chuyên môn, kế toán, ban nghiệm thu/thanh tra nhân dân chưa?).
Cuối cùng nêu 2 câu hỏi ngắn tôi nên hỏi trực tiếp người trình ký để kiểm tra chéo.`,
    variables: [
      {
        key: 'CHỨC DANH LÃNH ĐẠO',
        label: 'Chức danh của bạn',
        placeholder: 'VD: Hiệu trưởng / Phó Hiệu trưởng / Trưởng phòng / Giám đốc',
        defaultValue: 'Hiệu trưởng / Thủ trưởng đơn vị',
      },
      {
        key: 'NỘI DUNG HỒ SƠ TRÌNH KÝ',
        label: 'Nội dung hồ sơ sắp ký',
        placeholder: 'VD: Hồ sơ thanh toán sửa chữa nhỏ cơ sở vật chất / Quyết định mua sắm thiết bị dạy học',
      },
      {
        key: 'LOẠI HÌNH ĐƠN VỊ',
        label: 'Loại hình đơn vị',
        placeholder: 'VD: Trường học công lập / Đơn vị hành chính sự nghiệp / Doanh nghiệp',
        defaultValue: 'Trường phổ thông công lập',
      },
    ],
    usageTip:
      'Giúp Lãnh đạo không cần nắm hết chi tiết kỹ thuật kế toán vẫn kiểm soát chặt rủi ro pháp lý trước mỗi quyết định phê duyệt.',
    sourceNote: 'Tham khảo khung Quản trị nhà trường (CLS LMS) & HS-01 Sổ tay Prompt AI',
  },
  {
    id: 'ld-rs-02',
    roleId: 'lanh-dao',
    categoryId: 'ra-soat-quyet-dinh',
    title: 'Phản biện dự thảo kế hoạch / tờ trình để tìm điểm hở trước khi duyệt',
    summary:
      'Nhờ AI đóng vai cố vấn phản biện khách quan đọc dự thảo cấp dưới trình lên, chỉ ra điểm mơ hồ về nguồn lực, tiến độ và rủi ro thực thi.',
    framework: 'RACE',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Phản biện dự thảo', 'Duyệt kế hoạch', 'Quản trị'],
    promptTemplate: `Vai trò: Cố vấn quản trị độc lập có tư duy phản biện sắc bén.

Dưới đây là bản dự thảo [LOẠI TÀI LIỆU] mà bộ phận chuyên môn vừa trình lên (đã ẩn danh):
[DÁN NỘI DUNG DỰ THẢO CẦN PHẢN BIỆN]

Hãy đọc kỹ và giúp tôi rà soát theo 4 mục ngắn gọn:
1. 3 điểm mạnh, khả thi của bản dự thảo này.
2. 4–5 điểm hở hoặc rủi ro thực thi (mục tiêu mơ hồ, thiếu người chịu trách nhiệm chính, thiếu dự trù kinh phí/thời gian, chưa có tiêu chí nghiệm thu).
3. 3 câu hỏi chất vấn nhẹ nhàng nhưng đi thẳng vào trọng tâm để tôi trao đổi với người đề xuất trong buổi duyệt.
4. Gợi ý 3 điều chỉnh cụ thể để bản dự thảo chặt chẽ hơn.`,
    variables: [
      {
        key: 'LOẠI TÀI LIỆU',
        label: 'Loại dự thảo',
        placeholder: 'VD: Kế hoạch năm học / Tờ trình tổ chức hoạt động / Đề án chuyển đổi số',
        defaultValue: 'Kế hoạch triển khai',
      },
      {
        key: 'DÁN NỘI DUNG DỰ THẢO CẦN PHẢN BIỆN',
        label: 'Nội dung dự thảo (đã ẩn danh)',
        placeholder: 'Dán nội dung chính của kế hoạch/tờ trình cần AI soi điểm hở...',
      },
    ],
    usageTip:
      'Thay vì tự đọc soát từ đầu đến cuối khi bận rộn, dùng AI tìm điểm hở trước giúp Lãnh đạo góp ý cực kỳ sắc bén và tiết kiệm thời gian.',
    sourceNote: 'Biên soạn theo khung tư duy phản biện quản trị với AI',
  },
  {
    id: 'ld-rs-03',
    roleId: 'lanh-dao',
    categoryId: 'ra-soat-quyet-dinh',
    title: 'So sánh nhanh các phương án / giải pháp theo bảng Lợi ích – Rủi ro',
    summary:
      'Đặt 2–3 lựa chọn (phần mềm, mô hình triển khai, phương án tổ chức) lên cùng một bảng tiêu chí để dễ cân nhắc và thống nhất trong Ban Lãnh đạo.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Ra quyết định', 'So sánh giải pháp', 'Bảng đánh giá'],
    promptTemplate: `Bạn là chuyên gia phân tích giải pháp và tư vấn quản trị cho [LOẠI ĐƠN VỊ].

Đơn vị tôi đang cân nhắc giữa các phương án sau cho bài toán "[BÀI TOÁN CẦN QUYẾT ĐỊNH]":
[LIỆT KÊ 2–3 PHƯƠNG ÁN ĐANG CÂN NHẮC]

Các ràng buộc thực tế của đơn vị: [NGÂN SÁCH / NHÂN LỰC / THỜI GIAN].

Hãy lập một Bảng so sánh khách quan gồm các cột:
| Tiêu chí (Hiệu quả · Chi phí · Độ dễ triển khai · Rủi ro cần lưu ý · Cách kiểm chứng trước khi chọn) | Phương án 1 | Phương án 2 | ... |

Dưới bảng, nêu gợi ý: Phương án nào phù hợp nhất nếu ưu tiên an toàn/tiết kiệm, và 3 bước thử nghiệm nhỏ (pilot) trước khi áp dụng rộng rãi.`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường THCS công lập / Cơ quan cấp xã / Doanh nghiệp nhỏ',
        defaultValue: 'Trường học / Đơn vị công lập',
      },
      {
        key: 'BÀI TOÁN CẦN QUYẾT ĐỊNH',
        label: 'Vấn đề cần chọn phương án',
        placeholder: 'VD: Chọn hình thức tập huấn AI cho giáo viên (trực tiếp vs online trên LMS vs kết hợp)',
      },
      {
        key: 'LIỆT KÊ 2–3 PHƯƠNG ÁN ĐANG CÂN NHẮC',
        label: 'Các phương án đang cân nhắc',
        placeholder: 'VD: Phương án 1: Mời giảng viên tập huấn 1 buổi; Phương án 2: Học online 24/7 trên LMS có kiểm tra và chứng nhận',
      },
      {
        key: 'NGÂN SÁCH / NHÂN LỰC / THỜI GIAN',
        label: 'Ràng buộc thực tế',
        placeholder: 'VD: Kinh phí hạn chế, giáo viên bận đứng lớp giờ hành chính, cần hoàn thành trong 1 tháng',
      },
    ],
    usageTip:
      'Bảng so sánh này có thể đưa thẳng vào cuộc họp Ban Giám hiệu / Chi bộ để mọi người cùng thảo luận trên tiêu chí rõ ràng.',
    sourceNote: 'Tham khảo Mục 6.4 Sổ tay AI (RMIT & Bộ GD&ĐT)',
  },
  {
    id: 'ld-kh-01',
    roleId: 'lanh-dao',
    categoryId: 'ke-hoach-bao-cao',
    title: 'Lập Kế hoạch công tác quý / năm học có mốc đo lường được',
    summary:
      'Chuyển mục tiêu chung chung thành bảng kế hoạch hành động rõ đầu việc, người phụ trách, sản phẩm nghiệm thu và mốc thời gian kiểm tra.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Kế hoạch năm học', 'KPI', 'Phân công điều hành'],
    promptTemplate: `Bạn là chuyên gia lập kế hoạch quản trị cho [LOẠI ĐƠN VỊ].

Hãy giúp tôi xây dựng bản dự thảo Kế hoạch triển khai "[TÊN MỤC TIÊU / KẾ HOẠCH]" trong giai đoạn [THỜI GIAN TRIỂN KHAI].
Các trọng tâm cần đạt: [CÁC TRỌNG TÂM CHÍNH].

Trình bày kết quả gọn gàng gồm:
1. 3 mục tiêu cụ thể, đo lường được (không viết khẩu hiệu chung chung).
2. Bảng kế hoạch hành động 5 cột: | Giai đoạn | Hạng mục công việc | Bộ phận chủ trì | Sản phẩm / Minh chứng đầu ra | Mốc kiểm tra |.
3. Cơ chế theo dõi tiến độ định kỳ gọn nhẹ (mỗi tháng kiểm tra 3 chỉ số nào).`,
    variables: [
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường Tiểu học / Phòng Văn hóa – Xã hội / Doanh nghiệp',
        defaultValue: 'Trường học công lập',
      },
      {
        key: 'TÊN MỤC TIÊU / KẾ HOẠCH',
        label: 'Tên kế hoạch',
        placeholder: 'VD: Kế hoạch chuyển đổi số & ứng dụng AI năm học 2026–2027',
      },
      {
        key: 'THỜI GIAN TRIỂN KHAI',
        label: 'Thời gian triển khai',
        placeholder: 'VD: Học kỳ II (từ tháng 1 đến tháng 5/2026)',
        defaultValue: '6 tháng tới',
      },
      {
        key: 'CÁC TRỌNG TÂM CHÍNH',
        label: 'Các trọng tâm chính',
        placeholder: 'VD: 100% giáo viên hoàn thành khóa AI cơ bản, xây dựng kho 50 học liệu số dùng chung, thi thử phòng máy',
      },
    ],
    usageTip:
      'Cột "Sản phẩm / Minh chứng đầu ra" là điểm ăn tiền nhất giúp kế hoạch đi vào thực chất, dễ nghiệm thu cuối kỳ.',
    sourceNote: 'Tham khảo HS-06 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'ld-kh-02',
    roleId: 'lanh-dao',
    categoryId: 'ke-hoach-bao-cao',
    title: 'Viết Báo cáo tự đánh giá / Tổng kết từ số liệu thật có mã minh chứng',
    summary:
      'Chuyển số liệu tổng kết của đơn vị thành báo cáo tự đánh giá chuẩn mực, tách rõ kết quả đạt được, hạn chế khách quan và giải pháp kỳ tới.',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Thực chiến',
    tags: ['Báo cáo tổng kết', 'Tự đánh giá', 'Minh chứng'],
    promptTemplate: `Bạn là chuyên gia hỗ trợ soạn thảo báo cáo tổng kết và tự đánh giá chất lượng đơn vị.

Hãy viết bản dự thảo phần "[PHẦN BÁO CÁO CẦN VIẾT]" cho Báo cáo tổng kết [GIAI ĐOẠN] của [LOẠI ĐƠN VỊ] dựa CHỈ TRÊN các số liệu và sự kiện thật tôi cung cấp bên dưới:
[DÁN SỐ LIỆU VÀ KẾT QUẢ THẬT ĐÃ ẨN DANH]

Yêu cầu:
1. Trình bày 3 phần: (a) Kết quả nổi bật kèm số liệu cụ thể, (b) Tồn tại & nguyên nhân khách quan/chủ quan, (c) Giải pháp khắc phục cụ thể cho giai đoạn tới.
2. Gợi ý cột/danh mục "Mã minh chứng cần lưu hồ sơ" (ví dụ: [MC-01: Quyết định...], [MC-02: Biên bản...]) tương ứng với từng thành tích.
3. Không tự thêm số liệu hay tỷ lệ phần trăm ngoài dữ liệu tôi đưa.`,
    variables: [
      {
        key: 'PHẦN BÁO CÁO CẦN VIẾT',
        label: 'Phần báo cáo cần viết',
        placeholder: 'VD: Công tác chuyển đổi số & bồi dưỡng đội ngũ / Báo cáo tổng kết năm học',
        defaultValue: 'Tổng kết hoạt động chuyên môn và chuyển đổi số',
      },
      {
        key: 'GIAI ĐOẠN',
        label: 'Giai đoạn báo cáo',
        placeholder: 'VD: Học kỳ I năm học 2026–2027 / Năm 2026',
        defaultValue: 'Năm 2026',
      },
      {
        key: 'LOẠI ĐƠN VỊ',
        label: 'Loại đơn vị',
        placeholder: 'VD: Trường THPT / Phòng chuyên môn / UBND phường',
        defaultValue: 'Trường học công lập',
      },
      {
        key: 'DÁN SỐ LIỆU VÀ KẾT QUẢ THẬT ĐÃ ẨN DANH',
        label: 'Số liệu & kết quả thật của đơn vị',
        placeholder: 'Dán các con số đạt được, số buổi tập huấn, tỷ lệ hoàn thành... vào đây',
      },
    ],
    usageTip:
      'Gắn gợi ý mã minh chứng `[MC-01]` ngay khi viết báo cáo giúp bộ phận văn phòng lưu hồ sơ đón đoàn kiểm định cực kỳ nhàn.',
    sourceNote: 'Tham khảo HS-05 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'ld-kh-03',
    roleId: 'lanh-dao',
    categoryId: 'ke-hoach-bao-cao',
    title: 'Xây dựng khung chương trình bồi dưỡng / tập huấn thực hành cho đội ngũ',
    summary:
      'Thiết kế đề cương 1 buổi hoặc 1 khóa bồi dưỡng nội bộ sát công việc hàng ngày, cân bằng lý thuyết/thực hành và có sản phẩm đầu ra ngay cuối buổi.',
    framework: '5 Yếu tố',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Tập huấn nội bộ', 'Bồi dưỡng cán bộ', 'Đề cương'],
    promptTemplate: `Đóng vai chuyên gia thiết kế chương trình đào tạo thực hành cho [ĐỐI TƯỢNG HỌC VIÊN].

Tôi muốn tổ chức chương trình tập huấn chủ đề: "[CHỦ ĐỀ TẬP HUẤN]" với thời lượng [THỜI LƯỢNG].
Mức độ hiện tại của học viên: [TRÌNH ĐỘ HIỆN TẠI].

Hãy xây dựng khung chương trình thực tế theo tỷ lệ 30% hướng dẫn – 70% thực hành gồm:
1. Mục tiêu đầu ra (sau buổi học, mỗi học viên phải tự làm được sản phẩm gì).
2. Cấu trúc 3–4 chuyên đề/phần học kèm thời lượng chi tiết.
3. 2 bài tập thực hành sát công việc hằng ngày.
4. Phiếu đánh giá nhanh 5 câu cuối buổi để đo mức độ áp dụng được ngay.`,
    variables: [
      {
        key: 'ĐỐI TƯỢNG HỌC VIÊN',
        label: 'Đối tượng tham gia',
        placeholder: 'VD: Giáo viên toàn trường / Cán bộ công chức xã-phường / Tổ trưởng chuyên môn',
        defaultValue: 'Giáo viên và cán bộ quản lý nhà trường',
      },
      {
        key: 'CHỦ ĐỀ TẬP HUẤN',
        label: 'Chủ đề tập huấn',
        placeholder: 'VD: Ứng dụng AI soạn bài giảng & văn bản hành chính an toàn',
      },
      {
        key: 'THỜI LƯỢNG',
        label: 'Thời lượng',
        placeholder: 'VD: 1 buổi (3 giờ) hoặc 2 buổi',
        defaultValue: '1 buổi (3 giờ)',
      },
      {
        key: 'TRÌNH ĐỘ HIỆN TẠI',
        label: 'Trình độ hiện tại của người học',
        placeholder: 'VD: Phần lớn mới nghe về AI, ít người biết viết câu lệnh bài bản',
        defaultValue: 'Mới tiếp cận ở mức cơ bản, cần hướng dẫn cầm tay chỉ việc',
      },
    ],
    usageTip:
      'Có thể dùng ngay khung này để trao đổi với báo cáo viên hoặc đơn vị đào tạo để họ thiết kế đúng nhu cầu thực tế của cơ quan bạn.',
    sourceNote: 'Tham khảo BD-02/BD-03/BD-10 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'ld-ns-01',
    roleId: 'lanh-dao',
    categoryId: 'nhan-su-du-gio',
    title: 'Viết phiếu nhận xét dự giờ / góp ý nhân sự khéo léo, xây dựng',
    summary:
      'Chuyển ghi chú rời rạc sau khi dự giờ hoặc kiểm tra công việc thành lời góp ý tôn trọng: Khen cụ thể – Góp ý thẳng thắn – Đề xuất làm được ngay.',
    framework: 'CRAFT',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Dự giờ', 'Góp ý nhân sự', 'Đánh giá đồng nghiệp'],
    promptTemplate: `Bạn là cán bộ quản lý tâm lý, giỏi góp ý giúp đồng nghiệp/nhân sự tiến bộ mà vẫn giữ động lực làm việc.

Tôi vừa dự giờ / đánh giá hoạt động: "[TÊN TIẾT DẠY / CÔNG VIỆC]" (ẩn danh người thực hiện là Cán bộ A).
Ghi chú thực tế của tôi:
- Điểm làm tốt: [ĐIỂM LÀM TỐT]
- Điểm còn hạn chế: [ĐIỂM HẠN CHẾ]

Hãy viết giúp tôi bản nhận xét ngắn gọn (150–200 chữ) theo cấu trúc 3 phần rõ ràng:
1. Ghi nhận cụ thể các điểm làm tốt (dựa trên dẫn chứng thực tế, không khen xã giao).
2. Góp ý điểm cần điều chỉnh bằng giọng điệu đồng hành, tập trung vào giải pháp thay vì phê bình cá nhân.
3. 1–2 gợi ý thực tế có thể áp dụng ngay ở tiết dạy/nhiệm vụ kế tiếp.`,
    variables: [
      {
        key: 'TÊN TIẾT DẠY / CÔNG VIỆC',
        label: 'Hoạt động dự giờ / đánh giá',
        placeholder: 'VD: Tiết thao giảng Toán lớp 6 / Buổi báo cáo tiến độ công việc quý',
      },
      {
        key: 'ĐIỂM LÀM TỐT',
        label: 'Điểm làm tốt quan sát được',
        placeholder: 'VD: Chuẩn bị học liệu chu đáo, giọng truyền cảm, học sinh sôi nổi phần khởi động',
      },
      {
        key: 'ĐIỂM HẠN CHẾ',
        label: 'Điểm cần cải thiện',
        placeholder: 'VD: Phân bổ thời gian phần luyện tập hơi gấp, ít gọi học sinh ngồi cuối lớp',
      },
    ],
    usageTip:
      'Cách góp ý 3 phần giúp người được nhận xét cảm thấy được lắng nghe và chủ động cải thiện thay vì e ngại mỗi lần bị dự giờ/kiểm tra.',
    securityNote: 'Không ghi họ tên thật của giáo viên/nhân sự khi dán vào AI.',
    sourceNote: 'Tham khảo HS-08 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
  {
    id: 'ld-ns-02',
    roleId: 'lanh-dao',
    categoryId: 'nhan-su-du-gio',
    title: 'Thiết kế bộ câu hỏi khảo sát / phỏng vấn nội bộ (Từng bước 1 câu hỏi)',
    summary:
      'Tạo bảng hỏi khảo sát ngắn gọn (3 phút) hoặc cấu hình trợ lý AI hỏi đáp từng câu một để lắng nghe khó khăn thực tế của giáo viên/nhân viên.',
    framework: 'RACE',
    recommendedAI: ['ChatGPT', 'Gemini', 'Claude'],
    difficulty: 'Cơ bản',
    tags: ['Khảo sát nội bộ', 'Phỏng vấn', 'Lắng nghe đội ngũ'],
    promptTemplate: `Vai trò: Chuyên gia nhân sự & quản trị tổ chức.

Tôi muốn khảo sát nhanh [ĐỐI TƯỢNG KHẢO SÁT] về chủ đề: "[CHỦ ĐỀ KHẢO SÁT]" để nắm đúng khó khăn thực tế và đưa ra hỗ trợ thiết thực.

Hãy giúp tôi xây dựng 2 phương án ngắn gọn:
1. Bộ 6 câu hỏi khảo sát (làm trong 3 phút trên Google Forms: 4 câu trắc nghiệm mức độ + 2 câu mở đi thẳng vào vướng mắc và đề xuất).
2. Kịch bản câu lệnh để dùng AI phỏng vấn thử: "Mỗi lần chỉ đặt 1 câu hỏi ngắn, giữ thái độ khích lệ, dựa vào câu trả lời trước để đào sâu đúng trọng tâm, sau 5 câu thì tóm tắt thành 3 khuyến nghị".`,
    variables: [
      {
        key: 'ĐỐI TƯỢNG KHẢO SÁT',
        label: 'Đối tượng khảo sát',
        placeholder: 'VD: Giáo viên các tổ chuyên môn / Cán bộ văn phòng / Phụ huynh học sinh',
        defaultValue: 'Cán bộ, giáo viên trong đơn vị',
      },
      {
        key: 'CHỦ ĐỀ KHẢO SÁT',
        label: 'Chủ đề khảo sát',
        placeholder: 'VD: Nhu cầu hỗ trợ công cụ số & khó khăn khi ứng dụng AI vào công việc',
      },
    ],
    usageTip:
      'Nguyên tắc "Mỗi lần chỉ hỏi 1 câu" từ Chương 5 Sổ tay AI RMIT giúp tạo các buổi phỏng vấn thử hoặc khảo sát tương tác cực kỳ tự nhiên.',
    sourceNote: 'Tham khảo Mục 5.2 Sổ tay AI Nhà giáo (RMIT & Bộ GD&ĐT)',
  },
  {
    id: 'ld-pb-01',
    roleId: 'lanh-dao',
    categoryId: 'phat-bieu-slide',
    title: 'Soạn bài phát biểu khai mạc / tổng kết ngắn gọn, truyền cảm hứng',
    summary:
      'Viết bài phát biểu 3–5 phút súc tích, gần gũi, tránh sáo rỗng, tập trung đúng 3 thông điệp trọng tâm và ghi nhận nỗ lực của tập thể.',
    framework: '5 Yếu tố',
    recommendedAI: ['Claude', 'ChatGPT', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Bài phát biểu', 'Khai mạc', 'Tổng kết', 'Truyền thông Lãnh đạo'],
    promptTemplate: `Đóng vai người trợ lý viết bài phát biểu giàu cảm xúc và súc tích cho [CHỨC DANH NGƯỜI PHÁT BIỂU].

Sự kiện: [TÊN SỰ KIỆN].
Người nghe chính: [ĐỐI TƯỢNG THAM DỰ].
Thời lượng đọc: Khoảng [THỜI LƯỢNG] phút (tương đương 400–600 chữ).
3 ý chính tôi nhất định muốn nhấn mạnh: [3 THÔNG ĐIỆP CỐT LÕI].

Yêu cầu:
- Mở đầu ngắn gọn, ấm áp, kết nối trực tiếp với người nghe (tránh câu mở sáo rỗng dài dòng).
- Thân bài chia 3 ý rành mạch, dễ đọc lớn khi đứng trên bục (câu văn nhịp nhàng, không dùng câu quá dài).
- Kết bài khích lệ tinh thần hành động và gửi lời chúc chân thành.`,
    variables: [
      {
        key: 'CHỨC DANH NGƯỜI PHÁT BIỂU',
        label: 'Chức danh người phát biểu',
        placeholder: 'VD: Hiệu trưởng nhà trường / Lãnh đạo UBND xã / Trưởng phòng',
        defaultValue: 'Lãnh đạo đơn vị',
      },
      {
        key: 'TÊN SỰ KIỆN',
        label: 'Tên sự kiện',
        placeholder: 'VD: Hội nghị khai giảng lớp bồi dưỡng AI / Lễ sơ kết học kỳ I / Hội nghị CBVC',
      },
      {
        key: 'ĐỐI TƯỢNG THAM DỰ',
        label: 'Người nghe chính',
        placeholder: 'VD: Tập thể thầy cô giáo và đại diện phụ huynh / Cán bộ công chức toàn xã',
      },
      {
        key: 'THỜI LƯỢNG',
        label: 'Thời lượng đọc (phút)',
        placeholder: 'VD: 3–4',
        defaultValue: '3–4',
      },
      {
        key: '3 THÔNG ĐIỆP CỐT LÕI',
        label: '3 thông điệp muốn gửi gắm',
        placeholder: 'VD: 1) Cảm ơn nỗ lực tập thể; 2) Công nghệ hỗ trợ giảm tải chứ không thay thế con người; 3) Bắt đầu từ việc nhỏ làm được ngay',
      },
    ],
    usageTip:
      'Hãy đọc thành tiếng 1 lượt sau khi AI viết xong và chỉnh vài từ theo cách nói quen thuộc của chính bạn để bài phát biểu thật tự nhiên.',
    sourceNote: 'Biên soạn khung truyền thông điều hành Lãnh đạo',
  },
  {
    id: 'ld-pb-02',
    roleId: 'lanh-dao',
    categoryId: 'phat-bieu-slide',
    title: 'Lập dàn ý Slide báo cáo chuyên đề dành cho Lãnh đạo / Ban Giám hiệu',
    summary:
      'Tạo cấu trúc 6–8 slide điều hành chuẩn cấp quản lý (Bối cảnh → Số liệu cốt lõi → Điểm nghẽn → Đề xuất quyết định), ít chữ, dễ thuyết trình.',
    framework: 'CRAFT',
    recommendedAI: ['ChatGPT', 'Claude', 'Gemini'],
    difficulty: 'Cơ bản',
    tags: ['Slide báo cáo', 'Họp giao ban', 'Trình bày Lãnh đạo'],
    promptTemplate: `Bạn là chuyên gia tư vấn thiết kế bài trình bày cấp quản lý.

Tôi cần chuẩn bị một bộ Slide ngắn gồm [SỐ SLIDE] slide để báo cáo về chủ đề "[CHỦ ĐỀ BÁO CÁO]" trước [ĐỐI TƯỢNG NGHE BÁO CÁO].
Thông tin và số liệu chính tôi có (đã ẩn danh):
[THÔNG TIN & SỐ LIỆU CỐT LÕI]

Hãy thiết kế dàn ý từng slide theo mạch tư duy quản trị: Bối cảnh → Con số biết nói → Điểm nghẽn lớn nhất → Giải pháp & Đề xuất phê duyệt.
Mỗi slide ghi rõ:
- Tiêu đề dạng thông điệp kết luận (ví dụ: "Giảm 40% thời gian tổng hợp nhờ quy trình mới" thay vì chỉ ghi "Kết quả").
- Tối đa 3 ý ngắn hiển thị trên slide.
- Gợi ý loại biểu đồ/bảng minh họa phù hợp nhất.`,
    variables: [
      {
        key: 'SỐ SLIDE',
        label: 'Số slide mong muốn',
        placeholder: 'VD: 7',
        defaultValue: '7',
      },
      {
        key: 'CHỦ ĐỀ BÁO CÁO',
        label: 'Chủ đề báo cáo',
        placeholder: 'VD: Kết quả chuyển đổi số trường học học kỳ I & Kế hoạch học kỳ II',
      },
      {
        key: 'ĐỐI TƯỢNG NGHE BÁO CÁO',
        label: 'Người nghe báo cáo',
        placeholder: 'VD: Lãnh đạo Sở GD&ĐT / Hội đồng trường / Cuộc họp giao ban xã',
        defaultValue: 'Hội đồng / Lãnh đạo cấp trên',
      },
      {
        key: 'THÔNG TIN & SỐ LIỆU CỐT LÕI',
        label: 'Thông tin & số liệu chính',
        placeholder: 'Dán 4–5 gạch đầu dòng số liệu và kiến nghị chính của bạn...',
      },
    ],
    usageTip:
      'Đặt tiêu đề mỗi slide dưới dạng "thông điệp kết luận" là bí quyết thuyết trình cấp quản lý giúp người nghe nắm ý ngay cả khi chỉ lướt qua màn hình.',
    sourceNote: 'Tham khảo BD-05 Sổ tay Prompt AI (TS. Trần Quyết Thắng)',
  },
];

export const PROMPTS_BY_ROLE: Record<RoleId, PromptItem[]> = {
  'ke-toan': ACCOUNTANT_PROMPTS,
  'giao-vien': TEACHER_PROMPTS,
  'van-phong': OFFICE_PROMPTS,
  'lanh-dao': LEADER_PROMPTS,
};
