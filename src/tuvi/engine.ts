import {
  BRANCH_ELEMENTS,
  CUC_BY_ELEMENT,
  DIA_CHI,
  ELEMENT_LABELS,
  HOUR_LABELS,
  MENH_CHU_BY_BRANCH,
  THIEN_CAN,
  THAN_CHU_BY_BRANCH,
  elementGenerates,
  elementOvercomes,
  getNapAm,
} from './data/napAm.ts';
import {
  addSolarDays,
  getDayCanChi,
  getHourStem,
  getMonthCanChi,
  getYearCanChi,
  lunarToSolar,
  solarToLunar,
} from './lunar.ts';
import type {
  Brightness,
  ChartInput,
  ChartOptions,
  ChartResult,
  ElementType,
  LunarDate,
  Palace,
  PlacedStar,
  StarGroup,
  StarNature,
  TuHoaSchool,
} from './types.ts';

export const DEFAULT_CHART_OPTIONS: ChartOptions = {
  leapMonthRule: 'keep',
  ziHourRule: 'next_day',
  daiHanStart: 'menh',
  tuHoaSchool: 'vn',
};

const PALACE_NAMES = [
  'Mệnh',
  'Phụ Mẫu',
  'Phúc Đức',
  'Điền Trạch',
  'Quan Lộc',
  'Nô Bộc',
  'Thiên Di',
  'Tật Ách',
  'Tài Bạch',
  'Tử Tức',
  'Phu Thê',
  'Huynh Đệ',
] as const;

const TRANG_SINH_NAMES = [
  'Tràng Sinh',
  'Mộc Dục',
  'Quan Đới',
  'Lâm Quan',
  'Đế Vượng',
  'Suy',
  'Bệnh',
  'Tử',
  'Mộ',
  'Tuyệt',
  'Thai',
  'Dưỡng',
] as const;

const LOC_TON_BY_STEM = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0] as const;

/** Khôi – Việt chuẩn Nam phái VN (Tử Vi Đẩu Số Tân Biên: Canh Tân phùng Mã Hổ) */
const KHOI_VIET_VN: readonly [number, number][] = [
  [1, 7],  // Giáp: Sửu, Mùi
  [0, 8],  // Ất: Tý, Thân
  [11, 9], // Bính: Hợi, Dậu
  [11, 9], // Đinh: Hợi, Dậu
  [1, 7],  // Mậu: Sửu, Mùi
  [0, 8],  // Kỷ: Tý, Thân
  [6, 2],  // Canh: Ngọ, Dần
  [6, 2],  // Tân: Ngọ, Dần
  [3, 5],  // Nhâm: Mão, Tị
  [3, 5],  // Quý: Mão, Tị
];

/** Khôi – Việt theo Tử Vi Đẩu Số Toàn Thư (Giáp Mậu Canh Ngưu Dương, Lục Tân phùng Mã Hổ) */
const KHOI_VIET_TOAN_THU: readonly [number, number][] = [
  [1, 7],  // Giáp: Sửu, Mùi
  [0, 8],  // Ất: Tý, Thân
  [11, 9], // Bính: Hợi, Dậu
  [11, 9], // Đinh: Hợi, Dậu
  [1, 7],  // Mậu: Sửu, Mùi
  [0, 8],  // Kỷ: Tý, Thân
  [1, 7],  // Canh: Sửu, Mùi
  [6, 2],  // Tân: Ngọ, Dần
  [3, 5],  // Nhâm: Mão, Tị
  [3, 5],  // Quý: Mão, Tị
];

const THIEN_QUAN_BY_STEM = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6] as const;
const THIEN_PHUC_BY_STEM = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5] as const;
const LUU_HA_BY_STEM = [9, 10, 7, 8, 5, 6, 4, 3, 11, 2] as const;
const THIEN_TRU_BY_STEM = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10] as const;

/** Nhàn cung theo *Tử Vi Đẩu Số Toàn Thư* (tr. 62–63) */
const NHAN_CUNG_MAP: Record<string, readonly number[]> = {
  tu_vi: [0, 4, 11],
  tham_lang: [2, 8],
  thien_tuong: [4, 10],
  that_sat: [4, 11],
  thien_luong: [5],
  thien_co: [5],
  pha_quan: [5, 8],
  vu_khuc: [8],
};

/** Bảng Miếu/Vượng/Đắc/Bình/Hãm của 14 chính tinh (đối chiếu Toàn Thư tr. 21–40 & Nam phái VN) */
const MAJOR_BRIGHTNESS: Record<string, readonly Brightness[]> = {
  //             Tý   Sửu  Dần  Mão  Thìn Tị   Ngọ  Mùi  Thân Dậu  Tuất Hợi
  tu_vi:       ['B', 'D', 'M', 'B', 'V', 'M', 'M', 'D', 'M', 'B', 'V', 'B'],
  thien_co:    ['M', 'H', 'D', 'V', 'M', 'B', 'M', 'H', 'D', 'V', 'M', 'B'],
  thai_duong:  ['H', 'D', 'V', 'M', 'V', 'V', 'M', 'D', 'B', 'H', 'H', 'H'],
  vu_khuc:     ['V', 'M', 'V', 'D', 'M', 'H', 'V', 'M', 'V', 'D', 'M', 'H'],
  thien_dong:  ['V', 'H', 'M', 'D', 'B', 'M', 'H', 'H', 'M', 'H', 'B', 'M'],
  liem_trinh:  ['V', 'D', 'M', 'H', 'V', 'H', 'V', 'D', 'M', 'H', 'V', 'H'],
  thien_phu:   ['M', 'M', 'M', 'B', 'V', 'D', 'M', 'M', 'M', 'B', 'V', 'D'],
  thai_am:     ['V', 'D', 'H', 'H', 'H', 'H', 'H', 'D', 'V', 'M', 'M', 'M'],
  tham_lang:   ['H', 'M', 'D', 'H', 'M', 'H', 'H', 'M', 'D', 'H', 'M', 'H'],
  cu_mon:      ['V', 'H', 'M', 'M', 'H', 'H', 'V', 'H', 'M', 'M', 'H', 'V'],
  thien_tuong: ['M', 'D', 'M', 'H', 'D', 'D', 'M', 'D', 'M', 'H', 'D', 'D'],
  thien_luong: ['V', 'D', 'V', 'V', 'M', 'H', 'M', 'D', 'V', 'H', 'M', 'H'],
  that_sat:    ['M', 'D', 'M', 'H', 'H', 'V', 'M', 'D', 'M', 'H', 'H', 'V'],
  pha_quan:    ['M', 'V', 'H', 'H', 'D', 'H', 'M', 'V', 'H', 'H', 'D', 'H'],
};

