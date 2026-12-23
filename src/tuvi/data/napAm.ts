import type { ElementType, NapAmInfo } from '../types.ts';

export const THIEN_CAN = [
  'Giáp',
  'Ất',
  'Bính',
  'Đinh',
  'Mậu',
  'Kỷ',
  'Canh',
  'Tân',
  'Nhâm',
  'Quý',
] as const;

export const DIA_CHI = [
  'Tý',
  'Sửu',
  'Dần',
  'Mão',
  'Thìn',
  'Tị',
  'Ngọ',
  'Mùi',
  'Thân',
  'Dậu',
  'Tuất',
  'Hợi',
] as const;

export const HOUR_LABELS = [
  'Tý (23:00–00:59)',
  'Sửu (01:00–02:59)',
  'Dần (03:00–04:59)',
  'Mão (05:00–06:59)',
  'Thìn (07:00–08:59)',
  'Tị (09:00–10:59)',
  'Ngọ (11:00–12:59)',
  'Mùi (13:00–14:59)',
  'Thân (15:00–16:59)',
  'Dậu (17:00–18:59)',
  'Tuất (19:00–20:59)',
  'Hợi (21:00–22:59)',
] as const;

export const ELEMENT_LABELS: Record<ElementType, string> = {
  kim: 'Kim',
  moc: 'Mộc',
  thuy: 'Thủy',
  hoa: 'Hỏa',
  tho: 'Thổ',
};

/** Ngũ hành của 12 cung Địa Chi */
export const BRANCH_ELEMENTS: readonly ElementType[] = [
  'thuy', // Tý
  'tho',  // Sửu
  'moc',  // Dần
  'moc',  // Mão
  'tho',  // Thìn
  'hoa',  // Tị
  'hoa',  // Ngọ
  'tho',  // Mùi
  'kim',  // Thân
  'kim',  // Dậu
  'tho',  // Tuất
  'thuy', // Hợi
];

export const CUC_BY_ELEMENT: Record<ElementType, { value: 2 | 3 | 4 | 5 | 6; name: string }> = {
  thuy: { value: 2, name: 'Thủy nhị cục' },
  moc: { value: 3, name: 'Mộc tam cục' },
  kim: { value: 4, name: 'Kim tứ cục' },
  tho: { value: 5, name: 'Thổ ngũ cục' },
  hoa: { value: 6, name: 'Hỏa lục cục' },
};

/** 30 cặp Nạp Âm theo thứ tự 60 Hoa Giáp (chỉ số floor(sexagenary / 2)) */
export const NAP_AM_30: readonly NapAmInfo[] = [
  { name: 'Hải Trung Kim', element: 'kim', shortDesc: 'Vàng trong biển — tiềm lực sâu, cần môi trường khai mở.' },
  { name: 'Lư Trung Hỏa', element: 'hoa', shortDesc: 'Lửa trong lò — bền bỉ, cần rèn giũa và mục tiêu rõ ràng.' },
  { name: 'Đại Lâm Mộc', element: 'moc', shortDesc: 'Gỗ rừng lớn — chí hướng rộng, hợp dẫn dắt và che chở.' },
  { name: 'Lộ Bàng Thổ', element: 'tho', shortDesc: 'Đất ven đường — thực tế, linh hoạt, dễ thích nghi cộng đồng.' },
  { name: 'Kiếm Phong Kim', element: 'kim', shortDesc: 'Vàng mũi kiếm — sắc bén, quyết đoán, có tinh thần kỷ luật.' },
  { name: 'Sơn Đầu Hỏa', element: 'hoa', shortDesc: 'Lửa đầu núi — rực sáng, nhiệt huyết, dễ bùng nhanh.' },
  { name: 'Giản Hạ Thủy', element: 'thuy', shortDesc: 'Nước khe suối — tinh tế, linh động, ưu tiên sự trong sáng.' },
  { name: 'Thành Đầu Thổ', element: 'tho', shortDesc: 'Đất đầu thành — vững chãi, trọng nguyên tắc và nền móng.' },
  { name: 'Bạch Lạp Kim', element: 'kim', shortDesc: 'Vàng chân đèn — sáng sạch, đang trong giai đoạn định hình.' },
  { name: 'Dương Liễu Mộc', element: 'moc', shortDesc: 'Gỗ cây liễu — mềm dẻo, khéo léo, giỏi ứng biến giao tiếp.' },
  { name: 'Tuyền Trung Thủy', element: 'thuy', shortDesc: 'Nước trong suối — mạch lạc, nuôi dưỡng tốt nếu có định hướng.' },
  { name: 'Ốc Thượng Thổ', element: 'tho', shortDesc: 'Đất nóc nhà — bảo vệ, giữ gìn trật tự và chuẩn mực.' },
  { name: 'Tích Lịch Hỏa', element: 'hoa', shortDesc: 'Lửa sấm sét — bộc phát mạnh, nhanh nhạy và đột phá.' },
  { name: 'Tùng Bách Mộc', element: 'moc', shortDesc: 'Gỗ tùng bách — chịu khó tốt, vững vàng qua nghịch cảnh.' },
  { name: 'Trường Lưu Thủy', element: 'thuy', shortDesc: 'Nước chảy dài — tầm nhìn xa, bền bỉ theo đường dài.' },
  { name: 'Sa Trung Kim', element: 'kim', shortDesc: 'Vàng trong cát — giá trị ẩn, cần gạn lọc và kiên nhẫn.' },
  { name: 'Sơn Hạ Hỏa', element: 'hoa', shortDesc: 'Lửa chân núi — ấm áp, kín đáo, hợp làm việc chiều sâu.' },
  { name: 'Bình Địa Mộc', element: 'moc', shortDesc: 'Cây đồng bằng — dễ phát triển ổn định khi gặp thời.' },
  { name: 'Bích Thượng Thổ', element: 'tho', shortDesc: 'Đất trên vách — cẩn trọng, cần điểm tựa chắc chắn.' },
  { name: 'Kim Bạch Kim', element: 'kim', shortDesc: 'Vàng lá — tinh tế, chuộng thẩm mỹ và sự chỉn chu.' },
  { name: 'Phúc Đăng Hỏa', element: 'hoa', shortDesc: 'Lửa đèn dầu — soi sáng trong yên tĩnh, bền nếu giữ nhịp.' },
  { name: 'Thiên Hà Thủy', element: 'thuy', shortDesc: 'Nước trên trời — rộng mở, trực giác tốt, ít bị bó buộc.' },
  { name: 'Đại Dịch Thổ', element: 'tho', shortDesc: 'Đất trạm dịch — giao thoa rộng, giỏi kết nối nhiều phía.' },
  { name: 'Thoa Xuyến Kim', element: 'kim', shortDesc: 'Vàng trang sức — duyên dáng, chú trọng chất lượng và hình ảnh.' },
  { name: 'Tang Đố Mộc', element: 'moc', shortDesc: 'Gỗ cây dâu — hữu ích, chăm chỉ, tạo giá trị thiết thực.' },
  { name: 'Đại Khê Thủy', element: 'thuy', shortDesc: 'Nước khe lớn — năng lượng mạnh, ưa khám phá và dịch chuyển.' },
  { name: 'Sa Trung Thổ', element: 'tho', shortDesc: 'Đất pha cát — uyển chuyển, bồi đắp tốt khi gặp đồng đội hợp.' },
  { name: 'Thiên Thượng Hỏa', element: 'hoa', shortDesc: 'Lửa trên trời — quang minh, hào sảng, có tinh thần lý tưởng.' },
  { name: 'Thạch Lựu Mộc', element: 'moc', shortDesc: 'Gỗ thạch lựu — sức sống dẻo dai, càng thử thách càng cứng.' },
  { name: 'Đại Hải Thủy', element: 'thuy', shortDesc: 'Nước biển lớn — dung chứa rộng, sâu sắc, tầm nhìn bao quát.' },
];

