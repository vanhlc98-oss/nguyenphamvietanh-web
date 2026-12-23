import { submitLead } from '../utils/submitLead.ts';
import type { ChartAnalysis } from './matcher.ts';
import type { ChartInput, ChartResult } from './types.ts';

/**
 * Ghi nhận đầy đủ thông tin mỗi lượt bấm "Lập lá số" trên trang ẩn /tu_vi/
 * qua luồng submitLead có sẵn (/api/lead -> Google Apps Script Webhook).
 * Chạy ngầm không chặn UI và không hiển thị lỗi cho người dùng.
 */
export function logTuViChartView(
  input: ChartInput,
  chart: ChartResult,
  analysis: ChartAnalysis
): void {
  try {
    const menh = chart.palaces[chart.menhBranchIndex];
    const menhMajors =
      menh.majorStars.map((s) => `${s.name}${s.brightness ? `(${s.brightness})` : ''}`).join(', ') ||
      'Vô Chính Diệu';

    const schoolLabel =
      chart.options.tuHoaSchool === 'toan_thu' ? 'Toàn Thư (Trần Đoàn)' : 'Nam phái VN (Tân Biên)';
    const daiHanLabel =
      chart.options.daiHanStart === 'toan_thu' ? 'Phụ/Huynh (Toàn Thư)' : 'Từ Mệnh (VN)';
    const leapLabel =
      chart.options.leapMonthRule === 'split' ? 'Tách ngày 16' : 'Giữ tháng gốc';
    const ziLabel =
      chart.options.ziHourRule === 'current_day' ? 'Giữ ngày hiện tại' : 'Sang ngày kế';

    const viewport =
      typeof window !== 'undefined' ? `${window.innerWidth}×${window.innerHeight}` : '—';
    const device =
      typeof navigator !== 'undefined'
        ? /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
          ? `Mobile (${viewport})`
          : `Desktop (${viewport})`
        : '—';

    const displayName = input.name?.trim() || `Khách ẩn danh (${chart.amDuongLabel})`;
    const calendarLabel = input.calendarType === 'lunar' ? 'Âm lịch' : 'Dương lịch';
    const earlyZiNote =
      input.hourBranch === 0 && input.isEarlyZi ? ' [Tý đêm 23:00–23:59]' : '';
    const inputLeapNote = input.isLeapMonth ? ' (nhuận)' : '';

    const message = [
      `Nhập gốc: ${input.day}/${input.month}${inputLeapNote}/${input.year} (${calendarLabel}) · Giờ ${chart.hourLabel}${earlyZiNote}`,
      `Quy đổi: ${chart.effectiveSolar.day}/${chart.effectiveSolar.month}/${chart.effectiveSolar.year} DL | ${chart.effectiveLunar.day}/${chart.effectiveLunar.month}${chart.effectiveLunar.isLeap ? 'N' : ''}/${chart.effectiveLunar.year} ÂL`,
      `Tứ trụ: ${chart.yearCanChi} · ${chart.monthCanChi} · ${chart.dayCanChi} · ${chart.hourCanChi}`,
      `Mệnh: ${menh.stemName} ${menh.branchName} (${menhMajors}) | Thân cư: ${chart.thanPalaceName}`,
      `Bản mệnh: ${chart.napAm.name} | Cục: ${chart.cucName} (${chart.menhCucRelation.label})`,
      `Mệnh chủ: ${chart.menhChu} | Thân chủ: ${chart.thanChu} | ${chart.amDuongLy.label}`,
      `Tuần: ${chart.palaces[chart.tuanBranches[0]].branchName}–${chart.palaces[chart.tuanBranches[1]].branchName} | Triệt: ${chart.palaces[chart.trietBranches[0]].branchName}–${chart.palaces[chart.trietBranches[1]].branchName}`,
      `Năm xem hạn: ${chart.transit.viewYear} (${chart.transit.lunarAge}t) | ĐH: ${chart.transit.daiHanPalaceName ?? 'Đồng hạn'} | TH: ${chart.transit.tieuHanPalaceName}`,
      `Điểm: ${analysis.overallScore}/100 | Bát pháp: ${analysis.batPhap.title} | Phê mệnh: ${analysis.pheMenh.phrase}`,
      `Tùy chọn: Hệ phái=${schoolLabel}, ĐH=${daiHanLabel}, Tháng nhuận=${leapLabel}, Giờ Tý=${ziLabel}`,
      `Thiết bị: ${device}`,
    ].join('\n');

    void submitLead({
      name: displayName,
      phone: `${chart.gender === 'nam' ? 'Nam' : 'Nữ'} · ${chart.effectiveSolar.day}/${chart.effectiveSolar.month}/${chart.effectiveSolar.year}`,
      organization: 'Trang ẩn /tu_vi/',
      role: chart.amDuongLabel,
      interest: `Tử Vi · ${chart.yearCanChi} · ${chart.cucName}`,
      message,
      source: 'tu_vi',
      hash: typeof window !== 'undefined' ? window.location.hash : '',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
    }).catch(() => {
      // Tuyệt đối không làm gián đoạn trải nghiệm người xem
    });
  } catch {
    // Bỏ qua mọi lỗi logging
  }
}