/** Ngũ hành của 14 chính tinh */
const MAJOR_META: Record<string, { name: string; element: ElementType; nature: StarNature }> = {
  tu_vi:       { name: 'Tử Vi',       element: 'tho',  nature: 'cat' },
  thien_co:    { name: 'Thiên Cơ',    element: 'moc',  nature: 'cat' },
  thai_duong:  { name: 'Thái Dương',  element: 'hoa',  nature: 'cat' },
  vu_khuc:     { name: 'Vũ Khúc',     element: 'kim',  nature: 'cat' },
  thien_dong:  { name: 'Thiên Đồng',  element: 'thuy', nature: 'cat' },
  liem_trinh:  { name: 'Liêm Trinh',  element: 'hoa',  nature: 'trung' },
  thien_phu:   { name: 'Thiên Phủ',   element: 'tho',  nature: 'cat' },
  thai_am:     { name: 'Thái Âm',     element: 'thuy', nature: 'cat' },
  tham_lang:   { name: 'Tham Lang',   element: 'thuy', nature: 'trung' },
  cu_mon:      { name: 'Cự Môn',      element: 'thuy', nature: 'trung' },
  thien_tuong: { name: 'Thiên Tướng', element: 'thuy', nature: 'cat' },
  thien_luong: { name: 'Thiên Lương', element: 'moc',  nature: 'cat' },
  that_sat:    { name: 'Thất Sát',    element: 'kim',  nature: 'hung' },
  pha_quan:    { name: 'Phá Quân',    element: 'thuy', nature: 'hung' },
};

/** Bảng Tứ Hóa theo Can năm (0 = Giáp … 9 = Quý) */
const TU_HOA_VN: readonly { loc: string; quyen: string; khoa: string; ky: string }[] = [
  { loc: 'liem_trinh', quyen: 'pha_quan',   khoa: 'vu_khuc',     ky: 'thai_duong' }, // Giáp
  { loc: 'thien_co',   quyen: 'thien_luong', khoa: 'tu_vi',      ky: 'thai_am' },    // Ất
  { loc: 'thien_dong', quyen: 'thien_co',   khoa: 'van_xuong',   ky: 'liem_trinh' }, // Bính
  { loc: 'thai_am',    quyen: 'thien_dong', khoa: 'thien_co',    ky: 'cu_mon' },     // Đinh
  { loc: 'tham_lang',  quyen: 'thai_am',    khoa: 'huu_bat',     ky: 'thien_co' },   // Mậu
  { loc: 'vu_khuc',    quyen: 'tham_lang',  khoa: 'thien_luong', ky: 'van_khuc' },   // Kỷ
  { loc: 'thai_duong', quyen: 'vu_khuc',    khoa: 'thai_am',     ky: 'thien_dong' }, // Canh
  { loc: 'cu_mon',     quyen: 'thai_duong', khoa: 'van_khuc',    ky: 'van_xuong' },  // Tân
  { loc: 'thien_luong', quyen: 'tu_vi',     khoa: 'ta_phu',      ky: 'vu_khuc' },    // Nhâm
  { loc: 'pha_quan',   quyen: 'cu_mon',     khoa: 'thai_am',     ky: 'tham_lang' },  // Quý
];

const TU_HOA_TOAN_THU: readonly { loc: string; quyen: string; khoa: string; ky: string }[] = [
  ...TU_HOA_VN.slice(0, 6),
  { loc: 'thai_duong', quyen: 'vu_khuc', khoa: 'thien_dong', ky: 'thai_am' }, // Canh (dị bản Toàn Thư)
  TU_HOA_VN[7],
  { loc: 'thien_luong', quyen: 'tu_vi', khoa: 'thien_phu', ky: 'vu_khuc' },   // Nhâm (dị bản Toàn Thư)
  TU_HOA_VN[9],
];

const STAR_DISPLAY_NAMES: Record<string, string> = {
  ...Object.fromEntries(Object.entries(MAJOR_META).map(([k, v]) => [k, v.name])),
  van_xuong: 'Văn Xương',
  van_khuc: 'Văn Khúc',
  ta_phu: 'Tả Phụ',
  huu_bat: 'Hữu Bật',
  thien_phu: 'Thiên Phủ',
};

function getTuHoaTable(school: TuHoaSchool) {
  return school === 'toan_thu' ? TU_HOA_TOAN_THU : TU_HOA_VN;
}

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/** Tính vị trí sao Tử Vi từ ngày âm (1..30) và Cục (2..6) */
export function getTuViBranch(lunarDay: number, cuc: number): number {
  const remainder = lunarDay % cuc === 0 ? 0 : cuc - (lunarDay % cuc);
  const quotient = (lunarDay + remainder) / cuc;
  const base = 2 + quotient - 1;
  if (remainder === 0) {
    return mod(base, 12);
  }
  return remainder % 2 === 0 ? mod(base + remainder, 12) : mod(base - remainder, 12);
}

