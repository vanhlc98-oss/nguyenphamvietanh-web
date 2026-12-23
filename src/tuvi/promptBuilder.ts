import { PALACE_VIEW_ORDER } from './data/palaces.ts';
import type { ChartAnalysis } from './matcher.ts';
import type { ChartResult, PlacedStar } from './types.ts';

export type PromptTopic =
  | 'tong_quan'
  | 'su_nghiep'
  | 'tai_chinh'
  | 'tinh_cam'
  | 'suc_khoe'
  | 'van_han';

export const PROMPT_TOPIC_LABELS: Record<PromptTopic, string> = {
  tong_quan: 'Tổng quan Mệnh – Thân & Tính cách',
  su_nghiep: 'Sự nghiệp & Vai trò phù hợp',
  tai_chinh: 'Tài chính & Cách tích lũy',
  tinh_cam: 'Tình cảm & Gia đạo',
  suc_khoe: 'Sức khỏe & Nhịp sống (tham khảo)',
  van_han: 'Vận hạn năm đang xem',
};

const TU_HOA_LABEL: Record<NonNullable<PlacedStar['tuHoa']>, string> = {
  loc: 'Hóa Lộc',
  quyen: 'Hóa Quyền',
  khoa: 'Hóa Khoa',
  ky: 'Hóa Kị',
};

function formatStar(s: PlacedStar): string {
  const tags: string[] = [];
  if (s.brightness) tags.push(s.brightness);
  if (s.tuHoa) tags.push(TU_HOA_LABEL[s.tuHoa]);
  return tags.length > 0 ? `${s.name} (${tags.join(', ')})` : s.name;
}

/**
 * Tạo prompt sạch để người dùng dán thẳng vào ChatGPT / Gemini / Claude.
 * Đính kèm sẵn dữ liệu an sao chuẩn xác + cách cục/câu phú đã khớp bằng code
 * để AI không tự "bịa" sao hay vị trí cung.
 */
