export type AccountingModeId = 'truong-hoc' | 'ubnd-hcsn' | 'kiem-nhiem' | 'tong-kiem-ke';

export interface AccountingModeProfile {
  id: AccountingModeId;
  shortName: string;
  name: string;
  softwareBadge: string;
  headline: string;
  summary: string;
  deliverables: string[];
  defaultInterest: string;
}

export const ACCOUNTING_MODE_PROFILES: AccountingModeProfile[] = [
  {
    id: 'truong-hoc',
    shortName: 'Trường học (MISA)',
    name: 'Kế toán Trường học (MISA QLTS / Mimosa)',
    softwareBadge: 'MISA QLTS · MISA Mimosa',
    headline: 'Xử lý trọn bộ phát sinh tăng/giảm, hao mòn cuối năm & đồng bộ số liệu MISA',
    summary:
      'Mỗi khi nhà trường mua sắm thiết bị dạy học, sửa chữa nâng cấp hay thanh lý tài sản cũ, Kế toán chỉ cần gửi ảnh hóa đơn/chứng từ — mình trực tiếp hạch toán và xử lý sạch sẽ trên phần mềm.',
    deliverables: [
      'Ghi tăng TSCĐ/CCDC đúng nguồn kinh phí, đúng nhóm mục & tỷ lệ hao mòn',
      'Ghi giảm, thanh lý thiết bị hỏng và điều chuyển giữa các phòng ban',
      'Tính hao mòn năm, đối chiếu khớp 100% giữa sổ tài sản và sổ kế toán',
      'Soạn sẵn Tờ trình, Kế hoạch mua sắm/thanh lý và xuất bộ Báo cáo nộp phòng/sở',
    ],
    defaultInterest: 'Hỗ trợ trọn gói phần mềm & hồ sơ Tài sản công Trường học (MISA QLTS / Mimosa)',
  },
  {
    id: 'ubnd-hcsn',
    shortName: 'HCSN / Địa phương',
    name: 'Kế toán UBND Xã / Đơn vị HCSN (QLTS địa phương / Toàn Cầu)',
    softwareBadge: 'QLTS Địa phương · Toàn Cầu',
    headline: 'Quản lý biến động tài sản trụ sở, hạ tầng & xuất trọn bộ báo cáo đúng hạn',
    summary:
      'Đồng hành xuyên suốt từ khâu cập nhật biến động đất/nhà/xe/trang thiết bị đến phân tích số liệu, làm tờ trình tham mưu lãnh đạo và hoàn thiện báo cáo nộp cấp trên.',
    deliverables: [
      'Cập nhật biến động tăng, giảm, tiếp nhận hoặc điều chuyển tài sản công',
      'Rà soát nguyên giá, giá trị còn lại & chuẩn hóa danh mục theo Thông tư 141',
      'Tổng hợp phân tích biến động tăng/giảm phục vụ thuyết minh báo cáo tài chính',
      'Hoàn chỉnh Tờ trình, Kế hoạch quản lý sử dụng tài sản & biểu mẫu nộp kho bạc/cấp trên',
    ],
    defaultInterest: 'Hỗ trợ thao tác phần mềm QLTS Địa phương / Toàn Cầu cho Đơn vị HCSN',
  },
  {
    id: 'kiem-nhiem',
    shortName: 'Giao trọn theo kỳ',
    name: 'Kế toán bận / Kiêm nhiệm nhiều mảng cần hỗ trợ trọn kỳ',
    softwareBadge: 'Đồng hành xuyên suốt năm tài chính',
    headline: 'Có việc nhắn gửi ngay — đến kỳ báo cáo có sẵn trọn bộ hồ sơ để soát & trình ký',
    summary:
      'Phù hợp với Kế toán kiêm nhiệm nhiều công việc, không có thời gian ngồi nhập liệu lắt nhắt: mọi phát sinh trong năm gửi qua Zalo đều được cập nhật kịp thời, cuối kỳ chỉ việc rà lại.',
    deliverables: [
      'Tiếp nhận đầu việc phát sinh qua Zalo xuyên suốt quý/năm, không dồn việc cuối kỳ',
      'Thay mặt thao tác toàn bộ nghiệp vụ trên phần mềm tài sản công của đơn vị',
      'Soạn dự thảo Tờ trình, Kế hoạch kiểm kê, Biên bản đánh giá lại hoặc thanh lý',
      'Xuất trọn bộ file Excel/Word/PDF biểu mẫu chuẩn gửi lại Kế toán trình ký',
    ],
    defaultInterest: 'Đồng hành xử lý trọn kỳ toàn bộ nghiệp vụ Tài sản công qua phần mềm',
  },
  {
    id: 'tong-kiem-ke',
    shortName: 'TT 141 & Kiểm kê',
    name: 'Đợt Tổng kiểm kê & Chuẩn hóa theo Thông tư 141',
    softwareBadge: 'Tổng kiểm kê · Thông tư 141',
    headline: 'Kiểm tra lại toàn bộ sổ tài sản cũ, xử lý chênh lệch & chuẩn hóa tỷ lệ hao mòn',
    summary:
      'Gỡ rối các sổ tài sản bị lệch số qua nhiều năm, tách gộp nhầm tài sản, sai khung thời gian sử dụng hoặc tỷ lệ hao mòn chưa khớp Thông tư 141 trước các đợt kiểm tra.',
    deliverables: [
      'Rà soát toàn bộ danh mục TSCĐ/CCDC, phân loại đúng nhóm tài sản quy định mới',
      'Đối chiếu phát hiện mã trùng, tài sản thiếu nguyên giá hoặc sai tỷ lệ hao mòn',
      'Lập bảng phân tích chênh lệch trước & sau khi điều chỉnh theo Thông tư 141',
      'Chuẩn bị đầy đủ biên bản Tổng kiểm kê và bộ biểu mẫu giải trình số liệu',
    ],
    defaultInterest: 'Rà soát sổ tài sản, kiểm tra hao mòn Thông tư 141 & Tổng kiểm kê',
  },
];

