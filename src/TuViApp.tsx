import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Moon, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ChartGrid12 } from './components/tuvi/ChartGrid12.tsx';
import { InputForm, type SavedChartRecord } from './components/tuvi/InputForm.tsx';
import { PalaceDetailPanel } from './components/tuvi/PalaceDetailPanel.tsx';
import { ReportTabs } from './components/tuvi/ReportTabs.tsx';
import { buildChart } from './tuvi/engine.ts';
import { logTuViChartView } from './tuvi/logger.ts';
import { analyzeChart } from './tuvi/matcher.ts';
import type { ChartInput } from './tuvi/types.ts';

const GlobalAmbient3D = lazy(() => import('./components/GlobalAmbient3D'));

const STORAGE_KEY = 'tu_vi_history_v1';
const MAX_HISTORY = 20;

const DEFAULT_INPUT: ChartInput = {
  name: '',
  gender: 'nam',
  calendarType: 'solar',
  day: 15,
  month: 8,
  year: 1998,
  hourBranch: 6,
  isEarlyZi: false,
  isLeapMonth: false,
  viewYear: new Date().getFullYear(),
  options: {
    leapMonthRule: 'keep',
    ziHourRule: 'next_day',
    daiHanStart: 'menh',
    tuHoaSchool: 'vn',
  },
};

function loadHistory(): SavedChartRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY) : [];
  } catch {
    return [];
  }
}

function saveHistory(records: SavedChartRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, MAX_HISTORY)));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

