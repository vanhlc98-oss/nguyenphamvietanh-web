export type ElearningPurposeId = 'du-thi' | 'giang-day' | 'dao-tao-nghe' | 'tuyen-truyen';

export interface ElearningPurposeProfile {
  id: ElearningPurposeId;
  shortName: string;
  name: string;
  badge: string;
  headline: string;
  summary: string;
  recommendedOutput: string;
  highlights: string[];
  turnaround: string;
  defaultInterest: string;
}

export const ELEARNING_PURPOSE_PROFILES: ElearningPurposeProfile[] = [
  {
    id: 'du-thi',
    shortName: 'Dự thi GVDG',
    name: 'Giáo viên dự thi GVDG / Thiết kế học liệu số',
    badge: 'Chuẩn sư phạm & Sáng tạo',
    headline: 'Biến giáo án dự thi thành bài giảng Avina tương tác cao, lồng giọng đọc AI giữ chất giọng thật',
    summary:
      'Chăm chút kỹ từ mạch dẫn nhập, đồ họa slide đồng bộ đến mini-game củng cố kiến thức (Rung Chuông Vàng, Ghép cặp, Kéo thả) và đóng gói đúng chuẩn nộp thi.',
    recommendedOutput: 'SCORM 1.2 / 2004 + HTML5 chạy mọi trình duyệt',
    highlights: [
      'Xây dựng kịch bản chi tiết từng slide bám sát mục tiêu bài dạy',
      'Nhân bản giọng đọc AI từ đoạn thu âm 30–60s của chính giáo viên (không lộ giọng máy khô cứng)',
      'Thiết kế câu hỏi trắc nghiệm, trò chơi tương tác và bảng tổng kết điểm',
      'Xuất đủ cả gói SCORM và HTML5 (kèm bản mở qua link Zalo xem trước)',
    ],
    turnaround: '3 – 6 ngày tùy độ dài tiết dạy',
    defaultInterest: 'Làm bài giảng E-Learning dự thi GVDG / Kho học liệu số (SCORM + HTML5)',
  },
  {
    id: 'giang-day',
    shortName: 'Giảng dạy & LMS',
    name: 'Giáo viên giảng dạy trên lớp / Đưa lên LMS',
    badge: 'Nhanh gọn & Dễ trình chiếu',
    headline: 'Số hóa bài giảng Word/PowerPoint sẵn có để dùng ngay trên lớp hoặc gửi học sinh tự ôn',
    summary:
      'Chữ to rõ, hiệu ứng mượt, hoạt động câu hỏi tương tác hợp lý để giáo viên trình chiếu ngay tại lớp hoặc tải lên hệ thống LMS của nhà trường.',
    recommendedOutput: 'HTML5 Web Link + Gói SCORM đưa lên LMS',
    highlights: [
      'Giữ trọn kiến thức trọng tâm từ giáo án PowerPoint / Word bạn gửi',
      'Chèn thuyết minh giọng đọc AI tự nhiên cho phần giảng kiến thức mới',
      'Tạo phần luyện tập trắc nghiệm có phản hồi đúng/sai tức thì cho học sinh',
      'Chạy nhẹ trên cả máy tính cấu hình phổ thông, bảng tương tác & điện thoại',
    ],
    turnaround: '2 – 4 ngày',
    defaultInterest: 'Chuyển giáo án Word/PPT thành bài giảng số dùng trên lớp & LMS',
  },
  {
    id: 'dao-tao-nghe',
    shortName: 'Khóa học / Đào tạo',
    name: 'Giảng viên / Đào tạo nội bộ & Hộ kinh doanh dạy nghề',
    badge: 'Chuẩn hóa quy trình đào tạo',
    headline: 'Đóng gói bài đào tạo quy trình, kỹ năng bán hàng hoặc khóa học online gọn đẹp',
    summary:
      'Thay vì giảng đi giảng lại nhiều lần cho học viên hoặc nhân viên mới, chuyển tài liệu hướng dẫn thành bài giảng điện tử có giọng đọc và bài test kiểm tra.',
    recommendedOutput: 'Gói Web HTML5 nhúng Website / CLS LMS',
    highlights: [
      'Biên tập tài liệu dài thành các chặng học ngắn 5–10 phút dễ tiếp thu',
      'Tạo giọng thuyết minh AI chuẩn tiếng Việt 3 miền rõ ràng, dễ nghe',
      'Gắn câu hỏi trắc nghiệm kiểm tra mức độ hiểu bài cuối mỗi chuyên đề',
      'Cung cấp file xuất chạy trực tiếp trên website riêng của bạn',
    ],
    turnaround: '4 – 7 ngày theo số chuyên đề',
    defaultInterest: 'Thiết kế bài giảng đào tạo nội bộ / Khóa học online có lồng tiếng AI',
  },
  {
    id: 'tuyen-truyen',
    shortName: 'Tuyên truyền / Cơ quan',
    name: 'Công chức / Cán bộ làm học liệu tuyên truyền chuyên đề',
    badge: 'Trực quan & Dễ chia sẻ Zalo',
    headline: 'Chuyển tài liệu hướng dẫn, phổ biến quy định thành bài trình bày tương tác có thuyết minh',
    summary:
      'Giúp văn bản chuyên đề trở nên sinh động để cán bộ, giáo viên hoặc người dân bấm xem trực tiếp qua link trên điện thoại.',
    recommendedOutput: 'Link Web HTML5 tương thích Zalo Mobile',
    highlights: [
      'Tóm lược văn bản dài thành các slide trực quan, dễ đọc trên điện thoại',
      'Lồng giọng đọc thuyết minh rõ ràng, có mục lục chuyển phần tiện lợi',
      'Có thể gắn 5–10 câu hỏi tìm hiểu cuối bài cho các đợt sinh hoạt chuyên đề',
      'Xuất bản gọn nhẹ để gắn lên cổng thông tin hoặc chia sẻ nhóm Zalo',
    ],
    turnaround: '3 – 5 ngày',
    defaultInterest: 'Số hóa tài liệu tuyên truyền / Chuyên đề tương tác có giọng đọc AI',
  },
];

export const ELEARNING_WORKFLOW_STEPS = [
  {
    step: 'Bước 01',
    title: 'Gửi giáo án Word/PPT & Ghi âm mẫu',
    detail:
      'Bạn gửi giáo án thô (kèm lưu ý trọng tâm) và 1 đoạn thu âm ngắn 30–60 giây bằng điện thoại nếu muốn dùng giọng thật của chính bạn.',
  },
  {
    step: 'Bước 02',
    title: 'Dựng kịch bản & Báo giá trọn gói',
    detail:
      'Thống nhất số trang slide, số câu hỏi/trò chơi tương tác, hình thức giọng đọc AI và chi phí trước khi bắt tay vào làm.',
  },
  {
    step: 'Bước 03',
    title: 'Thiết kế Avina + Lồng giọng AI + Demo',
    detail:
      'Dàn trang trực quan trên Avina Authoring Tool, tinh chỉnh giọng đọc khớp từng hiệu ứng và gửi link demo để bạn xem thử góp ý.',
  },
  {
    step: 'Bước 04',
    title: 'Xuất SCORM/HTML5 & Xóa mẫu giọng',
    detail:
      'Bàn giao đầy đủ file SCORM/HTML5 chạy ổn định, hỗ trợ kiểm tra khi đưa lên LMS/nộp thi và xóa sạch mẫu giọng gốc ngay sau nghiệm thu.',
  },
];