export const ACCOUNTING_TASK_CHECKLIST = [
  {
    id: 'tang-tai-san',
    title: 'Ghi tăng tài sản mới',
    desc: 'Nhập tài sản mua sắm, tiếp nhận, đầu tư xây dựng đúng nguồn & nguyên giá.',
  },
  {
    id: 'giam-dieu-chuyen',
    title: 'Ghi giảm, thanh lý & điều chuyển',
    desc: 'Xử lý xuất giảm, thanh lý tài sản hỏng hết khấu hao, điều chuyển nội bộ.',
  },
  {
    id: 'hao-mon-tt141',
    title: 'Tính hao mòn chuẩn Thông tư 141',
    desc: 'Kiểm tra khung thời gian sử dụng, tỷ lệ hao mòn và chốt giá trị còn lại cuối kỳ.',
  },
  {
    id: 'phan-tich-so-lieu',
    title: 'Phân tích & đối chiếu số liệu',
    desc: 'Đối chiếu chênh lệch giữa phần mềm tài sản với sổ kế toán, kho bạc & bảng cân đối.',
  },
  {
    id: 'to-trinh-ke-hoach',
    title: 'Soạn Tờ trình & Kế hoạch tài sản',
    desc: 'Lập dự thảo tờ trình mua sắm, sửa chữa, thanh lý, kế hoạch kiểm kê định kỳ.',
  },
  {
    id: 'bo-bao-cao-ky',
    title: 'Kết xuất trọn bộ Báo cáo nộp kỳ',
    desc: 'Xuất đủ phụ lục, báo cáo tăng giảm, công khai tài sản công để Kế toán rà soát trình ký.',
  },
];

export const ACCOUNTING_WORKFLOW_STEPS = [
  {
    step: 'Bước 01',
    title: 'Nhắn việc phát sinh hoặc gửi kỳ cần chốt',
    detail:
      'Khi phát sinh mua mới, thanh lý hay sắp tới hạn nộp báo cáo, Kế toán chỉ cần nhắn Zalo gửi chứng từ hoặc mô tả yêu cầu.',
  },
  {
    step: 'Bước 02',
    title: 'Kiểm tra dữ liệu & Thống nhất phí đầu việc',
    detail:
      'Mình xem trước khối lượng tài sản, phần mềm đang dùng (MISA, Toàn Cầu, QLTS địa phương...) và báo rõ phạm vi xử lý & mức phí.',
  },
  {
    step: 'Bước 03',
    title: 'Thao tác trọn bộ trên phần mềm & Lập hồ sơ',
    detail:
      'Đăng nhập làm trực tiếp (hoặc cùng thao tác qua UltraViewer): ghi tăng/giảm, chạy hao mòn TT 141, phân tích số liệu và soạn tờ trình, kế hoạch.',
  },
  {
    step: 'Bước 04',
    title: 'Giao bộ Báo cáo hoàn chỉnh & Bảo mật',
    detail:
      'Gửi lại trọn bộ báo cáo + tờ trình để Kế toán rà soát trình ký, bàn giao giải thích rõ số liệu và xóa dữ liệu lưu tạm sau khi xong.',
  },
];