export default function TuViApp() {
  const [formInput, setFormInput] = useState<ChartInput>(DEFAULT_INPUT);
  const [activeInput, setActiveInput] = useState<ChartInput | null>(null);
  const [formExpanded, setFormExpanded] = useState(true);
  const [selectedBranch, setSelectedBranch] = useState<number>(0);
  const [history, setHistory] = useState<SavedChartRecord[]>(() => loadHistory());
  const detailRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<HTMLDivElement | null>(null);

  const computed = useMemo(() => {
    if (!activeInput) return null;
    try {
      const chart = buildChart(activeInput);
      const analysis = analyzeChart(chart);
      return { chart, analysis };
    } catch {
      return null;
    }
  }, [activeInput]);

  useEffect(() => {
    if (computed) {
      setSelectedBranch(computed.chart.menhBranchIndex);
    }
  }, [computed?.chart.effectiveSolar.year, computed?.chart.effectiveSolar.month, computed?.chart.effectiveSolar.day, computed?.chart.hourBranch, computed?.chart.gender]);

  const handleGenerate = (input: ChartInput) => {
    const normalized: ChartInput = {
      ...input,
      name: input.name?.trim() || '',
      viewYear: input.viewYear ?? new Date().getFullYear(),
    };
    setActiveInput(normalized);
    setFormExpanded(false);

    // Lưu lịch sử (loại trùng ngày/giờ/giới tính/tên)
    const sig = `${normalized.name}|${normalized.gender}|${normalized.calendarType}|${normalized.day}|${normalized.month}|${normalized.year}|${normalized.hourBranch}|${normalized.isLeapMonth ? 1 : 0}`;
    const nextHistory: SavedChartRecord[] = [
      { id: `${Date.now()}`, savedAt: Date.now(), input: normalized },
      ...history.filter((rec) => {
        const i = rec.input;
        const rSig = `${i.name?.trim() || ''}|${i.gender}|${i.calendarType}|${i.day}|${i.month}|${i.year}|${i.hourBranch}|${i.isLeapMonth ? 1 : 0}`;
        return rSig !== sig;
      }),
    ].slice(0, MAX_HISTORY);
    setHistory(nextHistory);
    saveHistory(nextHistory);

    // Log thông tin lượt lập lá số qua script có sẵn (/api/lead -> Google Sheets Webhook)
    try {
      const loggedChart = buildChart(normalized);
      const loggedAnalysis = analyzeChart(loggedChart);
      logTuViChartView(normalized, loggedChart, loggedAnalysis);
    } catch {
      // Bỏ qua nếu dữ liệu lỗi hoặc mất mạng
    }

    setTimeout(() => {
      chartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleLoadHistory = (rec: SavedChartRecord) => {
    setFormInput(rec.input);
    setActiveInput(rec.input);
    setFormExpanded(false);
    setTimeout(() => {
      chartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleDeleteHistory = (id: string) => {
    const next = history.filter((r) => r.id !== id);
    setHistory(next);
    saveHistory(next);
  };

  const handleSelectBranchFromTabs = (branch: number) => {
    setSelectedBranch(branch);
    detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleChangeViewYear = (year: number) => {
    if (!activeInput) return;
    const clamped = Math.max(1900, Math.min(2150, year));
    const next = { ...activeInput, viewYear: clamped };
    setActiveInput(next);
    setFormInput((prev) => ({ ...prev, viewYear: clamped }));
  };

  const selectedPalace = computed ? computed.chart.palaces[selectedBranch] : null;
  const selectedAnalysis = computed ? computed.analysis.palaceAnalyses[selectedBranch] : null;

  return (
    <div className="tuvi-root relative min-h-screen overflow-x-clip bg-[#02040a] text-slate-100">
      {/* Nền 3D tối đồng bộ với trang chính (tự chạy trên >=768px) */}
      <Suspense fallback={null}>
        <GlobalAmbient3D darkMode={true} />
      </Suspense>

      {/* Nền dự phòng nhẹ trên màn hình nhỏ (<768px) khi GlobalAmbient3D tắt */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden md:hidden" aria-hidden="true">
        <div
          className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #0ea5e9 0%, transparent 70%)' }}
        />
        <div
          className="absolute -right-24 bottom-12 h-[380px] w-[380px] rounded-full opacity-25 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
        />
      </div>

      {/* Nội dung chính */}
      <div className="relative z-10 mx-auto max-w-6xl px-3 pb-16 pt-8 sm:px-6 sm:pt-12">
        {/* Header tối giản */}
        <header className="mb-8 text-center">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-300/10 px-3.5 py-1 text-[11px] tracking-[0.2em] text-amber-100/85 uppercase backdrop-blur-md">
            <Moon className="h-3 w-3 text-amber-200" />
            Góc Chiêm Nghiệm Riêng Tư
          </div>
          <h1 className="tuvi-title font-serif text-3xl font-semibold tracking-wide text-amber-50 sm:text-4xl">
            Tinh Bàn Tử Vi Đẩu Số
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">
            An sao trực tiếp trên trình duyệt theo chuẩn Nam phái Việt Nam, đối chiếu luận giải từ{' '}
            <span className="italic text-slate-300">Tử Vi Đẩu Số Toàn Thư</span> (biên tập hiện đại).
          </p>
        </header>

        {/* Thanh thu gọn khi đã lập lá số */}
        {computed && !formExpanded && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0b1122]/55 px-4 py-2.5 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-100">
                <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                {computed.chart.name}
              </span>
              <span>
                {computed.chart.effectiveSolar.day}/{computed.chart.effectiveSolar.month}/
                {computed.chart.effectiveSolar.year} DL
              </span>
              <span className="text-slate-500">·</span>
              <span>
                {computed.chart.yearCanChi} · {computed.chart.cucName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setFormExpanded(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200 transition hover:border-amber-200/40 hover:text-amber-100"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Đổi ngày / Lập lá số khác
            </button>
          </div>
        )}

        {/* Form nhập liệu */}
        {(!computed || formExpanded) && (
          <div className="mb-8">
            <InputForm
              value={formInput}
              onChange={setFormInput}
              onSubmit={handleGenerate}
              history={history}
              onLoadHistory={handleLoadHistory}
              onDeleteHistory={handleDeleteHistory}
            />
          </div>
        )}

        {/* Khi chưa lập lá số */}
        {!computed && (
          <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-dashed border-white/15 bg-[#060b18]/55 p-6 text-center backdrop-blur-md">
            <p className="font-serif text-base italic text-amber-100/90">
              “Càn đạo biến hóa, các chính tính mệnh…”
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Nhập ngày giờ sinh bên trên rồi bấm <span className="text-amber-200">Lập lá số</span> để
              xem tinh bàn 12 cung, điểm Tứ Yếu – Thập Dụ – Bát Pháp, cách cục và xuất prompt luận sâu.
            </p>
          </div>
        )}

        {/* Kết quả tinh bàn + Luận giải */}
        {computed && selectedPalace && selectedAnalysis && (
          <div ref={chartRef} className="space-y-6 scroll-mt-6">
            <ChartGrid12
              chart={computed.chart}
              analysis={computed.analysis}
              selectedBranch={selectedBranch}
              onSelectBranch={setSelectedBranch}
            />

            <div ref={detailRef}>
              <PalaceDetailPanel palace={selectedPalace} analysis={selectedAnalysis} />
            </div>

            <ReportTabs
              chart={computed.chart}
              analysis={computed.analysis}
              onSelectBranch={handleSelectBranchFromTabs}
              onChangeViewYear={handleChangeViewYear}
            />
          </div>
        )}

        {/* Footer & Disclaimer */}
        <footer className="mt-12 border-t border-white/5 pt-5 text-center text-[11px] leading-relaxed text-slate-500">
          Nội dung được tổng hợp từ thư tịch cổ mang tính tham khảo văn hóa và tự chiêm nghiệm, không
          thay thế tư vấn y tế, tài chính hay pháp lý. Toàn bộ phép tính thực hiện trên trình duyệt;
          lượt lập lá số được ghi nhận để thống kê và cải thiện trải nghiệm.
        </footer>
      </div>
    </div>
  );
}
