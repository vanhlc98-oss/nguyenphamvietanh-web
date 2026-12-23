import { getLanPhuongBranches, getTamHopBranches, getXungChieuBranch } from '../engine.ts';
import type { ChartResult, Palace, PlacedStar } from '../types.ts';

export type FormationCategory = 'phu' | 'qui' | 'tai_nang' | 'luu_y';
export type FormationGrade = 'dac' | 'ban' | 'luu_y';

export interface FormationMatch {
  matched: boolean;
  grade: FormationGrade;
  evidence: string;
}

export interface FormationRule {
  id: string;
  name: string;
  category: FormationCategory;
  source: 'toan_thu' | 'phu_nom' | 'both';
  originalVerse?: string;
  check: (chart: ChartResult) => FormationMatch;
  interpretation: string;
  advice: string;
}

function starsInPalace(p: Palace): PlacedStar[] {
  return [...p.majorStars, ...p.minorStars];
}

function hasStar(p: Palace, id: string): boolean {
  return starsInPalace(p).some((s) => s.id === id);
}

function getStar(p: Palace, id: string): PlacedStar | undefined {
  return starsInPalace(p).find((s) => s.id === id);
}

function getTamPhuongTuChinh(chart: ChartResult, branch: number): Palace[] {
  const [t1, t2] = getTamHopBranches(branch);
  const x = getXungChieuBranch(branch);
  return [chart.palaces[branch], chart.palaces[t1], chart.palaces[t2], chart.palaces[x]];
}

function hasInTPTC(chart: ChartResult, branch: number, starId: string): boolean {
  return getTamPhuongTuChinh(chart, branch).some((p) => hasStar(p, starId));
}

function countSatInTPTC(chart: ChartResult, branch: number): number {
  const satIds = ['kinh_duong', 'da_la', 'hoa_tinh', 'linh_tinh', 'dia_khong', 'dia_kiep'];
  return getTamPhuongTuChinh(chart, branch).reduce(
    (sum, p) => sum + satIds.filter((id) => hasStar(p, id)).length,
    0
  );
}

function hasTuHoaInTPTC(chart: ChartResult, branch: number, type: 'loc' | 'quyen' | 'khoa' | 'ky'): boolean {
  return getTamPhuongTuChinh(chart, branch).some((p) => starsInPalace(p).some((s) => s.tuHoa === type));
}

function hasGiap(chart: ChartResult, branch: number, idA: string, idB: string): boolean {
  const [left, right] = getLanPhuongBranches(branch);
  const pL = chart.palaces[left];
  const pR = chart.palaces[right];
  return (hasStar(pL, idA) && hasStar(pR, idB)) || (hasStar(pL, idB) && hasStar(pR, idA));
}

function noMatch(): FormationMatch {
  return { matched: false, grade: 'dac', evidence: '' };
}

function byOrder(chart: ChartResult, order: number): Palace {
  return chart.palaces.find((p) => p.palaceOrder === order)!;
}

