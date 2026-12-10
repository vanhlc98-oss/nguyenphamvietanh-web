export type AiRoleId = 'giao-vien' | 'cong-chuc' | 'ke-toan' | 'kinh-doanh';

export interface AiConsultingProfile {
  id: AiRoleId;
  shortName: string;
  name: string;
  headline: string;
  summary: string;
  freeSetup: string;
  paidAdvice: string;
  recommendedStack: string[];
  promptLink: string;
  defaultInterest: string;
}

export const AI_CONSULTING_PROFILES: AiConsultingProfile[] = [
  {
    id: 'giao-vien',
    shortName: 'Giáo viên',
    name: 'Giáo viên / Giảng viên',
    headline: 'Combo AI soạn giáo án, làm slide, tạo đề thi & giọng đọc bài giảng',
    summary:
      'Không cần mua dàn trải 3–4 tài khoản đắt tiền. Mình giúp bạn chọn đúng công cụ soạn bài, tạo hình minh họa, tách giọng nói và thiết lập sẵn trợ lý theo môn bạn dạy.',
    freeSetup: 'Gemini + NotebookLM + ChatGPT bản miễn phí đã xử lý tốt 80% việc soạn thảo & tra tài liệu.',
    paidAdvice: 'Chỉ nâng cấp 1 gói Plus/Pro hoặc công cụ giọng nói vào đợt làm bài giảng dự thi / khối lượng nhiều.',
    recommendedStack: [
      'ChatGPT / Claude: Lên khung giáo án, ma trận đề & Rubric chấm bài',
      'NotebookLM: Nạp SGK & tài liệu chuyên môn để hỏi – soạn đề không bịa chữ',
      'Canva / Avina AI: Dàn slide trực quan & tạo giọng đọc thuyết minh tự nhiên',
    ],
    promptLink: '/kho-prompt/#giao-vien',
    defaultInterest: 'Tư vấn công cụ & gói AI phục vụ Giảng dạy – Soạn bài cho Giáo viên',
  },
  {
    id: 'cong-chuc',
    shortName: 'Công chức / Văn phòng',
    name: 'Công chức / Viên chức / Hành chính',
    headline: 'Chuẩn hóa quy trình soạn thảo, tóm tắt văn bản dài & đảm bảo an toàn thông tin',
    summary:
      'Thiết lập bộ câu lệnh chuẩn văn phong công vụ, xử lý nhanh văn bản dài – biên bản họp mà vẫn tuân thủ chặt nguyên tắc ẩn danh, không đưa dữ liệu mật lên AI công cộng.',
    freeSetup: 'NotebookLM (tóm tắt tài liệu PDF nội bộ dạng nguồn riêng) + Gemini / ChatGPT bản chuẩn.',
    paidAdvice: 'Cân nhắc gói Pro khi cơ quan/cá nhân xử lý nhiều báo cáo tổng hợp dài hoặc cần tạo slide họp nhanh.',
    recommendedStack: [
      'NotebookLM: Đọc – đối chiếu văn bản quy phạm & tóm tắt có trích dẫn trang nguồn',
      'ChatGPT / Claude: Chuyển ghi chép cuộc họp thành biên bản & dự thảo công văn NĐ 30',
      'Khung ẩn danh dữ liệu: Lọc bỏ thông tin nhạy cảm trước khi đưa vào AI',
    ],
    promptLink: '/kho-prompt/#van-phong',
    defaultInterest: 'Tư vấn công cụ & gói AI phục vụ Công vụ – Văn phòng',
  },
  {
    id: 'ke-toan',
    shortName: 'Kế toán',
    name: 'Kế toán / Tài chính đơn vị',
    headline: 'Dùng AI viết công thức Excel, đối chiếu bảng biểu & đọc nhanh thông tư mới',
    summary:
      'Hướng dẫn dùng AI như một trợ lý Excel/văn bản pháp quy: giải thích điểm mới Thông tư, gợi ý hàm SUMIFS/XLOOKUP/tách chuỗi và rà soát thuyết minh nhanh hơn gấp nhiều lần.',
    freeSetup: 'ChatGPT / Claude miễn phí + NotebookLM nạp file PDF Thông tư 24, Thông tư 141 để tra cứu tức thì.',
    paidAdvice: 'Nâng cấp gói có phân tích file bảng tính (đã ẩn danh tên đơn vị/tài khoản) nếu thường xuyên xử lý bảng lớn.',
    recommendedStack: [
      'NotebookLM: Hỏi đáp trực tiếp trên PDF văn bản chế độ kế toán – tài sản công',
      'ChatGPT / Claude: Viết công thức Excel phức tạp & giải thích nguyên nhân lệch số',
      'Kho 18 Prompt Kế toán có sẵn ô điền nhanh trên trang Kho Prompt AI',
    ],
    promptLink: '/kho-prompt/#ke-toan',
    defaultInterest: 'Tư vấn công cụ & gói AI hỗ trợ Excel – Văn bản cho Kế toán',
  },
  {
    id: 'kinh-doanh',
    shortName: 'Doanh nhân / Shop',
    name: 'Doanh nhân / Chủ shop / Hộ kinh doanh',
    headline: 'Biến AI thành nhân sự viết bài bán hàng, làm ảnh sản phẩm & kịch bản chốt đơn',
    summary:
      'Tối ưu chi phí marketing và chăm sóc khách hàng: tự viết bài đăng Facebook/Zalo thu hút, tạo ảnh sản phẩm bắt mắt, lập mẫu trả lời khách hàng và quản lý công việc gọn nhẹ.',
    freeSetup: 'ChatGPT + công cụ thiết kế mẫu bài đăng mạng xã hội đủ dùng cho giai đoạn khởi động.',
    paidAdvice: 'Chọn 1 gói AI chính + thiết lập sẵn bộ "Trợ lý thương hiệu riêng" để nhân viên/chủ shop viết bài đồng nhất giọng văn.',
    recommendedStack: [
      'Trợ lý viết bài Zalo / Facebook: Tạo 10 ý tưởng & bài đăng bán hàng trong 5 phút',
      'AI tạo hình ảnh sản phẩm / banner khuyến mãi sạch đẹp đồng bộ màu thương hiệu',
      'Tích hợp kịch bản trả lời khách hàng & chốt đơn nhanh qua Zalo',
    ],
    promptLink: '/kho-prompt/#lanh-dao',
    defaultInterest: 'Tư vấn công cụ & gói AI bán hàng cho Doanh nhân / Hộ kinh doanh',
  },
];