/** Xác định vị trí 2 cung Tuần Trung Không Vong */
export function getTuanBranches(yearStem: number, yearBranch: number): [number, number] {
  const giapBranch = mod(yearBranch - yearStem, 12);
  return [mod(giapBranch - 2, 12), mod(giapBranch - 1, 12)];
}

/** Xác định vị trí 2 cung Triệt Lộ Không Vong */
export function getTrietBranches(yearStem: number): [number, number] {
  const pairs: readonly [number, number][] = [
    [8, 9],   // Giáp / Kỷ: Thân – Dậu
    [6, 7],   // Ất / Canh: Ngọ – Mùi
    [4, 5],   // Bính / Tân: Thìn – Tị
    [2, 3],   // Đinh / Nhâm: Dần – Mão
    [0, 1],   // Mậu / Quý: Tý – Sửu
  ];
  return pairs[yearStem % 5];
}

/** Tính cặp Tam hợp của một cung */
export function getTamHopBranches(branch: number): [number, number] {
  return [mod(branch + 4, 12), mod(branch + 8, 12)];
}

/** Tính cung Xung chiếu (đối diện) */
export function getXungChieuBranch(branch: number): number {
  return mod(branch + 6, 12);
}

/** Tính 2 cung Lân phương (giáp cung) */
export function getLanPhuongBranches(branch: number): [number, number] {
  return [mod(branch - 1, 12), mod(branch + 1, 12)];
}

function getDaoHoaBranch(chi: number): number {
  const r = chi % 4;
  if (r === 0) return 9; // Thân Tý Thìn -> Dậu
  if (r === 1) return 6; // Tị Dậu Sửu -> Ngọ
  if (r === 2) return 3; // Dần Ngọ Tuất -> Mão
  return 0;              // Hợi Mão Mùi -> Tý
}

function getThienMaBranch(chi: number): number {
  const r = chi % 4;
  if (r === 0) return 2;  // Thân Tý Thìn -> Dần
  if (r === 1) return 11; // Tị Dậu Sửu -> Hợi
  if (r === 2) return 8;  // Dần Ngọ Tuất -> Thân
  return 5;               // Hợi Mão Mùi -> Tị
}

function getHoaCaiBranch(chi: number): number {
  const r = chi % 4;
  if (r === 0) return 4;  // Thân Tý Thìn -> Thìn
  if (r === 1) return 1;  // Tị Dậu Sửu -> Sửu
  if (r === 2) return 10; // Dần Ngọ Tuất -> Tuất
  return 7;               // Hợi Mão Mùi -> Mùi
}

function getKiepSatBranch(chi: number): number {
  const r = chi % 4;
  if (r === 0) return 5;  // Thân Tý Thìn -> Tị
  if (r === 1) return 2;  // Tị Dậu Sửu -> Dần
  if (r === 2) return 11; // Dần Ngọ Tuất -> Hợi
  return 8;               // Hợi Mão Mùi -> Thân
}

function getPhaToaiBranch(chi: number): number {
  const r = chi % 3;
  if (r === 0) return 5; // Tý Ngọ Mão Dậu -> Tị
  if (r === 2) return 9; // Dần Thân Tị Hợi -> Dậu
  return 1;              // Thìn Tuất Sửu Mùi -> Sửu
}

function getCoQuaBranches(chi: number): [number, number] {
  if (chi === 11 || chi === 0 || chi === 1) return [2, 10]; // Hợi Tý Sửu -> Dần, Tuất
  if (chi === 2 || chi === 3 || chi === 4) return [5, 1];   // Dần Mão Thìn -> Tị, Sửu
  if (chi === 5 || chi === 6 || chi === 7) return [8, 4];   // Tị Ngọ Mùi -> Thân, Thìn
  return [11, 7];                                           // Thân Dậu Tuất -> Hợi, Mùi
}

function getHoaLinhBranches(
  chi: number,
  hourBranch: number,
  isThuan: boolean,
  school: TuHoaSchool
): [number, number] {
  let hoaBase: number;
  let linhBase: number;
  const r = chi % 4;
  if (r === 2) {
    // Dần Ngọ Tuất
    hoaBase = 1;  // Sửu
    linhBase = 3; // Mão
  } else if (r === 0) {
    // Thân Tý Thìn
    hoaBase = 2;  // Dần
    linhBase = 10; // Tuất
  } else if (r === 1) {
    // Tị Dậu Sửu
    hoaBase = 3;  // Mão
    linhBase = 10; // Tuất
  } else {
    // Hợi Mão Mùi
    hoaBase = 9;  // Dậu
    linhBase = 10; // Tuất
  }
  // Toàn Thư (Trần Đoàn): Hỏa và Linh đều đi thuận từ cung khởi đến giờ sinh
  if (school === 'toan_thu') {
    return [mod(hoaBase + hourBranch, 12), mod(linhBase + hourBranch, 12)];
  }
  // Nam phái VN (Tân Biên): Dương Nam/Âm Nữ Hỏa thuận Linh nghịch; Âm Nam/Dương Nữ ngược lại
  const hoa = isThuan ? mod(hoaBase + hourBranch, 12) : mod(hoaBase - hourBranch, 12);
  const linh = isThuan ? mod(linhBase - hourBranch, 12) : mod(linhBase + hourBranch, 12);
  return [hoa, linh];
}

function getTieuHanBase(chi: number): number {
  const r = chi % 4;
  if (r === 2) return 4;  // Dần Ngọ Tuất -> Thìn
  if (r === 0) return 10; // Thân Tý Thìn -> Tuất
  if (r === 1) return 7;  // Tị Dậu Sửu -> Mùi
  return 1;               // Hợi Mão Mùi -> Sửu
}

function getTrangSinhBase(cuc: 2 | 3 | 4 | 5 | 6): number {
  if (cuc === 2 || cuc === 5) return 8; // Thủy & Thổ -> Thân
  if (cuc === 3) return 11;             // Mộc -> Hợi
  if (cuc === 4) return 5;              // Kim -> Tị
  return 2;                             // Hỏa -> Dần
}