export const FORMATION_RULES: readonly FormationRule[] = [
  // === QUÝ CÁCH ===
  {
    id: 'tu_phu_trieu_vien',
    name: 'Tử Phủ Triều Viên / Đồng Cung',
    category: 'qui',
    source: 'both',
    originalVerse: 'Tử Phủ triều viên, thực lộc vạn chung.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const pM = chart.palaces[m];
      const bothDong = hasStar(pM, 'tu_vi') && hasStar(pM, 'thien_phu');
      const trieu = hasInTPTC(chart, m, 'tu_vi') && hasInTPTC(chart, m, 'thien_phu');
      if (!bothDong && !trieu) return noMatch();
      const sat = countSatInTPTC(chart, m);
      return {
        matched: true,
        grade: sat >= 3 || pM.hasTuan || pM.hasTriet ? 'ban' : 'dac',
        evidence: bothDong
          ? `Tử Vi và Thiên Phủ đồng cung tại Mệnh (${pM.branchName}).`
          : `Mệnh (${pM.branchName}) hội đủ Tử Vi và Thiên Phủ trong tam phương tứ chính.`,
      };
    },
    interpretation: 'Cục diện vững vàng kết hợp năng lực điều phối và quản lý nguồn lực. Thường tạo dựng được uy tín và vị thế bền lâu.',
    advice: 'Chú trọng chọn đội ngũ đáng tin cậy và giữ nguyên tắc quản trị rõ ràng để phát huy tối đa thế mạnh.',
  },
  {
    id: 'quan_than_khanh_hoi',
    name: 'Quân Thần Khánh Hội',
    category: 'qui',
    source: 'toan_thu',
    originalVerse: 'Quân thần khánh hội, tài thiện kinh bang.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const pM = chart.palaces[m];
      if (!hasStar(pM, 'tu_vi')) return noMatch();
      const taHuu = hasInTPTC(chart, m, 'ta_phu') && hasInTPTC(chart, m, 'huu_bat');
      const xuongKhuc = hasInTPTC(chart, m, 'van_xuong') && hasInTPTC(chart, m, 'van_khuc');
      const phuTuong = hasInTPTC(chart, m, 'thien_phu') && hasInTPTC(chart, m, 'thien_tuong');
      if (!taHuu || (!xuongKhuc && !phuTuong)) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, m) >= 3 ? 'ban' : 'dac',
        evidence: `Tử Vi tọa Mệnh (${pM.branchName}) hội đủ Tả–Hữu cùng ${xuongKhuc ? 'Xương–Khúc' : 'Phủ–Tướng'}.`,
      };
    },
    interpretation: 'Ví như lãnh đạo có đủ cộng sự tài năng bên cạnh. Có tố chất tổ chức, điều hành đội ngũ lớn và kết nối nhiều phía.',
    advice: 'Tập trung ủy quyền đúng người thay vì làm mọi thứ một mình.',
  },
  {
    id: 'phu_tuong_trieu_vien',
    name: 'Phủ Tướng Triều Viên',
    category: 'qui',
    source: 'both',
    originalVerse: 'Phủ Tướng triều viên, thiên chung thực lộc.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const pM = chart.palaces[m];
      if (hasStar(pM, 'tu_vi') && hasStar(pM, 'thien_phu')) return noMatch();
      const ok = hasInTPTC(chart, m, 'thien_phu') && hasInTPTC(chart, m, 'thien_tuong');
      if (!ok) return noMatch();
      const sat = countSatInTPTC(chart, m);
      return {
        matched: true,
        grade: sat >= 3 ? 'ban' : 'dac',
        evidence: `Tam phương tứ chính của Mệnh (${pM.branchName}) hội đủ Thiên Phủ và Thiên Tướng.`,
      };
    },
    interpretation: 'Cục diện thiên về ổn định, uy tín, giữ gìn nguồn lực và quản trị hành chính/tài chính bài bản.',
    advice: 'Hợp lộ trình tích lũy bền vững, phát huy mạnh nhất trong tổ chức có hệ thống rõ ràng.',
  },
  {
    id: 'tam_hoa_lien_chau',
    name: 'Khoa Quyền Lộc Củng (Tam Kỳ Gia Hội)',
    category: 'qui',
    source: 'both',
    originalVerse: 'Khoa Quyền Lộc hợp, phú quí song toàn.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const hasL = hasTuHoaInTPTC(chart, m, 'loc');
      const hasQ = hasTuHoaInTPTC(chart, m, 'quyen');
      const hasK = hasTuHoaInTPTC(chart, m, 'khoa');
      if (!hasL || !hasQ || !hasK) return noMatch();
      return {
        matched: true,
        grade: hasTuHoaInTPTC(chart, m, 'ky') || countSatInTPTC(chart, m) >= 3 ? 'ban' : 'dac',
        evidence: `Tam phương tứ chính Mệnh (${chart.palaces[m].branchName}) hội đủ Hóa Lộc, Hóa Quyền và Hóa Khoa.`,
      };
    },
    interpretation: 'Hội đủ ba trụ cột: cơ hội/dòng tiền (Lộc), năng lực thực thi (Quyền) và tri thức/uy tín (Khoa). Rất thuận lợi cho phát triển đường dài.',
    advice: 'Giữ sự cân bằng giữa tham vọng, uy tín chuyên môn và quản trị rủi ro.',
  },
  {
    id: 'nhat_xuat_phu_tang',
    name: 'Nhật Xuất Phù Tang',
    category: 'qui',
    source: 'toan_thu',
    originalVerse: 'Nhật xuất phù tang, chiếu lâm lôi môn.',
    check: (chart) => {
      const menh = chart.palaces[chart.menhBranchIndex];
      const quan = byOrder(chart, 4);
      const hitMenh = menh.branchIndex === 3 && hasStar(menh, 'thai_duong');
      const hitQuan = quan.branchIndex === 3 && hasStar(quan, 'thai_duong');
      if (!hitMenh && !hitQuan) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, hitMenh ? menh.branchIndex : quan.branchIndex) >= 2 ? 'ban' : 'dac',
        evidence: `Thái Dương tọa cung Mão tại ${hitMenh ? 'Mệnh' : 'Quan Lộc'}.`,
      };
    },
    interpretation: 'Ví như mặt trời buổi sớm vừa lên ở phương Đông — năng lượng sáng rõ, tinh thần cầu tiến mạnh và dễ tạo dựng danh tiếng.',
    advice: 'Nên theo đuổi môi trường minh bạch, ưu tiên vai trò truyền thông, giáo dục hoặc quản lý.',
  },
  {
    id: 'kim_xan_quang_huy',
    name: 'Nhật Lệ Trung Thiên (Kim Xán Quang Huy)',
    category: 'phu',
    source: 'both',
    originalVerse: 'Thái Dương cư Ngọ, vị chí Nhật lệ trung thiên.',
    check: (chart) => {
      const menh = chart.palaces[chart.menhBranchIndex];
      if (menh.branchIndex !== 6 || !hasStar(menh, 'thai_duong')) return noMatch();
      return {
        matched: true,
        grade: starsInPalace(menh).some((s) => s.tuHoa === 'ky') || countSatInTPTC(chart, 6) >= 3 ? 'ban' : 'dac',
        evidence: 'Thái Dương đơn thủ tọa Mệnh tại cung Ngọ.',
      };
    },
    interpretation: 'Hình tượng mặt trời giữa trưa rực rỡ — nhiệt huyết cao, minh bạch, dễ đảm nhận vị trí có tầm ảnh hưởng lớn.',
    advice: 'Lưu ý điều phối năng lượng để tránh quá tải; biết nghỉ ngơi và chia sẻ ánh sáng với đồng đội.',
  },
  {
    id: 'nguyet_lang_thien_mon',
    name: 'Nguyệt Lãng Thiên Môn',
    category: 'qui',
    source: 'both',
    originalVerse: 'Nguyệt lãng thiên môn tại Hợi địa.',
    check: (chart) => {
      const menh = chart.palaces[chart.menhBranchIndex];
      if (menh.branchIndex !== 11 || !hasStar(menh, 'thai_am')) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, 11) >= 2 ? 'ban' : 'dac',
        evidence: 'Thái Âm tọa Mệnh tại cung Hợi.',
      };
    },
    interpretation: 'Hình ảnh trăng sáng giữa trời đêm — tinh tế, sâu sắc, thẩm mỹ và khả năng tích lũy bền bỉ rất tốt.',
    advice: 'Phát huy mạnh trong tài chính cá nhân, bất động sản, thiết kế, nghiên cứu hoặc giáo dục.',
  },
  {
    id: 'thuy_trung_que_ngac',
    name: 'Thủy Trừng Quế Ngạc',
    category: 'qui',
    source: 'toan_thu',
    originalVerse: 'Thái Âm cư Tí hiệu vi thủy trừng quế ngạc.',
    check: (chart) => {
      const menh = chart.palaces[chart.menhBranchIndex];
      if (menh.branchIndex !== 0 || !hasStar(menh, 'thai_am')) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, 0) >= 2 ? 'ban' : 'dac',
        evidence: 'Thái Âm tọa Mệnh tại cung Tý.',
      };
    },
    interpretation: 'Ánh trăng soi mặt nước trong — nội tâm thanh nhã, tư duy sâu, dễ tạo thiện cảm nhờ sự chừng mực và tinh tế.',
    advice: 'Rất hợp các công việc cần sự cẩn trọng, phân tích sâu, thẩm định chất lượng hoặc cố vấn.',
  },
  {
    id: 'nhat_nguyet_tinh_minh',
    name: 'Nhật Nguyệt Tịnh Minh',
    category: 'qui',
    source: 'both',
    originalVerse: 'Nhật Nguyệt tịnh minh, chiếu sáng bản mệnh.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const duong = chart.palaces.find((p) => hasStar(p, 'thai_duong'));
      const am = chart.palaces.find((p) => hasStar(p, 'thai_am'));
      if (!duong || !am) return noMatch();
      const dBright = ['M', 'V', 'D'].includes(getStar(duong, 'thai_duong')?.brightness ?? '');
      const aBright = ['M', 'V', 'D'].includes(getStar(am, 'thai_am')?.brightness ?? '');
      if (!dBright || !aBright) return noMatch();
      if (!hasInTPTC(chart, m, 'thai_duong') || !hasInTPTC(chart, m, 'thai_am')) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, m) >= 3 ? 'ban' : 'dac',
        evidence: `Thái Dương (${duong.branchName}) và Thái Âm (${am.branchName}) đều sáng, cùng hội chiếu Mệnh.`,
      };
    },
    interpretation: 'Hai nguồn năng lượng sáng rõ (hướng ngoại & chiều sâu) cùng nâng đỡ. Tầm nhìn rộng, cân bằng tốt giữa lý trí và cảm xúc.',
    advice: 'Tận dụng sự hài hòa này cho các vai trò kết nối chiến lược, truyền thông hoặc quản trị.',
  },
  {
    id: 'nhat_nguyet_chieu_bich',
    name: 'Nhật Nguyệt Chiếu Bích',
    category: 'phu',
    source: 'toan_thu',
    originalVerse: 'Nhật Nguyệt chiếu bích tại Điền Trạch.',
    check: (chart) => {
      const dien = byOrder(chart, 3);
      if (![1, 4, 7, 10].includes(dien.branchIndex)) return noMatch();
      if (!hasInTPTC(chart, dien.branchIndex, 'thai_duong') || !hasInTPTC(chart, dien.branchIndex, 'thai_am')) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, dien.branchIndex) >= 3 ? 'ban' : 'dac',
        evidence: `Cung Điền Trạch tại ${dien.branchName} được Nhật–Nguyệt chiếu hoặc đồng tọa.`,
      };
    },
    interpretation: 'Cục diện đẹp về nơi ở và tài sản tích lũy dài hạn, thường có duyên với không gian sống sáng sủa, ổn định.',
    advice: 'Xây dựng kế hoạch tích sản/bất động sản theo từng chặng an toàn.',
  },
  {
    id: 'nhat_nguyet_hiep_menh',
    name: 'Nhật Nguyệt Giáp Mệnh',
    category: 'qui',
    source: 'both',
    originalVerse: 'Nhật Nguyệt giáp mệnh, phi phú tắc quý.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      if (!hasGiap(chart, m, 'thai_duong', 'thai_am')) return noMatch();
      return {
        matched: true,
        grade: chart.palaces[m].hasTuan || chart.palaces[m].hasTriet ? 'ban' : 'dac',
        evidence: `Cung Mệnh (${chart.palaces[m].branchName}) nằm giữa Thái Dương và Thái Âm ở hai cung kề bên.`,
      };
    },
    interpretation: 'Hai bên cung Mệnh có ánh sáng Nhật–Nguyệt nâng đỡ, giúp dễ gặp môi trường thuận lợi và người hỗ trợ.',
    advice: 'Biết tận dụng sự hậu thuẫn của gia đình/tổ chức để xây năng lực tự chủ vững vàng.',
  },
  {
    id: 'nhat_nguyet_hiep_tai',
    name: 'Nhật Nguyệt Hiệp Tài',
    category: 'phu',
    source: 'toan_thu',
    originalVerse: 'Nhật Nguyệt hiệp tài, Vũ Khúc thủ mệnh.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      if (!hasStar(chart.palaces[m], 'vu_khuc') || !hasGiap(chart, m, 'thai_duong', 'thai_am')) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Vũ Khúc tọa Mệnh (${chart.palaces[m].branchName}) được Nhật–Nguyệt giáp hai bên.`,
      };
    },
    interpretation: 'Tài tinh vững vàng lại được hai nguồn sáng nâng đỡ — nhạy với cơ hội tài chính và dễ xây dựng uy tín thương mại.',
    advice: 'Quản trị dòng tiền minh bạch sẽ giúp tài sản tăng đều và bền.',
  },
  {
    id: 'thach_trung_an_ngoc',
    name: 'Thạch Trung Ẩn Ngọc',
    category: 'qui',
    source: 'both',
    originalVerse: 'Cự Môn Tý Ngọ, khoa quyền lộc thạch trung ẩn ngọc.',
    check: (chart) => {
      const menh = chart.palaces[chart.menhBranchIndex];
      if (![0, 6].includes(menh.branchIndex) || !hasStar(menh, 'cu_mon')) return noMatch();
      const hasCat = hasTuHoaInTPTC(chart, menh.branchIndex, 'khoa')
        || hasTuHoaInTPTC(chart, menh.branchIndex, 'quyen')
        || hasTuHoaInTPTC(chart, menh.branchIndex, 'loc');
      return {
        matched: true,
        grade: hasCat ? 'dac' : 'ban',
        evidence: `Cự Môn tọa Mệnh tại ${menh.branchName}${hasCat ? ' hội Tam Hóa' : ' (chưa đủ Tam Hóa kích sáng)'}.`,
      };
    },
    interpretation: 'Ví như ngọc quý ẩn trong đá — năng lực chiều sâu thường bộc lộ rõ qua thời gian, rèn luyện và va chạm thực tế.',
    advice: 'Kiên nhẫn trau dồi chuyên môn cốt lõi và giữ sự mềm mỏng trong lời nói.',
  },
  {
    id: 'minh_chau_xuat_hai',
    name: 'Minh Châu Xuất Hải',
    category: 'qui',
    source: 'toan_thu',
    originalVerse: 'Tam hợp minh châu sinh vượng địa.',
    check: (chart) => {
      const menh = chart.palaces[chart.menhBranchIndex];
      if (menh.branchIndex !== 7 || !menh.isVoChinhDieu) return noMatch();
      const duongMao = hasStar(chart.palaces[3], 'thai_duong');
      const amHoi = hasStar(chart.palaces[11], 'thai_am');
      if (!duongMao || !amHoi) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, 7) >= 3 ? 'ban' : 'dac',
        evidence: 'Mệnh Vô Chính Diệu tại Mùi đón Thái Dương (Mão) và Thái Âm (Hợi) tam hợp chiếu.',
      };
    },
    interpretation: 'Hình tượng viên ngọc sáng trồi lên khỏi mặt biển — cực kỳ linh hoạt, sáng suốt và nhạy với cơ hội xã hội.',
    advice: 'Phát huy khả năng học nhanh và chọn môi trường sáng để tỏa sáng mạnh hơn.',
  },
  {
    id: 'co_nguyet_dong_luong',
    name: 'Cơ Nguyệt Đồng Lương',
    category: 'tai_nang',
    source: 'both',
    originalVerse: 'Cơ Nguyệt Đồng Lương, định tác lại nhân.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const ok = hasInTPTC(chart, m, 'thien_co')
        && hasInTPTC(chart, m, 'thai_am')
        && hasInTPTC(chart, m, 'thien_dong')
        && hasInTPTC(chart, m, 'thien_luong');
      if (!ok) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, m) >= 3 ? 'ban' : 'dac',
        evidence: `Tam phương tứ chính Mệnh (${chart.palaces[m].branchName}) hội đủ Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương.`,
      };
    },
    interpretation: 'Nhóm khí chất phổ biến (~1/3 lá số khi xét rộng tam phương tứ chính) hợp vai trò chuyên gia, công chức, giáo dục, nghiên cứu, tư vấn và hoạch định hệ thống. Bền bỉ, trọng đạo lý hơn phiêu lưu.',
    advice: 'Phù hợp xây dựng chuyên môn sâu và vị trí vững chắc trong tổ chức.',
  },
  {
    id: 'sat_pha_tham',
    name: 'Sát Phá Tham (Chuyển Động & Bứt Phá)',
    category: 'tai_nang',
    source: 'both',
    originalVerse: 'Phá Quân Thất Sát dữ Tham Lang, nhập miếu anh hùng.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const ok = hasInTPTC(chart, m, 'that_sat')
        && hasInTPTC(chart, m, 'pha_quan')
        && hasInTPTC(chart, m, 'tham_lang');
      if (!ok) return noMatch();
      const majorAtMenh = chart.palaces[m].majorStars[0];
      const bright = majorAtMenh ? ['M', 'V', 'D'].includes(majorAtMenh.brightness ?? '') : false;
      return {
        matched: true,
        grade: bright && countSatInTPTC(chart, m) < 3 ? 'dac' : 'ban',
        evidence: `Tam phương Mệnh (${chart.palaces[m].branchName}) hội đủ Thất Sát, Phá Quân, Tham Lang.`,
      };
    },
    interpretation: 'Nhóm năng lượng hành động, tiên phong, thích thử thách và tạo đột phá mới thay vì giữ nguyên hiện trạng.',
    advice: 'Gắn năng lượng vào dự án rõ ràng và luôn giữ kỷ luật quản trị rủi ro tài chính.',
  },
  {
    id: 'that_sat_trieu_dau',
    name: 'Thất Sát Triều Đẩu / Ngưỡng Đẩu',
    category: 'qui',
    source: 'both',
    originalVerse: 'Thất Sát triều đẩu, tước lộc vinh xương.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      if (!hasStar(m, 'that_sat') || ![2, 8, 0, 6].includes(m.branchIndex)) return noMatch();
      const support = hasInTPTC(chart, m.branchIndex, 'thien_khoi')
        || hasInTPTC(chart, m.branchIndex, 'thien_viet')
        || hasInTPTC(chart, m.branchIndex, 'van_xuong')
        || hasInTPTC(chart, m.branchIndex, 'van_khuc');
      return {
        matched: true,
        grade: support ? 'dac' : 'ban',
        evidence: `Thất Sát tọa Mệnh tại ${m.branchName}${support ? ', có văn tinh/quý nhân hội chiếu' : ''}.`,
      };
    },
    interpretation: 'Tinh thần quyết đoán, độc lập và chịu áp lực cực tốt. Hợp đảm nhận việc khó, tiên phong hoặc tái cấu trúc.',
    advice: 'Kết hợp thêm sự mềm dẻo trong giao tiếp để dễ thu phục cộng sự đồng hành.',
  },
  {
    id: 'cu_nhat_dan_than',
    name: 'Cự Nhật Dần Thân',
    category: 'qui',
    source: 'both',
    originalVerse: 'Cự Nhật mệnh cung Dần vị, thực lộc trì danh.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      if (![2, 8].includes(m.branchIndex)) return noMatch();
      if (!hasStar(m, 'cu_mon') && !hasStar(m, 'thai_duong')) return noMatch();
      if (!hasInTPTC(chart, m.branchIndex, 'cu_mon') || !hasInTPTC(chart, m.branchIndex, 'thai_duong')) return noMatch();
      return {
        matched: true,
        grade: m.branchIndex === 2 ? 'dac' : 'ban',
        evidence: `Trục Dần–Thân có Cự Môn & Thái Dương tại Mệnh (${m.branchName}).`,
      };
    },
    interpretation: 'Rất có lợi cho uy tín nghề nghiệp, diễn thuyết, giảng dạy, truyền thông, luật và làm việc đối ngoại.',
    advice: 'Phát huy lợi thế ngôn ngữ và giữ thái độ minh bạch để uy tín ngày càng lớn.',
  },
  {
    id: 'tham_hoa_linh',
    name: 'Tham Hỏa / Tham Linh Tương Phùng',
    category: 'phu',
    source: 'both',
    originalVerse: 'Tham Lang ngộ Linh Hỏa, tứ mộ cung danh chấn.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      const tai = byOrder(chart, 8);
      const checkPalace = (p: Palace) =>
        [1, 4, 7, 10].includes(p.branchIndex)
        && hasStar(p, 'tham_lang')
        && (hasStar(p, 'hoa_tinh') || hasStar(p, 'linh_tinh'));
      const hit = checkPalace(m) ? m : checkPalace(tai) ? tai : null;
      if (!hit) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Tham Lang đồng cung Hỏa/Linh tại ${hit.palaceName} (${hit.branchName} – tứ mộ địa).`,
      };
    },
    interpretation: 'Cách cục tạo sức bật bất ngờ trong sự nghiệp/kinh doanh khi nắm bắt đúng thời cơ.',
    advice: 'Lúc tăng trưởng nhanh càng cần kỷ luật tài chính để giữ vững thành quả.',
  },
  {
    id: 'vu_tham_tu_mo',
    name: 'Vũ Tham Tứ Mộ (Tiên Bần Hậu Phú)',
    category: 'phu',
    source: 'both',
    originalVerse: 'Tham Vũ mộ trung cư, tam thập tải phát phúc.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      if (![1, 7].includes(m.branchIndex) || !hasStar(m, 'vu_khuc') || !hasStar(m, 'tham_lang')) return noMatch();
      return {
        matched: true,
        grade: hasInTPTC(chart, m.branchIndex, 'hoa_tinh') || hasInTPTC(chart, m.branchIndex, 'linh_tinh') || hasTuHoaInTPTC(chart, m.branchIndex, 'loc') ? 'dac' : 'ban',
        evidence: `Vũ Khúc – Tham Lang đồng cung tại Mệnh (${m.branchName}).`,
      };
    },
    interpretation: 'Tuổi trẻ thường tích lũy kinh nghiệm và thử sức khá vất vả, nhưng từ ngoài 30 tuổi trở đi càng chín càng vững và dễ bứt phá tài chính.',
    advice: 'Kiên nhẫn xây nền móng nghề nghiệp trong 20–30 tuổi, tránh sốt ruột so sánh sớm.',
  },
  {
    id: 'loc_ma_giao_tri',
    name: 'Lộc Mã Giao Trì',
    category: 'phu',
    source: 'both',
    originalVerse: 'Lộc Mã tối hỉ giao trì.',
    check: (chart) => {
      const targets = [byOrder(chart, 0), byOrder(chart, 8), byOrder(chart, 4), byOrder(chart, 6)];
      const hit = targets.find(
        (p) => hasStar(p, 'thien_ma') && (hasStar(p, 'loc_ton') || starsInPalace(p).some((s) => s.tuHoa === 'loc'))
      );
      if (!hit) return noMatch();
      const broken = hit.hasTuan || hit.hasTriet || hasStar(hit, 'dia_khong') || hasStar(hit, 'dia_kiep');
      return {
        matched: true,
        grade: broken ? 'ban' : 'dac',
        evidence: `Thiên Mã hội Lộc Tồn/Hóa Lộc tại cung ${hit.palaceName} (${hit.branchName}).`,
      };
    },
    interpretation: 'Càng năng động, đi xa, mở rộng thị trường hoặc linh hoạt chuyển đổi càng dễ tạo dòng tiền mới.',
    advice: 'Tập trung chất lượng từng chuyến đi/dự án thay vì dàn trải quá nhiều hướng cùng lúc.',
  },
  {
    id: 'song_loc_trieu_vien',
    name: 'Song Lộc Trùng Phùng',
    category: 'phu',
    source: 'both',
    originalVerse: 'Song Lộc trùng phùng, chung thân phú quí.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const hasLT = hasInTPTC(chart, m, 'loc_ton');
      const hasHL = hasTuHoaInTPTC(chart, m, 'loc');
      if (!hasLT || !hasHL) return noMatch();
      return {
        matched: true,
        grade: countSatInTPTC(chart, m) >= 3 ? 'ban' : 'dac',
        evidence: `Tam phương tứ chính Mệnh (${chart.palaces[m].branchName}) hội đủ Lộc Tồn và Hóa Lộc.`,
      };
    },
    interpretation: 'Nguồn cơ hội tài chính dồi dào, kết hợp cả khả năng tạo thêm thu nhập (Hóa Lộc) lẫn tích lũy giữ tiền (Lộc Tồn).',
    advice: 'Duy trì phân bổ tài sản cân đối giữa tăng trưởng và an toàn.',
  },
  {
    id: 'toa_qui_huong_qui',
    name: 'Tọa Quý Hướng Quý',
    category: 'qui',
    source: 'both',
    originalVerse: 'Tọa quý hướng quý, Khôi Việt chiếu mệnh.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const pM = chart.palaces[m];
      const pX = chart.palaces[getXungChieuBranch(m)];
      const ok = (hasStar(pM, 'thien_khoi') && hasStar(pX, 'thien_viet'))
        || (hasStar(pM, 'thien_viet') && hasStar(pX, 'thien_khoi'));
      if (!ok) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Thiên Khôi và Thiên Việt đối chiếu trên trục Mệnh–Thiên Di (${pM.branchName}–${pX.branchName}).`,
      };
    },
    interpretation: 'Thường có quý nhân dẫn dắt hoặc cơ hội học tập, thăng tiến mở ra đúng lúc quan trọng.',
    advice: 'Nuôi dưỡng uy tín cá nhân và giữ tinh thần sẵn sàng giúp lại người khác.',
  },
  {
    id: 'tu_linh_cai_ho',
    name: 'Tứ Linh (Cái – Hổ – Phượng – Long)',
    category: 'qui',
    source: 'phu_nom',
    originalVerse: 'Tứ Linh Cái Hổ Phượng Long, công danh quyền thế.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const ok = hasInTPTC(chart, m, 'hoa_cai')
        && hasInTPTC(chart, m, 'bach_ho')
        && hasInTPTC(chart, m, 'phuong_cac')
        && hasInTPTC(chart, m, 'long_tri');
      if (!ok) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Tam phương tứ chính Mệnh (${chart.palaces[m].branchName}) hội đủ Hoa Cái, Bạch Hổ, Phượng Các, Long Trì.`,
      };
    },
    interpretation: 'Khí chất đĩnh đạc, chỉn chu, tự trọng cao và có năng lực tạo ấn tượng chuyên nghiệp trong công việc.',
    advice: 'Tránh quá khắt khe với bản thân và người đồng hành.',
  },
  {
    id: 'tai_am_giap_an',
    name: 'Tài Ấm Giáp Ấn',
    category: 'phu',
    source: 'toan_thu',
    originalVerse: 'Tài ấm hiệp ấn, Thiên Tướng thủ mệnh.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      if (!hasStar(m, 'thien_tuong')) return noMatch();
      const ok = hasGiap(chart, m.branchIndex, 'vu_khuc', 'thien_luong')
        || hasGiap(chart, m.branchIndex, 'loc_ton', 'thien_luong');
      if (!ok) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Thiên Tướng tọa Mệnh (${m.branchName}) được bộ Tài – Ấm giáp hai bên.`,
      };
    },
    interpretation: 'Vừa có nguồn lực hỗ trợ (Tài), vừa có người che chở/chỉ dẫn (Ấm), rất thuận lợi cho quản trị và tích lũy.',
    advice: 'Gìn giữ sự công tâm và đáng tin để duy trì mạng lưới hỗ trợ tốt này.',
  },
  {
    id: 'song_hao_mao_dau',
    name: 'Chúng Thủy Triều Đông (Song Hao Mão Dậu)',
    category: 'tai_nang',
    source: 'both',
    originalVerse: 'Song Hao cư Mão Dậu, chúng thủy triều đông.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      if (![3, 9].includes(m.branchIndex)) return noMatch();
      if (!hasStar(m, 'dai_hao') && !hasStar(m, 'tieu_hao')) return noMatch();
      return {
        matched: true,
        grade: 'ban',
        evidence: `Cung Mệnh tại ${m.branchName} gặp trục Song Hao Mão–Dậu.`,
      };
    },
    interpretation: 'Dòng chảy tiền bạc và trải nghiệm rất năng động — dễ xoay vòng thương mại nhưng cũng cần kế hoạch giữ tiền rõ ràng.',
    advice: 'Thiết lập quỹ tiết kiệm tự động trước khi chi tiêu cho kế hoạch mới.',
  },
  {
    id: 'ta_huu_giap_menh',
    name: 'Tả Hữu Giáp Mệnh',
    category: 'qui',
    source: 'toan_thu',
    originalVerse: 'Tả Hữu hiệp mệnh vi quý cách.',
    check: (chart) => {
      if (!hasGiap(chart, chart.menhBranchIndex, 'ta_phu', 'huu_bat')) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Tả Phụ và Hữu Bật giáp hai bên cung Mệnh (${chart.palaces[chart.menhBranchIndex].branchName}).`,
      };
    },
    interpretation: 'Môi trường xung quanh thường có người sẵn sàng hỗ trợ, thuận cho phối hợp và phát triển tập thể.',
    advice: 'Chủ động xây dựng mối quan hệ hai chiều bền vững thay vì chỉ dựa vào hỗ trợ.',
  },
  {
    id: 'xuong_khuc_giap_menh',
    name: 'Xương Khúc Giáp Mệnh',
    category: 'tai_nang',
    source: 'toan_thu',
    originalVerse: 'Xương Khúc hiệp mệnh tối vi kỳ.',
    check: (chart) => {
      if (!hasGiap(chart, chart.menhBranchIndex, 'van_xuong', 'van_khuc')) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Văn Xương và Văn Khúc giáp hai bên cung Mệnh (${chart.palaces[chart.menhBranchIndex].branchName}).`,
      };
    },
    interpretation: 'Có nền tảng học hỏi, thẩm mỹ và khả năng diễn đạt tốt; dễ thành công trong các lĩnh vực tri thức, sáng tạo.',
    advice: 'Duy trì thói quen học suốt đời và biến kiến thức thành sản phẩm thực tế.',
  },
  {
    id: 'khoi_viet_giap_menh',
    name: 'Khôi Việt Giáp Mệnh',
    category: 'qui',
    source: 'toan_thu',
    originalVerse: 'Khôi Việt hiệp mệnh vi kỳ cách.',
    check: (chart) => {
      if (!hasGiap(chart, chart.menhBranchIndex, 'thien_khoi', 'thien_viet')) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Thiên Khôi và Thiên Việt giáp hai bên cung Mệnh (${chart.palaces[chart.menhBranchIndex].branchName}).`,
      };
    },
    interpretation: 'Dễ gặp người chỉ dẫn hoặc cơ hội nâng đỡ ở những ngã rẽ quan trọng.',
    advice: 'Mạnh dạn nắm cơ hội khi thấy hướng đi hợp giá trị cốt lõi.',
  },
  {
    id: 'menh_vo_chinh_dieu',
    name: 'Mệnh Vô Chính Diệu',
    category: 'luu_y',
    source: 'both',
    originalVerse: 'Mệnh vô chính diệu, mượn sao đối cung.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      if (!m.isVoChinhDieu) return noMatch();
      const hasTuanTriet = m.hasTuan || m.hasTriet;
      const hasNhatNguyet = hasInTPTC(chart, m.branchIndex, 'thai_duong') && hasInTPTC(chart, m.branchIndex, 'thai_am');
      return {
        matched: true,
        grade: hasTuanTriet || hasNhatNguyet ? 'ban' : 'luu_y',
        evidence: `Mệnh (${m.branchName}) không có chính tinh${hasTuanTriet ? ', gặp Tuần/Triệt nâng đỡ' : ''}${hasNhatNguyet ? ', có Nhật–Nguyệt chiếu' : ''}.`,
      };
    },
    interpretation: 'Người có khả năng thích nghi rất cao, tiếp thu nhanh và linh hoạt theo môi trường — như tấm gương phản chiếu rõ thế mạnh của đối tác/công việc đi cùng.',
    advice: 'Chọn kỹ môi trường sống, người dẫn dắt và xây thói quen tự định hướng mục tiêu rõ ràng.',
  },
  // === LƯU Ý / CẦN CÂN BẰNG ===
  {
    id: 'loc_phung_xung_pha',
    name: 'Lộc Phùng Xung Phá',
    category: 'luu_y',
    source: 'both',
    originalVerse: 'Lộc phùng xung phá, cát dã thành hung.',
    check: (chart) => {
      const m = chart.menhBranchIndex;
      const locPalace = chart.palaces.find(
        (p) => (p.palaceOrder === 0 || p.palaceOrder === 8) && (hasStar(p, 'loc_ton') || starsInPalace(p).some((s) => s.tuHoa === 'loc'))
      );
      if (!locPalace) return noMatch();
      const broken = locPalace.hasTuan || locPalace.hasTriet || hasStar(locPalace, 'dia_khong') || hasStar(locPalace, 'dia_kiep');
      if (!broken) return noMatch();
      return {
        matched: true,
        grade: 'luu_y',
        evidence: `Lộc Tồn/Hóa Lộc tại ${locPalace.palaceName} (${locPalace.branchName}) gặp Tuần/Triệt hoặc Không–Kiếp.`,
      };
    },
    interpretation: 'Cơ hội kiếm tiền vẫn có nhưng dễ đến rồi đi hoặc phải xoay nhiều vòng mới ổn định.',
    advice: 'Ưu tiên chia nhỏ khoản đầu tư, tránh dồn hết vốn vào một cơ hội duy nhất.',
  },
  {
    id: 'ma_lac_khong_vong',
    name: 'Mã Lạc Không Vong',
    category: 'luu_y',
    source: 'toan_thu',
    originalVerse: 'Mã ngộ Không Vong, chung thân bôn tẩu.',
    check: (chart) => {
      const maPalace = chart.palaces.find((p) => hasStar(p, 'thien_ma') && (p.palaceOrder === 0 || p.palaceOrder === 6));
      if (!maPalace) return noMatch();
      if (!maPalace.hasTuan && !maPalace.hasTriet && !hasStar(maPalace, 'thien_khong')) return noMatch();
      return {
        matched: true,
        grade: 'luu_y',
        evidence: `Thiên Mã tại ${maPalace.palaceName} (${maPalace.branchName}) gặp Tuần/Triệt hoặc Thiên Không.`,
      };
    },
    interpretation: 'Xu hướng hay phải di chuyển, thay đổi hướng đi hoặc làm lại vài lần mới tìm đúng điểm rơi phù hợp.',
    advice: 'Chuẩn bị kỹ trước mỗi quyết định chuyển việc/đi xa để giảm tốn sức không cần thiết.',
  },
  {
    id: 'kinh_da_giap_menh',
    name: 'Kình Đà Giáp Mệnh',
    category: 'luu_y',
    source: 'both',
    originalVerse: 'Kình Đà giáp với Mệnh viên.',
    check: (chart) => {
      if (!hasGiap(chart, chart.menhBranchIndex, 'kinh_duong', 'da_la')) return noMatch();
      return {
        matched: true,
        grade: 'luu_y',
        evidence: `Cung Mệnh (${chart.palaces[chart.menhBranchIndex].branchName}) nằm giữa Kình Dương và Đà La (thường đi kèm Lộc Tồn tọa Mệnh).`,
      };
    },
    interpretation: 'Bản thân thường chịu áp lực từ cả hai phía (môi trường thúc ép lẫn sự chần chừ), buộc phải rèn bản lĩnh tự lập sớm.',
    advice: 'Học cách nói "không" đúng lúc và giữ lịch trình ưu tiên rõ ràng.',
  },
  {
    id: 'khong_kiep_giap_menh',
    name: 'Không Kiếp Giáp Mệnh',
    category: 'luu_y',
    source: 'both',
    originalVerse: 'Hiệp Không hiệp Kiếp, cần giữ nền vững.',
    check: (chart) => {
      if (!hasGiap(chart, chart.menhBranchIndex, 'dia_khong', 'dia_kiep')) return noMatch();
      return {
        matched: true,
        grade: 'luu_y',
        evidence: `Địa Không và Địa Kiếp giáp hai bên cung Mệnh (${chart.palaces[chart.menhBranchIndex].branchName}).`,
      };
    },
    interpretation: 'Đời sống dễ gặp những khúc cua bất ngờ; đồng thời cũng rèn được tư duy linh hoạt và phản xạ nhanh.',
    advice: 'Luôn giữ quỹ dự phòng an toàn và cân nhắc kỹ trước khi cam kết tài chính lớn.',
  },
  {
    id: 'nhat_nguyet_tang_huy',
    name: 'Nhật Nguyệt Tàng Huy (Cần Thêm Điểm Sáng)',
    category: 'luu_y',
    source: 'toan_thu',
    originalVerse: 'Nhật Nguyệt hãm địa, cần hóa giải và kiên nhẫn.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      const hasDN = hasStar(m, 'thai_duong') && hasStar(m, 'thai_am') && [1, 7].includes(m.branchIndex);
      if (!hasDN) return noMatch();
      const rescued = m.hasTuan || m.hasTriet || hasTuHoaInTPTC(chart, m.branchIndex, 'loc') || hasTuHoaInTPTC(chart, m.branchIndex, 'quyen') || hasTuHoaInTPTC(chart, m.branchIndex, 'khoa');
      return {
        matched: true,
        grade: rescued ? 'ban' : 'luu_y',
        evidence: `Thái Dương – Thái Âm đồng cung Mệnh tại ${m.branchName}${rescued ? ', có yếu tố mở sáng (Tuần/Triệt/Tam Hóa)' : ''}.`,
      };
    },
    interpretation: 'Hai xu hướng hướng ngoại và hướng nội đan xen nên tuổi trẻ dễ phân vân chọn hướng; khi chọn được một trục chính sẽ tiến rất đều.',
    advice: 'Kiên định theo 1–2 mục tiêu trọng tâm mỗi giai đoạn thay vì đổi hướng liên tục.',
  },
  {
    id: 'kim_da_tu_mo',
    name: 'Kình Dương Nhập Miếu (Tứ Mộ)',
    category: 'tai_nang',
    source: 'toan_thu',
    originalVerse: 'Kình Dương nhập miếu, quả quyết uy danh.',
    check: (chart) => {
      const m = chart.palaces[chart.menhBranchIndex];
      if (!hasStar(m, 'kinh_duong') || ![1, 4, 7, 10].includes(m.branchIndex)) return noMatch();
      return {
        matched: true,
        grade: 'dac',
        evidence: `Kình Dương đắc/miếu địa tọa Mệnh tại ${m.branchName}.`,
      };
    },
    interpretation: 'Năng lượng sắc bén được đặt vào nền Thổ ổn định — quyết đoán, dám đối mặt thử thách và phù hợp vai trò cần bản lĩnh.',
    advice: 'Giữ sự mềm mỏng trong lời nói để năng lực mạnh mẽ không tạo ra va chạm thừa.',
  },
];
