import { getLanPhuongBranches, getTamHopBranches, getXungChieuBranch } from './engine.ts';
import type { Brightness, ChartResult, Palace, PlacedStar } from './types.ts';

export type BatPhapGroup = 'thanh_pha' | 'cuu_khi';

export interface ThapDuTag {
  direction: 'ban_phuong' | 'xung_chieu' | 'tam_hop' | 'lan_phuong' | 'tong_hop';
  classicName: string;
  label: string;
  tone: 'cat' | 'hung';
}

export interface PalaceScore {
  branchIndex: number;
  palaceName: string;
  /** Điểm quy đổi 0..100 để hiển thị trực quan */
  normalized: number;
  tier: 'Rất sáng' | 'Khá thuận' | 'Cân bằng' | 'Cần lưu ý';
  /** Điểm Chủ (bản cung, hoặc mượn xung chiếu * 0.75 nếu VCD) */
  hostScore: number;
  /** Điểm Khách (tam hợp + xung chiếu) */
  guestScore: number;
  /** Điểm Lân phương (2 cung giáp) */
  neighborScore: number;
  /** Chi tiết Hư – Thực theo chính tinh */
  huThucLabel: string;
  /** Chi tiết Chủ – Khách */
  chuKhachLabel: string;
  /** Chi tiết Cường – Nhược */
  cuongNhuocLabel: string;
  borrowedFromBranch: number | null;
  borrowedFromPalaceName: string | null;
  thapDuTags: ThapDuTag[];
  /** Số cát tinh & sát tinh chính trong tam phương tứ chính */
  tuCatCount: number;
  tuSatCount: number;
}

export interface BatPhapResult {
  group: BatPhapGroup;
  code:
    | 'thanh_cach'
    | 'pha_cach'
    | 'thanh_pha_lan'
    | 'chua_thanh_cho_thoi'
    | 'cuu_cach'
    | 'khi_cach'
    | 'vua_cuu_vua_hao'
    | 'thu_tau_bao_khuyet';
  title: string;
  classicTerm: string;
  description: string;
  advice: string;
}

const MAJOR_BASE_WEIGHT: Record<string, number> = {
  tu_vi: 14,
  thien_phu: 13,
  thai_duong: 11,
  thai_am: 11,
  thien_tuong: 11,
  thien_luong: 10,
  vu_khuc: 10,
  thien_co: 10,
  thien_dong: 9,
  liem_trinh: 4,
  tham_lang: 4,
  cu_mon: 3,
  that_sat: -3,
  pha_quan: -4,
};

const BRIGHTNESS_CAT_FACTOR: Record<Brightness, number> = {
  M: 1.3,
  V: 1.15,
  D: 0.9,
  B: 0.55,
  H: 0.25,
};

const BRIGHTNESS_HUNG_FACTOR: Record<Brightness, number> = {
  M: 0.35, // Hư hung (giảm hung, thậm chí có thể chuyển thành lực bứt phá)
  V: 0.5,
  D: 0.7,
  B: 0.9,
  H: 1.25, // Thực hung
};

const MINOR_STAR_WEIGHT: Record<string, number> = {
  // Cát / Trợ tinh
  loc_ton: 8,
  ta_phu: 6,
  huu_bat: 6,
  van_xuong: 5,
  van_khuc: 5,
  thien_khoi: 6,
  thien_viet: 6,
  thien_ma: 4,
  hong_loan: 3,
  thien_hi: 2.5,
  dao_hoa: 1.5,
  long_tri: 2,
  phuong_cac: 2,
  giai_than: 2.5,
  tam_thai: 2,
  bat_toa: 2,
  an_quang: 2.5,
  thien_quy: 2.5,
  thai_phu: 2,
  phong_cao: 2,
  quoc_an: 2.5,
  thien_quan: 2,
  thien_phuc: 2.5,
  thien_duc: 2,
  nguyet_duc: 2,
  thien_giai: 2,
  dia_giai: 2,
  thanh_long: 2,
  bac_si: 1.5,
  tau_thu: 1.5,
  hi_than: 1.5,
  thien_y: 1.5,
  hoa_cai: 1,
  // Sát / Bại tinh
  kinh_duong: -6,
  da_la: -5.5,
  hoa_tinh: -5,
  linh_tinh: -5,
  dia_khong: -7,
  dia_kiep: -7,
  thien_hinh: -3.5,
  thien_rieu: -2.5,
  thien_khoc: -2,
  thien_hu: -2,
  co_than: -2,
  qua_tu: -2,
  tang_mon: -2.5,
  bach_ho: -2.5,
  dieu_khach: -1.5,
  quan_phu: -2,
  dai_hao: -3,
  tieu_hao: -2.5,
  thien_khong: -3.5,
  kiep_sat: -3,
  pha_toai: -1.5,
  phuc_binh: -2,
  benh_phu: -1.5,
  phi_liem: -1.5,
  luu_ha: -1.5,
  tu_phu: -1,
  tue_pha: -1.5,
};