/** Tính Cục từ Can của cung Mệnh và Chi của cung Mệnh (Nạp Âm) */
function getCucFromMenh(menhStem: number, menhBranch: number): { value: 2 | 3 | 4 | 5 | 6; name: string; element: ElementType } {
  const napAm = getNapAm(menhStem, menhBranch);
  const cuc = CUC_BY_ELEMENT[napAm.element];
  return { ...cuc, element: napAm.element };
}

function getMenhCucRelation(menhElement: ElementType, cucElement: ElementType): ChartResult['menhCucRelation'] {
  if (menhElement === cucElement) {
    return {
      code: 'binh_hoa',
      label: 'Mệnh Cục bình hòa',
      detail: `Bản mệnh (${ELEMENT_LABELS[menhElement]}) và Cục (${ELEMENT_LABELS[cucElement]}) đồng hành — nhịp sống ổn định, dễ giữ cân bằng.`,
    };
  }
  if (elementGenerates(cucElement, menhElement)) {
    return {
      code: 'cuc_sinh_menh',
      label: 'Cục sinh Mệnh',
      detail: `Cục (${ELEMENT_LABELS[cucElement]}) tương sinh bản mệnh (${ELEMENT_LABELS[menhElement]}) — hoàn cảnh thường nâng đỡ, thuận lợi khi khởi sự.`,
    };
  }
  if (elementGenerates(menhElement, cucElement)) {
    return {
      code: 'menh_sinh_cuc',
      label: 'Mệnh sinh Cục',
      detail: `Bản mệnh (${ELEMENT_LABELS[menhElement]}) sinh xuất cho Cục (${ELEMENT_LABELS[cucElement]}) — hay cho đi, đầu tư công sức trước rồi mới thu hoạch.`,
    };
  }
  if (elementOvercomes(menhElement, cucElement)) {
    return {
      code: 'menh_khac_cuc',
      label: 'Mệnh khắc Cục',
      detail: `Bản mệnh (${ELEMENT_LABELS[menhElement]}) chế ngự Cục (${ELEMENT_LABELS[cucElement]}) — tự lực vươn lên, chịu áp lực tốt nhưng cần kiên trì.`,
    };
  }
  return {
    code: 'cuc_khac_menh',
    label: 'Cục khắc Mệnh',
    detail: `Cục (${ELEMENT_LABELS[cucElement]}) khắc bản mệnh (${ELEMENT_LABELS[menhElement]}) — môi trường tạo nhiều bài toán rèn luyện, rất cần chọn đúng thời điểm.`,
  };
}