/** Tính chỉ số 0..59 trong Lục Thập Hoa Giáp từ (can 0..9, chi 0..11) */
export function getSexagenaryIndex(stem: number, branch: number): number {
  const s = ((stem % 10) + 10) % 10;
  const b = ((branch % 12) + 12) % 12;
  // Giải hệ x ≡ s (mod 10), x ≡ b (mod 12)
  const diff = ((s - b) % 10 + 10) % 10;
  if (diff % 2 !== 0) {
    throw new Error(`Cặp Can-Chi không hợp lệ: ${THIEN_CAN[s]} ${DIA_CHI[b]}`);
  }
  const k = diff / 2; // 0..4
  return (b + k * 12) % 60;
}

export function getNapAm(stem: number, branch: number): NapAmInfo {
  const idx = getSexagenaryIndex(stem, branch);
  return NAP_AM_30[Math.floor(idx / 2)];
}

/** Kiểm tra quan hệ Ngũ hành: A sinh B? */
export function elementGenerates(a: ElementType, b: ElementType): boolean {
  const cycle: Record<ElementType, ElementType> = {
    moc: 'hoa',
    hoa: 'tho',
    tho: 'kim',
    kim: 'thuy',
    thuy: 'moc',
  };
  return cycle[a] === b;
}

/** Kiểm tra quan hệ Ngũ hành: A khắc B? */
export function elementOvercomes(a: ElementType, b: ElementType): boolean {
  const cycle: Record<ElementType, ElementType> = {
    moc: 'tho',
    tho: 'thuy',
    thuy: 'hoa',
    hoa: 'kim',
    kim: 'moc',
  };
  return cycle[a] === b;
}

/** Mệnh chủ theo Địa Chi cung Mệnh */
export const MENH_CHU_BY_BRANCH: readonly string[] = [
  'Tham Lang',  // Tý
  'Cự Môn',     // Sửu
  'Lộc Tồn',    // Dần
  'Văn Khúc',   // Mão
  'Liêm Trinh', // Thìn
  'Vũ Khúc',    // Tị
  'Phá Quân',   // Ngọ
  'Vũ Khúc',    // Mùi
  'Liêm Trinh', // Thân
  'Văn Khúc',   // Dậu
  'Lộc Tồn',    // Tuất
  'Cự Môn',     // Hợi
];

/** Thân chủ theo Địa Chi năm sinh (Tý: Linh Tinh, Ngọ: Hỏa Tinh) */
export const THAN_CHU_BY_BRANCH: readonly string[] = [
  'Linh Tinh',   // Tý
  'Thiên Tướng', // Sửu
  'Thiên Lương', // Dần
  'Thiên Đồng',  // Mão
  'Văn Xương',   // Thìn
  'Thiên Cơ',    // Tị
  'Hỏa Tinh',    // Ngọ
  'Thiên Tướng', // Mùi
  'Thiên Lương', // Thân
  'Thiên Đồng',  // Dậu
  'Văn Xương',   // Tuất
  'Thiên Cơ',    // Hợi
];