const TU_HOA_WEIGHT: Record<'loc' | 'quyen' | 'khoa' | 'ky', number> = {
  loc: 8,
  quyen: 7,
  khoa: 7,
  ky: -7,
};

function isTuMo(branch: number): boolean {
  return branch === 1 || branch === 4 || branch === 7 || branch === 10;
}

function scoreSingleStar(star: PlacedStar, branch: number): number {
  let score = 0;
  if (star.group === 'chinh') {
    const base = MAJOR_BASE_WEIGHT[star.id] ?? 0;
    const br = star.brightness ?? 'B';
    if (base >= 0) {
      score = base * BRIGHTNESS_CAT_FACTOR[br];
    } else {
      // Sát/Phá nhập miếu giảm hung tính mạnh và tạo lực hành động
      score = br === 'M' || br === 'V' ? Math.abs(base) * 0.9 : base * BRIGHTNESS_HUNG_FACTOR[br];
    }
  } else {
    let w = MINOR_STAR_WEIGHT[star.id] ?? 0;
    // Kình/Đà/Hỏa/Linh ở Tứ mộ hoặc Hỏa/Linh đắc địa nhẹ bớt tính phá
    if ((star.id === 'kinh_duong' || star.id === 'da_la') && isTuMo(branch)) {
      w *= 0.35;
    }
    if ((star.id === 'hoa_tinh' || star.id === 'linh_tinh') && [2, 6, 10, 4, 1, 7].includes(branch)) {
      w *= 0.55;
    }
    // Thiên Hình đắc địa Dần/Thân/Mão/Dậu
    if (star.id === 'thien_hinh' && [2, 8, 3, 9].includes(branch)) {
      w *= 0.3;
    }
    score = w;
  }
  if (star.tuHoa) {
    score += TU_HOA_WEIGHT[star.tuHoa];
  }
  return score;
}

function scorePalaceOwnMinor(p: Palace): number {
  return p.minorStars.reduce((sum, s) => sum + scoreSingleStar(s, p.branchIndex), 0);
}

function scorePalaceOwnMajor(p: Palace): number {
  return p.majorStars.reduce((sum, s) => sum + scoreSingleStar(s, p.branchIndex), 0);
}