/** Hàm chính: lập lá số Tử Vi Đẩu Số hoàn chỉnh */
export function buildChart(input: ChartInput): ChartResult {
  const options: ChartOptions = {
    ...DEFAULT_CHART_OPTIONS,
    ...input.options,
  };

  if (input.hourBranch < 0 || input.hourBranch > 11) {
    throw new Error('Giờ sinh không hợp lệ (chỉ nhận 0..11).');
  }

  // 1. Quy đổi Dương ↔ Âm gốc
  let inputSolar =
    input.calendarType === 'solar'
      ? { day: input.day, month: input.month, year: input.year }
      : lunarToSolar(input.day, input.month, input.year, Boolean(input.isLeapMonth));

  let inputLunar: LunarDate =
    input.calendarType === 'lunar'
      ? { day: input.day, month: input.month, year: input.year, isLeap: Boolean(input.isLeapMonth) }
      : solarToLunar(inputSolar.day, inputSolar.month, inputSolar.year);

  // 2. Xử lý giờ Tý sớm (23:00–23:59)
  let effectiveSolar = { ...inputSolar };
  if (input.hourBranch === 0 && input.isEarlyZi && options.ziHourRule === 'next_day') {
    effectiveSolar = addSolarDays(inputSolar, 1);
  }
  let effectiveLunar = solarToLunar(effectiveSolar.day, effectiveSolar.month, effectiveSolar.year);

  // 3. Xử lý tháng nhuận theo rule người dùng chọn
  if (effectiveLunar.isLeap && options.leapMonthRule === 'split' && effectiveLunar.day >= 16) {
    const nextMonth = effectiveLunar.month === 12 ? 1 : effectiveLunar.month + 1;
    const nextYear = effectiveLunar.month === 12 ? effectiveLunar.year + 1 : effectiveLunar.year;
    effectiveLunar = {
      ...effectiveLunar,
      month: nextMonth,
      year: nextYear,
    };
  }

  const ld = effectiveLunar.day;
  const lm = effectiveLunar.month;
  const ly = effectiveLunar.year;

  // 4. Can Chi Tứ Trụ
  const yearCC = getYearCanChi(ly);
  const monthCC = getMonthCanChi(lm, yearCC.stem);
  const dayCC = getDayCanChi(effectiveSolar);
  const hourStem = getHourStem(dayCC.stem, input.hourBranch);

  const polarity = yearCC.stem % 2 === 0 ? 'duong' : 'am';
  const isThuan = (polarity === 'duong' && input.gender === 'nam') || (polarity === 'am' && input.gender === 'nu');
  const amDuongLabel = `${polarity === 'duong' ? 'Dương' : 'Âm'} ${input.gender === 'nam' ? 'Nam' : 'Nữ'}`;

  // 5. Cung Mệnh, Cung Thân, 12 cung
  const monthPos = mod(2 + lm - 1, 12);
  const menhPos = mod(monthPos - input.hourBranch, 12);
  const thanPos = mod(monthPos + input.hourBranch, 12);

  const danStem = ((yearCC.stem % 5) * 2 + 2) % 10;
  // Can của cung Mệnh theo Ngũ Hổ Độn (10 Thiên Can — đồng nhất với stemIndex của 12 cung)
  const menhStem = mod(danStem + mod(menhPos - 2, 12), 10);

  const napAm = getNapAm(yearCC.stem, yearCC.branch);
  const cuc = getCucFromMenh(menhStem, menhPos);
  const menhCucRelation = getMenhCucRelation(napAm.element, cuc.element);

  const isMenhDuong = menhPos % 2 === 0;
  const isThuanLy = (polarity === 'duong' && isMenhDuong) || (polarity === 'am' && !isMenhDuong);

  const tuanBranches = getTuanBranches(yearCC.stem, yearCC.branch);
  const trietBranches = getTrietBranches(yearCC.stem);

  // 6. Khởi tạo 12 cung trống
  const palacesByBranch: Palace[] = Array.from({ length: 12 }, (_, branch) => {
    const palaceOrder = mod(branch - menhPos, 12);
    const stemIndex = mod(danStem + mod(branch - 2, 12), 10);
    return {
      branchIndex: branch,
      branchName: DIA_CHI[branch],
      stemIndex,
      stemName: THIEN_CAN[stemIndex],
      palaceOrder,
      palaceName: PALACE_NAMES[palaceOrder],
      element: BRANCH_ELEMENTS[branch],
      isMenh: branch === menhPos,
      isThan: branch === thanPos,
      isVoChinhDieu: true,
      hasTuan: tuanBranches[0] === branch || tuanBranches[1] === branch,
      hasTriet: trietBranches[0] === branch || trietBranches[1] === branch,
      daiHanStart: 0,
      daiHanEnd: 0,
      trangSinhName: '',
      majorStars: [],
      minorStars: [],
      transitStars: [],
      tieuHanAges: [],
    };
  });

  // 7. Vòng Đại hạn (10 năm) & Vòng Tràng Sinh
  const daiHanOrigin =
    options.daiHanStart === 'menh'
      ? menhPos
      : isThuan
        ? mod(menhPos + 1, 12)  // Phụ Mẫu
        : mod(menhPos - 1, 12); // Huynh Đệ

  const trangSinhBase = getTrangSinhBase(cuc.value);

  for (let i = 0; i < 12; i += 1) {
    const dhBranch = isThuan ? mod(daiHanOrigin + i, 12) : mod(daiHanOrigin - i, 12);
    palacesByBranch[dhBranch].daiHanStart = cuc.value + i * 10;
    palacesByBranch[dhBranch].daiHanEnd = cuc.value + i * 10 + 9;

    const tsBranch = isThuan ? mod(trangSinhBase + i, 12) : mod(trangSinhBase - i, 12);
    palacesByBranch[tsBranch].trangSinhName = TRANG_SINH_NAMES[i];
  }

  // 8. Tiểu hạn 1 năm (Nam thuận, Nữ nghịch)
  const tieuHanBase = getTieuHanBase(yearCC.branch);
  for (let age = 1; age <= 108; age += 1) {
    const step = age - 1;
    const thBranch = input.gender === 'nam' ? mod(tieuHanBase + step, 12) : mod(tieuHanBase - step, 12);
    palacesByBranch[thBranch].tieuHanAges.push(age);
  }

  // Helper thêm sao & gắn Tứ Hóa nếu khớp
  const tuHoa = getTuHoaTable(options.tuHoaSchool)[yearCC.stem];
  const findTuHoa = (starId: string): PlacedStar['tuHoa'] => {
    if (tuHoa.loc === starId) return 'loc';
    if (tuHoa.quyen === starId) return 'quyen';
    if (tuHoa.khoa === starId) return 'khoa';
    if (tuHoa.ky === starId) return 'ky';
    return undefined;
  };

  const addMajor = (branch: number, id: string) => {
    const meta = MAJOR_META[id];
    const brightness = MAJOR_BRIGHTNESS[id][branch];
    const isNhaCung = NHAN_CUNG_MAP[id]?.includes(branch) ?? false;
    palacesByBranch[branch].majorStars.push({
      id,
      name: meta.name,
      group: 'chinh',
      element: meta.element,
      nature: meta.nature,
      brightness,
      tuHoa: findTuHoa(id),
      isNhaCung,
    });
    palacesByBranch[branch].isVoChinhDieu = false;
  };

  const addMinor = (
    branch: number,
    id: string,
    name: string,
    group: StarGroup,
    element: ElementType,
    nature: StarNature,
    brightness?: Brightness
  ) => {
    palacesByBranch[branch].minorStars.push({
      id,
      name,
      group,
      element,
      nature,
      brightness,
      tuHoa: findTuHoa(id),
    });
  };

  // 9. An 14 Chính Tinh
  const tuViPos = getTuViBranch(ld, cuc.value);
  addMajor(tuViPos, 'tu_vi');
  addMajor(mod(tuViPos - 1, 12), 'thien_co');
  addMajor(mod(tuViPos - 3, 12), 'thai_duong');
  addMajor(mod(tuViPos - 4, 12), 'vu_khuc');
  addMajor(mod(tuViPos - 5, 12), 'thien_dong');
  addMajor(mod(tuViPos - 8, 12), 'liem_trinh');

  const thienPhuPos = mod(4 - tuViPos, 12);
  addMajor(thienPhuPos, 'thien_phu');
  addMajor(mod(thienPhuPos + 1, 12), 'thai_am');
  addMajor(mod(thienPhuPos + 2, 12), 'tham_lang');
  addMajor(mod(thienPhuPos + 3, 12), 'cu_mon');
  addMajor(mod(thienPhuPos + 4, 12), 'thien_tuong');
  addMajor(mod(thienPhuPos + 5, 12), 'thien_luong');
  addMajor(mod(thienPhuPos + 6, 12), 'that_sat');
  addMajor(mod(thienPhuPos + 10, 12), 'pha_quan');

  // 10. Lục Cát & Lục Sát
  const vanXuong = mod(10 - input.hourBranch, 12);
  const vanKhuc = mod(4 + input.hourBranch, 12);
  const taPhu = mod(4 + lm - 1, 12);
  const huuBat = mod(10 - (lm - 1), 12);
  const khoiVietTable = options.tuHoaSchool === 'toan_thu' ? KHOI_VIET_TOAN_THU : KHOI_VIET_VN;
  const [thienKhoi, thienViet] = khoiVietTable[yearCC.stem];

  addMinor(vanXuong, 'van_xuong', 'Văn Xương', 'cat', 'kim', 'cat');
  addMinor(vanKhuc, 'van_khuc', 'Văn Khúc', 'cat', 'thuy', 'cat');
  addMinor(taPhu, 'ta_phu', 'Tả Phụ', 'cat', 'tho', 'cat');
  addMinor(huuBat, 'huu_bat', 'Hữu Bật', 'cat', 'thuy', 'cat');
  addMinor(thienKhoi, 'thien_khoi', 'Thiên Khôi', 'cat', 'hoa', 'cat');
  addMinor(thienViet, 'thien_viet', 'Thiên Việt', 'cat', 'hoa', 'cat');

  const locTon = LOC_TON_BY_STEM[yearCC.stem];
  const kinhDuong = mod(locTon + 1, 12);
  const daLa = mod(locTon - 1, 12);
  const [hoaTinh, linhTinh] = getHoaLinhBranches(
    yearCC.branch,
    input.hourBranch,
    isThuan,
    options.tuHoaSchool
  );
  const diaKiep = mod(11 + input.hourBranch, 12);
  const diaKhong = mod(11 - input.hourBranch, 12);

  addMinor(kinhDuong, 'kinh_duong', 'Kình Dương', 'sat', 'kim', 'hung');
  addMinor(daLa, 'da_la', 'Đà La', 'sat', 'kim', 'hung');
  addMinor(hoaTinh, 'hoa_tinh', 'Hỏa Tinh', 'sat', 'hoa', 'hung');
  addMinor(linhTinh, 'linh_tinh', 'Linh Tinh', 'sat', 'hoa', 'hung');
  addMinor(diaKhong, 'dia_khong', 'Địa Không', 'sat', 'hoa', 'hung');
  addMinor(diaKiep, 'dia_kiep', 'Địa Kiếp', 'sat', 'hoa', 'hung');

  // 11. Vòng Lộc Tồn (12 sao) & Quốc Ấn / Đường Phù
  const locTonRing: readonly [string, string, ElementType, StarNature][] = [
    ['bac_si', 'Bác Sĩ', 'thuy', 'cat'],
    ['luc_si', 'Lực Sĩ', 'hoa', 'trung'],
    ['thanh_long', 'Thanh Long', 'thuy', 'cat'],
    ['tieu_hao', 'Tiểu Hao', 'hoa', 'hung'],
    ['tuong_quan', 'Tướng Quân', 'moc', 'trung'],
    ['tau_thu', 'Tấu Thư', 'kim', 'cat'],
    ['phi_liem', 'Phi Liêm', 'hoa', 'hung'],
    ['hi_than', 'Hỉ Thần', 'hoa', 'cat'],
    ['benh_phu', 'Bệnh Phù', 'tho', 'hung'],
    ['dai_hao', 'Đại Hao', 'hoa', 'hung'],
    ['phuc_binh', 'Phục Binh', 'hoa', 'hung'],
    ['quan_phu_lt', 'Quan Phủ', 'hoa', 'hung'],
  ];
  addMinor(locTon, 'loc_ton', 'Lộc Tồn', 'loc_ton', 'tho', 'cat');
  locTonRing.forEach(([id, name, el, nat], idx) => {
    const pos = isThuan ? mod(locTon + idx, 12) : mod(locTon - idx, 12);
    addMinor(pos, id, name, 'loc_ton', el, nat);
  });
  addMinor(mod(locTon + 8, 12), 'quoc_an', 'Quốc Ấn', 'phu', 'tho', 'cat');
  addMinor(mod(locTon + 5, 12), 'duong_phu', 'Đường Phù', 'phu', 'moc', 'cat');

  // 12. Vòng Thái Tuế (12 sao — luôn thuận)
  const thaiTueRing: readonly [string, string, ElementType, StarNature][] = [
    ['thai_tue', 'Thái Tuế', 'hoa', 'trung'],
    ['thieu_duong', 'Thiếu Dương', 'hoa', 'cat'],
    ['tang_mon', 'Tang Môn', 'moc', 'hung'],
    ['thieu_am', 'Thiếu Âm', 'thuy', 'cat'],
    ['quan_phu', 'Quan Phù', 'hoa', 'hung'],
    ['tu_phu', 'Tử Phù', 'kim', 'hung'],
    ['tue_pha', 'Tuế Phá', 'hoa', 'hung'],
    ['long_duc', 'Long Đức', 'thuy', 'cat'],
    ['bach_ho', 'Bạch Hổ', 'kim', 'hung'],
    ['phuc_duc', 'Phúc Đức', 'tho', 'cat'],
    ['dieu_khach', 'Điếu Khách', 'hoa', 'hung'],
    ['truc_phu', 'Trực Phù', 'kim', 'trung'],
  ];
  thaiTueRing.forEach(([id, name, el, nat], idx) => {
    addMinor(mod(yearCC.branch + idx, 12), id, name, 'thai_tue', el, nat);
  });
  addMinor(mod(yearCC.branch + 1, 12), 'thien_khong', 'Thiên Không', 'phu', 'hoa', 'hung');
  addMinor(mod(yearCC.branch + 9, 12), 'thien_duc', 'Thiên Đức', 'phu', 'hoa', 'cat');
  addMinor(mod(yearCC.branch + 5, 12), 'nguyet_duc', 'Nguyệt Đức', 'phu', 'hoa', 'cat');

  // 13. Các phụ tinh theo Can/Chi năm
  const daoHoa = getDaoHoaBranch(yearCC.branch);
  const thienMa = getThienMaBranch(yearCC.branch);
  const hoaCai = getHoaCaiBranch(yearCC.branch);
  const kiepSat = getKiepSatBranch(yearCC.branch);
  const phaToai = getPhaToaiBranch(yearCC.branch);
  const [coThan, quaTu] = getCoQuaBranches(yearCC.branch);
  const longTri = mod(4 + yearCC.branch, 12);
  const phuongCac = mod(10 - yearCC.branch, 12);
  const hongLoan = mod(3 - yearCC.branch, 12);
  const thienHi = mod(hongLoan + 6, 12);
  const thienKhoc = mod(6 - yearCC.branch, 12);
  const thienHu = mod(6 + yearCC.branch, 12);

  addMinor(daoHoa, 'dao_hoa', 'Đào Hoa', 'phu', 'moc', 'trung');
  addMinor(thienMa, 'thien_ma', 'Thiên Mã', 'phu', 'hoa', 'cat');
  addMinor(hoaCai, 'hoa_cai', 'Hoa Cái', 'phu', 'kim', 'cat');
  addMinor(kiepSat, 'kiep_sat', 'Kiếp Sát', 'phu', 'hoa', 'hung');
  addMinor(phaToai, 'pha_toai', 'Phá Toái', 'phu', 'hoa', 'hung');
  addMinor(coThan, 'co_than', 'Cô Thần', 'phu', 'tho', 'hung');
  addMinor(quaTu, 'qua_tu', 'Quả Tú', 'phu', 'tho', 'hung');
  addMinor(longTri, 'long_tri', 'Long Trì', 'phu', 'thuy', 'cat');
  addMinor(phuongCac, 'phuong_cac', 'Phượng Các', 'phu', 'tho', 'cat');
  addMinor(phuongCac, 'giai_than', 'Giải Thần', 'phu', 'moc', 'cat');
  addMinor(hongLoan, 'hong_loan', 'Hồng Loan', 'phu', 'thuy', 'cat');
  addMinor(thienHi, 'thien_hi', 'Thiên Hỉ', 'phu', 'thuy', 'cat');
  addMinor(thienKhoc, 'thien_khoc', 'Thiên Khốc', 'phu', 'thuy', 'hung');
  addMinor(thienHu, 'thien_hu', 'Thiên Hư', 'phu', 'thuy', 'hung');

  addMinor(THIEN_QUAN_BY_STEM[yearCC.stem], 'thien_quan', 'Thiên Quan', 'phu', 'hoa', 'cat');
  addMinor(THIEN_PHUC_BY_STEM[yearCC.stem], 'thien_phuc', 'Thiên Phúc', 'phu', 'tho', 'cat');
  addMinor(LUU_HA_BY_STEM[yearCC.stem], 'luu_ha', 'Lưu Hà', 'phu', 'thuy', 'hung');
  addMinor(THIEN_TRU_BY_STEM[yearCC.stem], 'thien_tru', 'Thiên Trù', 'phu', 'tho', 'cat');

  // 14. Phụ tinh theo Tháng, Ngày, Giờ & Mệnh/Thân
  const thienHinh = mod(9 + lm - 1, 12);
  const thienRieu = mod(1 + lm - 1, 12);
  const thienGiai = mod(8 + lm - 1, 12);
  const diaGiai = mod(7 + lm - 1, 12);
  addMinor(thienHinh, 'thien_hinh', 'Thiên Hình', 'phu', 'hoa', 'hung');
  addMinor(thienRieu, 'thien_rieu', 'Thiên Riêu', 'phu', 'thuy', 'hung');
  addMinor(thienRieu, 'thien_y', 'Thiên Y', 'phu', 'thuy', 'cat');
  addMinor(thienGiai, 'thien_giai', 'Thiên Giải', 'phu', 'hoa', 'cat');
  addMinor(diaGiai, 'dia_giai', 'Địa Giải', 'phu', 'tho', 'cat');

  const tamThai = mod(taPhu + ld - 1, 12);
  const batToa = mod(huuBat - (ld - 1), 12);
  const anQuang = mod(vanXuong + ld - 2, 12);
  const thienQuy = mod(vanKhuc - (ld - 2), 12);
  addMinor(tamThai, 'tam_thai', 'Tam Thai', 'phu', 'tho', 'cat');
  addMinor(batToa, 'bat_toa', 'Bát Tọa', 'phu', 'tho', 'cat');
  addMinor(anQuang, 'an_quang', 'Ân Quang', 'phu', 'moc', 'cat');
  addMinor(thienQuy, 'thien_quy', 'Thiên Quý', 'phu', 'tho', 'cat');

  const thaiPhu = mod(6 + input.hourBranch, 12);
  const phongCao = mod(2 + input.hourBranch, 12);
  addMinor(thaiPhu, 'thai_phu', 'Thai Phụ', 'phu', 'kim', 'cat');
  addMinor(phongCao, 'phong_cao', 'Phong Cáo', 'phu', 'tho', 'cat');

  const thienThuong = mod(menhPos + 5, 12); // Nô Bộc
  const thienSu = mod(menhPos + 7, 12);     // Tật Ách
  const thienTai = mod(menhPos + yearCC.branch, 12);
  const thienTho = mod(thanPos + yearCC.branch, 12);
  const dauQuan = mod(yearCC.branch - (lm - 1) + input.hourBranch, 12);
  addMinor(thienThuong, 'thien_thuong', 'Thiên Thương', 'phu', 'tho', 'hung');
  addMinor(thienSu, 'thien_su', 'Thiên Sứ', 'phu', 'thuy', 'hung');
  addMinor(thienTai, 'thien_tai', 'Thiên Tài', 'phu', 'tho', 'cat');
  addMinor(thienTho, 'thien_tho', 'Thiên Thọ', 'phu', 'tho', 'cat');
  addMinor(dauQuan, 'dau_quan', 'Đẩu Quân', 'phu', 'hoa', 'trung');
  addMinor(4, 'thien_la', 'Thiên La', 'phu', 'tho', 'hung');
  addMinor(10, 'dia_vong', 'Địa Võng', 'phu', 'tho', 'hung');

  // 15. Sao Lưu Niên theo năm xem hạn
  const viewYear = input.viewYear ?? new Date().getFullYear();
  const viewCC = getYearCanChi(viewYear);
  const lunarAge = Math.max(1, viewYear - ly + 1);
  const viewLocTon = LOC_TON_BY_STEM[viewCC.stem];
  const addTransit = (branch: number, id: string, name: string, element: ElementType, nature: StarNature) => {
    palacesByBranch[branch].transitStars.push({
      id,
      name,
      group: 'phu',
      element,
      nature,
      isTransit: true,
    });
  };
  addTransit(viewCC.branch, 'luu_thai_tue', 'L.Thái Tuế', 'hoa', 'trung');
  addTransit(mod(viewCC.branch + 2, 12), 'luu_tang_mon', 'L.Tang Môn', 'moc', 'hung');
  addTransit(mod(viewCC.branch + 8, 12), 'luu_bach_ho', 'L.Bạch Hổ', 'kim', 'hung');
  addTransit(mod(6 - viewCC.branch, 12), 'luu_thien_khoc', 'L.Khốc', 'thuy', 'hung');
  addTransit(mod(6 + viewCC.branch, 12), 'luu_thien_hu', 'L.Hư', 'thuy', 'hung');
  addTransit(viewLocTon, 'luu_loc_ton', 'L.Lộc Tồn', 'tho', 'cat');
  addTransit(mod(viewLocTon + 1, 12), 'luu_kinh_duong', 'L.Kình Dương', 'kim', 'hung');
  addTransit(mod(viewLocTon - 1, 12), 'luu_da_la', 'L.Đà La', 'kim', 'hung');
  addTransit(getThienMaBranch(viewCC.branch), 'luu_thien_ma', 'L.Thiên Mã', 'hoa', 'cat');

  const viewTuHoa = getTuHoaTable(options.tuHoaSchool)[viewCC.stem];
  const daiHanPalace = palacesByBranch.find((p) => lunarAge >= p.daiHanStart && lunarAge <= p.daiHanEnd) ?? null;
  const tieuHanBranchIndex =
    input.gender === 'nam'
      ? mod(tieuHanBase + lunarAge - 1, 12)
      : mod(tieuHanBase - (lunarAge - 1), 12);

  return {
    name: input.name?.trim() || 'Lá số cá nhân',
    gender: input.gender,
    inputSolar,
    effectiveSolar,
    inputLunar,
    effectiveLunar,
    hourBranch: input.hourBranch,
    hourLabel: HOUR_LABELS[input.hourBranch],
    options,
    yearStemIndex: yearCC.stem,
    yearBranchIndex: yearCC.branch,
    yearCanChi: `${THIEN_CAN[yearCC.stem]} ${DIA_CHI[yearCC.branch]}`,
    monthStemIndex: monthCC.stem,
    monthBranchIndex: monthCC.branch,
    monthCanChi: `${THIEN_CAN[monthCC.stem]} ${DIA_CHI[monthCC.branch]}`,
    dayStemIndex: dayCC.stem,
    dayBranchIndex: dayCC.branch,
    dayCanChi: `${THIEN_CAN[dayCC.stem]} ${DIA_CHI[dayCC.branch]}`,
    hourStemIndex: hourStem,
    hourCanChi: `${THIEN_CAN[hourStem]} ${DIA_CHI[input.hourBranch]}`,
    polarity,
    isThuan,
    amDuongLabel,
    napAm,
    cucValue: cuc.value,
    cucName: cuc.name,
    cucElement: cuc.element,
    menhCucRelation,
    amDuongLy: {
      isThuanLy,
      label: isThuanLy ? 'Âm Dương thuận lý' : 'Âm Dương nghịch lý',
    },
    menhBranchIndex: menhPos,
    thanBranchIndex: thanPos,
    thanPalaceName: palacesByBranch[thanPos].palaceName,
    menhChu: MENH_CHU_BY_BRANCH[menhPos],
    thanChu: THAN_CHU_BY_BRANCH[yearCC.branch],
    tuanBranches,
    trietBranches,
    palaces: palacesByBranch,
    transit: {
      viewYear,
      viewStemIndex: viewCC.stem,
      viewStemName: THIEN_CAN[viewCC.stem],
      viewBranchIndex: viewCC.branch,
      viewBranchName: DIA_CHI[viewCC.branch],
      lunarAge,
      daiHanBranchIndex: daiHanPalace ? daiHanPalace.branchIndex : null,
      daiHanPalaceName: daiHanPalace ? daiHanPalace.palaceName : null,
      tieuHanBranchIndex,
      tieuHanPalaceName: palacesByBranch[tieuHanBranchIndex].palaceName,
      luuThaiTueBranch: viewCC.branch,
      luuTuHoa: {
        loc: STAR_DISPLAY_NAMES[viewTuHoa.loc] || viewTuHoa.loc,
        quyen: STAR_DISPLAY_NAMES[viewTuHoa.quyen] || viewTuHoa.quyen,
        khoa: STAR_DISPLAY_NAMES[viewTuHoa.khoa] || viewTuHoa.khoa,
        ky: STAR_DISPLAY_NAMES[viewTuHoa.ky] || viewTuHoa.ky,
      },
    },
  };
}