export function buildAiPrompt(
  chart: ChartResult,
  analysis: ChartAnalysis,
  topics: PromptTopic[] = ['tong_quan', 'su_nghiep', 'tai_chinh', 'van_han']
): string {
  const selected: PromptTopic[] = topics.length > 0 ? topics : ['tong_quan'];
  const lines: string[] = [];

  lines.push('Bạn là người am hiểu Tử Vi Đẩu Số theo hướng hiện đại, thực tế và mang tính xây dựng.');
  lines.push('Hãy luận giải lá số dưới đây dựa **đúng 100% vào dữ liệu sao và vị trí đã an sẵn** (KHÔNG tự ý thêm sao, đổi cung hay sửa miếu/hãm).');
  lines.push('Yêu cầu văn phong: rõ ràng, sâu sắc, trung lập, tránh mê tín hù dọa hoặc phán xét tuyệt đối; chuyển hóa thành góc nhìn phát triển bản thân, công việc, tài chính và giao tiếp.');
  lines.push('');

  lines.push('## 1. THÔNG TIN LÁ SỐ');
  lines.push(`- Tên/nhãn: ${chart.name}`);
  lines.push(`- Giới tính & Âm Dương: ${chart.amDuongLabel} (${chart.amDuongLy.label})`);
  lines.push(`- Dương lịch: ${chart.effectiveSolar.day}/${chart.effectiveSolar.month}/${chart.effectiveSolar.year}`);
  lines.push(`- Âm lịch: ${chart.effectiveLunar.day}/${chart.effectiveLunar.month}${chart.effectiveLunar.isLeap ? ' (nhuận)' : ''}/${chart.effectiveLunar.year} · Giờ ${chart.hourLabel}`);
  lines.push(`- Tứ trụ: Năm ${chart.yearCanChi} · Tháng ${chart.monthCanChi} · Ngày ${chart.dayCanChi} · Giờ ${chart.hourCanChi}`);
  lines.push(`- Bản mệnh (Nạp Âm): ${chart.napAm.name} — ${chart.napAm.shortDesc}`);
  lines.push(`- Cục: ${chart.cucName} (${chart.menhCucRelation.label})`);
  lines.push(`- Mệnh chủ: ${chart.menhChu} | Thân chủ: ${chart.thanChu} | Thân cư: ${chart.thanPalaceName}`);
  lines.push(`- Tuần: ${chart.palaces[chart.tuanBranches[0]].branchName}–${chart.palaces[chart.tuanBranches[1]].branchName} | Triệt: ${chart.palaces[chart.trietBranches[0]].branchName}–${chart.palaces[chart.trietBranches[1]].branchName}`);
  lines.push(`- Khởi Đại hạn: ${chart.options.daiHanStart === 'menh' ? 'Chuẩn VN (từ Mệnh)' : 'Đối chiếu Toàn Thư (từ Phụ Mẫu/Huynh Đệ)'} | Hệ phái an sao: ${chart.options.tuHoaSchool === 'vn' ? 'Chuẩn Nam phái VN (Tân Biên)' : 'Toàn Thư (Trần Đoàn)'}`);
  lines.push('');

  lines.push('## 2. ĐÁNH GIÁ NHANH (TỨ YẾU – BÁT PHÁP)');
  lines.push(`- Điểm cân bằng tổng thể: ${analysis.overallScore}/100`);
  lines.push(`- Bát pháp Mệnh–Thân: ${analysis.batPhap.title} (${analysis.batPhap.classicTerm})`);
  lines.push(`- Phê mệnh cô đọng: ${analysis.pheMenh.phrase} — ${analysis.pheMenh.translation}`);
  lines.push('');

  lines.push('## 3. CHI TIẾT 12 CUNG');
  const ordered = PALACE_VIEW_ORDER.modern.map((order) => chart.palaces.find((p) => p.palaceOrder === order)!);
  for (const p of ordered) {
    const score = analysis.palaceScores[p.branchIndex];
    const majorText = p.majorStars.length > 0 ? p.majorStars.map(formatStar).join(', ') : 'Vô Chính Diệu';
    const importantMinors = p.minorStars
      .filter((s) => ['cat', 'sat', 'loc_ton'].includes(s.group) || s.tuHoa || ['thien_ma', 'dao_hoa', 'hong_loan', 'thien_hi', 'thien_hinh', 'thien_rieu', 'thien_khoc', 'thien_hu', 'co_than', 'qua_tu', 'hoa_cai', 'thai_tue', 'tang_mon', 'bach_ho', 'dieu_khach', 'quan_phu', 'thien_khong'].includes(s.id))
      .map(formatStar);
    const flags = [
      p.isMenh ? 'MỆNH' : '',
      p.isThan ? 'THÂN' : '',
      p.hasTuan ? 'TUẦN' : '',
      p.hasTriet ? 'TRIỆT' : '',
    ].filter(Boolean);
    const transit = p.transitStars.length > 0 ? ` | Lưu niên: ${p.transitStars.map((s) => s.name).join(', ')}` : '';
    lines.push(
      `- **${p.palaceName}** (${p.stemName} ${p.branchName}${flags.length ? ` · ${flags.join('/')}` : ''}, ĐH ${p.daiHanStart}–${p.daiHanEnd}t, ${p.trangSinhName}, ${score.normalized}/100): Chính tinh [${majorText}] | Phụ tinh [${importantMinors.join(', ')}]${transit}`
    );
  }
  lines.push('');

  if (analysis.formations.highlights.length > 0 || analysis.formations.cautions.length > 0) {
    lines.push('## 4. CÁCH CỤC ĐÃ KHỚP');
    for (const f of analysis.formations.highlights) {
      lines.push(`- [+] ${f.name} (${f.grade === 'dac' ? 'đắc cách' : 'bán cách'}): ${f.evidence}`);
    }
    for (const f of analysis.formations.cautions) {
      lines.push(`- [!] ${f.name}: ${f.evidence}`);
    }
    lines.push('');
  }

  if (analysis.matchedPoetry.length > 0) {
    lines.push('## 5. CÂU PHÚ THAM CHIẾU (TỬ VI ĐẨU SỐ TOÀN THƯ / PHÚ NÔM)');
    for (const v of analysis.matchedPoetry.slice(0, 8)) {
      lines.push(`- "${v.verse}" → ${v.modernMeaning}`);
    }
    lines.push('');
  }

  lines.push(`## 6. VẬN HẠN NĂM ${analysis.transitAnalysis.viewYear} (${analysis.transitAnalysis.viewCanChi}, ${analysis.transitAnalysis.lunarAge} tuổi mụ)`);
  if (analysis.transitAnalysis.daiHanSummary) {
    const dh = analysis.transitAnalysis.daiHanSummary;
    lines.push(`- Đại hạn ${dh.rangeLabel}: cung ${dh.palaceName} (${dh.branchName})`);
  }
  const th = analysis.transitAnalysis.tieuHanSummary;
  lines.push(`- Tiểu hạn: cung ${th.palaceName} (${th.branchName})`);
  lines.push(`- Lưu Thái Tuế: cung ${analysis.transitAnalysis.luuThaiTuePalaceName}`);
  lines.push(`- Lưu Tứ Hóa: Lộc=${chart.transit.luuTuHoa.loc}, Quyền=${chart.transit.luuTuHoa.quyen}, Khoa=${chart.transit.luuTuHoa.khoa}, Kị=${chart.transit.luuTuHoa.ky}`);
  lines.push('');

  lines.push('## 7. NỘI DUNG TÔI MUỐN BẠN LUẬN GIẢI');
  selected.forEach((topic, idx) => {
    lines.push(`${idx + 1}. **${PROMPT_TOPIC_LABELS[topic]}**`);
  });
  lines.push('');
  lines.push('Vui lòng trình bày thành các mục rõ ràng, có điểm mạnh, điểm cần lưu ý và 3–5 gợi ý hành động thực tế có thể áp dụng ngay. Kết thúc bằng 1 câu tóm tắt đúc kết ngắn gọn.');

  return lines.join('\n');
}