function countTuCatAndTuSat(palaces: Palace[]): { tuCat: number; tuSat: number } {
  const tuSatIds = new Set(['hoa_tinh', 'linh_tinh', 'kinh_duong', 'da_la']);
  let tuCat = 0;
  let tuSat = 0;
  for (const p of palaces) {
    for (const s of [...p.majorStars, ...p.minorStars]) {
      if (s.tuHoa === 'loc' || s.tuHoa === 'quyen' || s.tuHoa === 'khoa') tuCat += 1;
      if (s.id === 'loc_ton' || s.id === 'thien_khoi' || s.id === 'thien_viet') tuCat += 1;
      if (tuSatIds.has(s.id)) tuSat += 1;
    }
  }
  return { tuCat, tuSat };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

function describeHuThuc(p: Palace, effectiveMajors: PlacedStar[]): string {
  if (effectiveMajors.length === 0) return 'Không có chính tinh tọa thủ hoặc xung chiếu.';
  const parts = effectiveMajors.map((s) => {
    const br = s.brightness ?? 'B';
    if (s.nature === 'cat') {
      if (br === 'M' || br === 'V') return `${s.name} thực cát (${br})`;
      if (br === 'H') return `${s.name} hư cát (${br} – cần thêm trợ lực)`;
      return `${s.name} trung hòa (${br})`;
    }
    if (br === 'M' || br === 'V') return `${s.name} hư hung (${br} – biết tiết chế sẽ mạnh)`;
    if (br === 'H') return `${s.name} thực hung (${br} – cần quản trị rủi ro)`;
    return `${s.name} cần cân bằng (${br})`;
  });
  const suffix = p.hasTuan || p.hasTriet ? ' · Có Tuần/Triệt điều tiết xung lực.' : '';
  return parts.join(' · ') + suffix;
}

function getTier(score: number): PalaceScore['tier'] {
  if (score >= 75) return 'Rất sáng';
  if (score >= 58) return 'Khá thuận';
  if (score >= 42) return 'Cân bằng';
  return 'Cần lưu ý';
}

/** Chấm điểm Tứ Yếu – Thập Dụ cho một cung */
export function scorePalace(chart: ChartResult, branch: number): PalaceScore {
  const p = chart.palaces[branch];
  const xungBranch = getXungChieuBranch(branch);
  const [th1, th2] = getTamHopBranches(branch);
  const [l1, l2] = getLanPhuongBranches(branch);

  const pXung = chart.palaces[xungBranch];
  const pTH1 = chart.palaces[th1];
  const pTH2 = chart.palaces[th2];
  const pL1 = chart.palaces[l1];
  const pL2 = chart.palaces[l2];

  // Chủ – Khách (nếu VCD thì mượn chính tinh cung xung chiếu với hệ số 0.75)
  let borrowedFromBranch: number | null = null;
  let borrowedFromPalaceName: string | null = null;
  let effectiveMajors = p.majorStars;
  let ownMajorScore = scorePalaceOwnMajor(p);

  if (p.isVoChinhDieu && pXung.majorStars.length > 0) {
    borrowedFromBranch = xungBranch;
    borrowedFromPalaceName = pXung.palaceName;
    effectiveMajors = pXung.majorStars;
    ownMajorScore = scorePalaceOwnMajor(pXung) * 0.75;
  }

  let hostRaw = ownMajorScore + scorePalaceOwnMinor(p);
  // Tuần/Triệt làm dịu biên độ cả tích cực lẫn tiêu cực tại bản cung
  if (p.hasTuan || p.hasTriet) {
    hostRaw *= p.hasTuan && p.hasTriet ? 0.55 : 0.72;
  }

  const xungScore = (scorePalaceOwnMajor(pXung) * 0.45) + (scorePalaceOwnMinor(pXung) * 0.65);
  const tamHopScore =
    ((scorePalaceOwnMajor(pTH1) + scorePalaceOwnMajor(pTH2)) * 0.35) +
    ((scorePalaceOwnMinor(pTH1) + scorePalaceOwnMinor(pTH2)) * 0.5);
  const guestRaw = xungScore + tamHopScore;
  const neighborRaw = (scorePalaceOwnMinor(pL1) + scorePalaceOwnMinor(pL2)) * 0.4;

  const totalRaw = hostRaw * 0.55 + guestRaw * 0.35 + neighborRaw * 0.1;
  // Quy đổi về thang 0..100 (trung tâm ~52)
  const normalized = Math.round(clamp(52 + totalRaw * 1.45, 10, 98));

  // Thập Dụ (PDF tr. 18)
  const thapDuTags: ThapDuTag[] = [];
  if (hostRaw >= 2) {
    thapDuTags.push({ direction: 'ban_phuong', classicName: 'Do nội tự cường', label: 'Nội lực bản cung vững', tone: 'cat' });
  } else if (hostRaw <= -3) {
    thapDuTags.push({ direction: 'ban_phuong', classicName: 'Tòng căn tự phạt', label: 'Cần củng cố gốc rễ bản cung', tone: 'hung' });
  }

  if (xungScore >= 2) {
    thapDuTags.push({ direction: 'xung_chieu', classicName: 'Nghênh xuân tiếp phúc', label: 'Cung xung chiếu thuận lợi', tone: 'cat' });
  } else if (xungScore <= -3) {
    thapDuTags.push({ direction: 'xung_chieu', classicName: 'Đương đầu ác bổng', label: 'Chịu áp lực từ đối cung', tone: 'hung' });
  }

  if (tamHopScore >= 3) {
    thapDuTags.push({ direction: 'tam_hop', classicName: 'Tả hữu phùng nguyên', label: 'Tam hợp có nguồn lực trợ giúp', tone: 'cat' });
  } else if (tamHopScore <= -4) {
    thapDuTags.push({ direction: 'tam_hop', classicName: 'Tả hữu thụ địch', label: 'Tam hợp nhiều cạnh tranh/cản trở', tone: 'hung' });
  }

  if (neighborRaw >= 2.5) {
    thapDuTags.push({ direction: 'lan_phuong', classicName: 'Lưỡng lân tương phù', label: 'Hai cung giáp nâng đỡ', tone: 'cat' });
  } else if (neighborRaw <= -2.5) {
    thapDuTags.push({ direction: 'lan_phuong', classicName: 'Lưỡng nan tương vũ', label: 'Hai cung giáp tạo áp lực', tone: 'hung' });
  }

  const catDirs = thapDuTags.filter((t) => t.tone === 'cat').length;
  const hungDirs = thapDuTags.filter((t) => t.tone === 'hung').length;
  if (catDirs >= 3 && hungDirs === 0) {
    thapDuTags.push({ direction: 'tong_hop', classicName: 'Thiên tường vân tập', label: 'Bốn phương hội tụ điều tốt', tone: 'cat' });
  } else if (hungDirs >= 3 && catDirs === 0) {
    thapDuTags.push({ direction: 'tong_hop', classicName: 'Tứ diện sở ca', label: 'Nhiều hướng tạo thử thách — cần giữ sức', tone: 'hung' });
  }

  const chuKhachLabel = p.isVoChinhDieu
    ? `Bản cung Vô Chính Diệu${borrowedFromPalaceName ? `, mượn chính tinh từ ${borrowedFromPalaceName} (đối cung) làm Chủ tạm` : ''}.`
    : 'Chính tinh bản cung làm Chủ, Tam hợp và Xung chiếu làm Khách.';

  const diff = Math.abs(hostRaw) - Math.abs(guestRaw * 0.7);
  const cuongNhuocLabel =
    diff > 4
      ? 'Chủ mạnh hơn Khách — tự chủ và định hướng được hoàn cảnh.'
      : diff < -4
        ? 'Khách mạnh hơn Chủ — chịu ảnh hưởng rõ từ môi trường/đối tác.'
        : 'Chủ – Khách tương đối cân bằng — linh hoạt tùy từng giai đoạn.';

  const { tuCat, tuSat } = countTuCatAndTuSat([p, pXung, pTH1, pTH2]);

  return {
    branchIndex: branch,
    palaceName: p.palaceName,
    normalized,
    tier: getTier(normalized),
    hostScore: round1(hostRaw),
    guestScore: round1(guestRaw),
    neighborScore: round1(neighborRaw),
    huThucLabel: describeHuThuc(p, effectiveMajors),
    chuKhachLabel,
    cuongNhuocLabel,
    borrowedFromBranch,
    borrowedFromPalaceName,
    thapDuTags,
    tuCatCount: tuCat,
    tuSatCount: tuSat,
  };
}

/** Xếp loại Bát Pháp (PDF tr. 18–19) cho khung Mệnh – Thân */
export function evaluateBatPhap(chart: ChartResult, menhScore: PalaceScore): BatPhapResult {
  const hasGoodCat = menhScore.tuCatCount >= 2;
  const hasHeavySat = menhScore.tuSatCount >= 2;
  // Theo Toàn Thư (tr. 18–19): Thành–Phá khi Chủ (Bản phương) thuận; Cứu–Khí khi Chủ chịu áp lực.
  const isStrongHost = menhScore.hostScore >= 0;

  if (isStrongHost) {
    if (hasGoodCat && !hasHeavySat) {
      return {
        group: 'thanh_pha',
        code: 'thanh_cach',
        title: 'Thành cách (nền vững, trợ lực tốt)',
        classicTerm: 'Giao long đắc vân vũ',
        description: 'Nội lực Mệnh tốt lại gặp Tứ Cát/Tam Hóa nâng đỡ — dễ phát huy đúng năng lực và gặp thời thuận.',
        advice: 'Đặt mục tiêu dài hạn rõ ràng và duy trì kỷ luật phát triển đều.',
      };
    }
    if (!hasGoodCat && hasHeavySat) {
      return {
        group: 'thanh_pha',
        code: 'pha_cach',
        title: 'Nền tốt nhưng có phá tinh',
        classicTerm: 'Miêu nhi bất tú',
        description: 'Có tố chất tốt nhưng bị sát tinh tạo cản trở, dễ tốn nhiều công sức hơn mới ra thành quả.',
        advice: 'Giảm ôm đồm, ưu tiên hoàn thành dứt điểm từng mục tiêu chắc chắn.',
      };
    }
    if (hasGoodCat && hasHeavySat) {
      return {
        group: 'thanh_pha',
        code: 'thanh_pha_lan',
        title: 'Thành pha phá (có cả cơ hội lẫn thử thách)',
        classicTerm: 'Bạch khuê hữu điềm',
        description: 'Ví như viên ngọc có tì nhỏ — vừa có tài năng/quý nhân, vừa có cạnh tranh và áp lực đi kèm.',
        advice: 'Chấp nhận va chạm như phần tất yếu để mài giũa; quản trị rủi ro thật chặt.',
      };
    }
    return {
      group: 'thanh_pha',
      code: 'chua_thanh_cho_thoi',
      title: 'Cách tiềm ẩn, chờ vận kích hoạt',
      classicTerm: 'Hỗn kim phác ngọc',
      description: 'Nền tảng sạch, ít bị phá nhưng cũng chưa có đòn bẩy mạnh — thường tỏa sáng khi vào Đại hạn tốt.',
      advice: 'Tích lũy kỹ năng sâu và quan hệ chất lượng để sẵn sàng chớp thời cơ.',
    };
  }

  // Nhóm Cứu – Khí tứ pháp
  if (hasGoodCat && !hasHeavySat) {
    return {
      group: 'cuu_khi',
      code: 'cuu_cach',
      title: 'Cứu cách (có sao giải nguy nâng đỡ)',
      classicTerm: 'Cửu hạn phùng cam vũ',
      description: 'Gặp nhiều bài toán khó nhưng có cát tinh/Tam Hóa/Tuần Triệt cứu giải đúng lúc.',
      advice: 'Tận dụng mạng lưới hỗ trợ và chọn môi trường ổn định để phát triển.',
    };
  }
  if (!hasGoodCat && hasHeavySat) {
    return {
      group: 'cuu_khi',
      code: 'khi_cach',
      title: 'Nhiều thử thách lớn cần bền bỉ',
      classicTerm: 'Cần rèn nền móng vững',
      description: 'Áp lực và biến động nhiều hơn mặt bằng chung — đi đường an toàn và thực tế sẽ hiệu quả hơn phiêu lưu.',
      advice: 'Xây quỹ dự phòng, tránh vay mượn mạo hiểm và đặt sức khỏe lên hàng đầu.',
    };
  }
  if (hasGoodCat && hasHeavySat) {
    return {
      group: 'cuu_khi',
      code: 'vua_cuu_vua_hao',
      title: 'Vừa có cứu giải vừa có hao lực',
      classicTerm: 'Thực kê lặc',
      description: 'Cơ hội và áp lực đan xen ngang nhau — nỗ lực nhiều nhưng cũng luôn có lối thoát.',
      advice: 'Làm chậm mà chắc, lọc bỏ những cam kết gây tốn sức nhưng ít giá trị.',
    };
  }
  return {
    group: 'cuu_khi',
    code: 'thu_tau_bao_khuyet',
    title: 'An tĩnh đợi thời',
    classicTerm: 'Thủ tẩu bảo khuyết',
    description: 'Nên giữ nhịp vừa phải, tập trung bồi đắp năng lực lõi thay vì chạy đua ngắn hạn.',
    advice: 'Chờ đúng Đại/Tiểu hạn sáng để đẩy mạnh các bước tiến lớn.',
  };
}

/** Chấm điểm toàn bộ 12 cung */
export function scoreAllPalaces(chart: ChartResult): PalaceScore[] {
  return Array.from({ length: 12 }, (_, branch) => scorePalace(chart, branch));
}

export function getOverallScore(palaceScores: PalaceScore[]): number {
  // Trọng số mạnh hơn cho Mệnh, Quan Lộc, Tài Bạch, Phúc Đức, Thiên Di
  const weights: Record<string, number> = {
    'Mệnh': 3,
    'Phúc Đức': 1.5,
    'Quan Lộc': 2,
    'Tài Bạch': 2,
    'Thiên Di': 1.2,
    'Phu Thê': 1.2,
  };
  let sum = 0;
  let totalW = 0;
  for (const ps of palaceScores) {
    const w = weights[ps.palaceName] ?? 0.6;
    sum += ps.normalized * w;
    totalW += w;
  }
  return Math.round(sum / totalW);
}
