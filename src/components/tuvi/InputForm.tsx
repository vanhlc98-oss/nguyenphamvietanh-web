import React, { useMemo, useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Clock, History, Sparkles, Trash2 } from 'lucide-react';
import { HOUR_LABELS } from '../../tuvi/data/napAm.ts';
import { getLeapMonthOfYear, lunarToSolar, solarToLunar } from '../../tuvi/lunar.ts';
import type {
  ChartInput,
  DaiHanStartRule,
  Gender,
  LeapMonthRule,
  TuHoaSchool,
  ZiHourRule,
} from '../../tuvi/types.ts';
import { GLASS_CARD } from './styles.ts';

export interface SavedChartRecord {
  id: string;
  savedAt: number;
  input: ChartInput;
}

interface InputFormProps {
  value: ChartInput;
  onChange: (next: ChartInput) => void;
  onSubmit: (input: ChartInput) => void;
  history: SavedChartRecord[];
  onLoadHistory: (rec: SavedChartRecord) => void;
  onDeleteHistory: (id: string) => void;
}

function daysInSolarMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

export const InputForm: React.FC<InputFormProps> = ({
  value,
  onChange,
  onSubmit,
  history,
  onLoadHistory,
  onDeleteHistory,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const leapMonthOfYear = useMemo(() => {
    try {
      return getLeapMonthOfYear(value.year);
    } catch {
      return null;
    }
  }, [value.year]);

  const previewDate = useMemo(() => {
    try {
      if (value.day < 1 || value.day > 31 || value.month < 1 || value.month > 12 || value.year < 1850 || value.year > 2150) {
        return null;
      }
      if (value.calendarType === 'solar') {
        const maxSolar = daysInSolarMonth(value.month, value.year);
        if (value.day > maxSolar) {
          return `Tháng ${value.month}/${value.year} Dương lịch chỉ có ${maxSolar} ngày.`;
        }
        const l = solarToLunar(value.day, value.month, value.year);
        return `Âm lịch tương ứng: ${l.day}/${l.month}${l.isLeap ? ' (nhuận)' : ''}/${l.year}`;
      }
      const s = lunarToSolar(value.day, value.month, value.year, Boolean(value.isLeapMonth));
      const checkBack = solarToLunar(s.day, s.month, s.year);
      if (
        checkBack.day !== value.day ||
        checkBack.month !== value.month ||
        checkBack.year !== value.year ||
        checkBack.isLeap !== Boolean(value.isLeapMonth)
      ) {
        return `Tháng ${value.month}${value.isLeapMonth ? ' nhuận' : ''}/${value.year} Âm lịch chỉ có 29 ngày.`;
      }
      return `Dương lịch tương ứng: ${s.day}/${s.month}/${s.year}`;
    } catch (err) {
      return err instanceof Error ? err.message : null;
    }
  }, [value.calendarType, value.day, value.month, value.year, value.isLeapMonth]);

  const updateField = <K extends keyof ChartInput>(key: K, fieldVal: ChartInput[K]) => {
    setError(null);
    onChange({ ...value, [key]: fieldVal });
  };

  const updateOption = (
    patch: Partial<{
      leapMonthRule: LeapMonthRule;
      ziHourRule: ZiHourRule;
      daiHanStart: DaiHanStartRule;
      tuHoaSchool: TuHoaSchool;
    }>
  ) => {
    onChange({
      ...value,
      options: {
        leapMonthRule: 'keep',
        ziHourRule: 'next_day',
        daiHanStart: 'menh',
        tuHoaSchool: 'vn',
        ...value.options,
        ...patch,
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.year < 1850 || value.year > 2150) {
      setError('Vui lòng nhập năm sinh trong khoảng 1850–2150.');
      return;
    }
    if (value.month < 1 || value.month > 12) {
      setError('Tháng sinh chỉ từ 1 đến 12.');
      return;
    }
    if (value.calendarType === 'solar') {
      const maxSolar = daysInSolarMonth(value.month, value.year);
      if (value.day < 1 || value.day > maxSolar) {
        setError(`Tháng ${value.month}/${value.year} Dương lịch chỉ có từ ngày 1 đến ${maxSolar}.`);
        return;
      }
    } else if (value.day < 1 || value.day > 30) {
      setError('Ngày sinh Âm lịch chỉ từ 1 đến 30.');
      return;
    }
    try {
      if (value.calendarType === 'lunar') {
        const s = lunarToSolar(value.day, value.month, value.year, Boolean(value.isLeapMonth));
        const verify = solarToLunar(s.day, s.month, s.year);
        if (
          verify.day !== value.day ||
          verify.month !== value.month ||
          verify.year !== value.year ||
          verify.isLeap !== Boolean(value.isLeapMonth)
        ) {
          setError(
            `Tháng ${value.month}${value.isLeapMonth ? ' nhuận' : ''}/${value.year} Âm lịch chỉ có 29 ngày.`
          );
          return;
        }
      }
      setError(null);
      onSubmit(value);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ngày sinh không hợp lệ.');
    }
  };

  const inputCls =
    'w-full rounded-xl border border-white/10 bg-[#050916]/75 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-amber-300/50 focus:ring-2 focus:ring-amber-300/15';

  const opts = {
    leapMonthRule: value.options?.leapMonthRule ?? 'keep',
    ziHourRule: value.options?.ziHourRule ?? 'next_day',
    daiHanStart: value.options?.daiHanStart ?? 'menh',
    tuHoaSchool: value.options?.tuHoaSchool ?? 'vn',
  };

  return (
    <form onSubmit={handleSubmit} className={`${GLASS_CARD} p-4 sm:p-6`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-amber-200" />
          <h2 className="font-display text-sm font-semibold tracking-wide text-amber-100/95">
            Thông tin lập tinh bàn
          </h2>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setShowHistory((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:border-amber-300/30 hover:text-amber-100"
          >
            <History className="h-3.5 w-3.5" />
            Đã lưu ({history.length})
          </button>
        )}
      </div>

      {showHistory && history.length > 0 && (
        <div className="mb-4 rounded-xl border border-white/10 bg-black/30 p-3">
          <div className="mb-2 text-[11px] uppercase tracking-wider text-slate-400">
            Lịch sử lá số (chỉ lưu trên máy bạn)
          </div>
          <div className="flex flex-wrap gap-2">
            {history.map((rec) => (
              <div
                key={rec.id}
                className="group inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 py-1 pl-3 pr-1.5 text-xs text-slate-200 transition hover:border-amber-300/40"
              >
                <button
                  type="button"
                  onClick={() => {
                    onLoadHistory(rec);
                    setShowHistory(false);
                  }}
                  className="text-left"
                >
                  <span className="font-medium text-amber-100/90">
                    {rec.input.name?.trim() || 'Không tên'}
                  </span>
                  <span className="ml-1.5 text-slate-400">
                    {rec.input.day}/{rec.input.month}/{rec.input.year}
                    {rec.input.calendarType === 'lunar' ? ' ÂL' : ''}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteHistory(rec.id)}
                  aria-label="Xóa lá số"
                  className="rounded-full p-1 text-slate-500 transition hover:bg-rose-500/20 hover:text-rose-200"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <label className="mb-1 block text-xs text-slate-400">Tên / Nhãn (tùy chọn)</label>
          <input
            type="text"
            value={value.name ?? ''}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="VD: Cá nhân, Bạn A..."
            className={inputCls}
          />
        </div>

        <div className="lg:col-span-2">
          <label className="mb-1 block text-xs text-slate-400">Giới tính</label>
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#050916]/75 p-1">
            {(['nam', 'nu'] as Gender[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => updateField('gender', g)}
                className={`rounded-lg py-1.5 text-xs font-medium transition ${
                  value.gender === g
                    ? 'bg-amber-300/20 text-amber-100 shadow-[inset_0_0_0_1px_rgba(252,211,77,0.35)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {g === 'nam' ? 'Nam' : 'Nữ'}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <label className="mb-1 block text-xs text-slate-400">Loại lịch</label>
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#050916]/75 p-1">
            {([
              ['solar', 'Dương'],
              ['lunar', 'Âm'],
            ] as const).map(([ct, label]) => (
              <button
                key={ct}
                type="button"
                onClick={() => updateField('calendarType', ct)}
                className={`rounded-lg py-1.5 text-xs font-medium transition ${
                  value.calendarType === ct
                    ? 'bg-sky-400/20 text-sky-100 shadow-[inset_0_0_0_1px_rgba(125,211,252,0.35)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:col-span-2 lg:col-span-3">
          <div>
            <label className="mb-1 block text-xs text-slate-400">Ngày</label>
            <input
              type="number"
              min={1}
              max={31}
              value={value.day}
              onChange={(e) => updateField('day', Number(e.target.value))}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Tháng</label>
            <input
              type="number"
              min={1}
              max={12}
              value={value.month}
              onChange={(e) => updateField('month', Number(e.target.value))}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Năm</label>
            <input
              type="number"
              min={1850}
              max={2150}
              value={value.year}
              onChange={(e) => updateField('year', Number(e.target.value))}
              className={inputCls}
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <label className="mb-1 block text-xs text-slate-400">Năm xem hạn</label>
          <input
            type="number"
            min={1900}
            max={2150}
            value={value.viewYear ?? new Date().getFullYear()}
            onChange={(e) => updateField('viewYear', Number(e.target.value))}
            className={inputCls}
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-5">
          <label className="mb-1 flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5 text-amber-200/80" />
            Giờ sinh (canh giờ Việt Nam)
          </label>
          <select
            value={value.hourBranch}
            onChange={(e) => updateField('hourBranch', Number(e.target.value))}
            className={inputCls}
          >
            {HOUR_LABELS.map((label, idx) => (
              <option key={label} value={idx} className="bg-[#080d1d] text-slate-100">
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:col-span-4 sm:pb-2">
          {value.hourBranch === 0 && (
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={Boolean(value.isEarlyZi)}
                onChange={(e) => updateField('isEarlyZi', e.target.checked)}
                className="h-3.5 w-3.5 rounded border-white/20 bg-transparent accent-amber-300"
              />
              Sinh 23:00–23:59 (Tý đêm — tính sang ngày kế)
            </label>
          )}
          {value.calendarType === 'lunar' && leapMonthOfYear === value.month && (
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-amber-200">
              <input
                type="checkbox"
                checked={Boolean(value.isLeapMonth)}
                onChange={(e) => updateField('isLeapMonth', e.target.checked)}
                className="h-3.5 w-3.5 rounded border-amber-300/40 bg-transparent accent-amber-300"
              />
              Tháng {value.month} nhuận
            </label>
          )}
        </div>

        <div className="sm:col-span-3">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200/40 bg-gradient-to-r from-amber-300/20 via-amber-200/25 to-indigo-400/20 px-4 py-2.5 text-sm font-semibold text-amber-100 shadow-[0_0_24px_rgba(251,191,36,0.18)] transition hover:border-amber-200/70 hover:from-amber-300/30 hover:to-indigo-400/30"
          >
            <Sparkles className="h-4 w-4 text-amber-200" />
            Lập lá số
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-slate-400">
          {error ? (
            <span className="text-rose-300">{error}</span>
          ) : (
            previewDate && <span>{previewDate}</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowAdvanced((s) => !s)}
          className="inline-flex items-center gap-1 text-slate-400 transition hover:text-amber-100"
        >
          Tùy chọn trường phái
          {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {showAdvanced && (
        <div className="mt-3 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-black/25 p-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-[11px] text-slate-400">Khởi Đại hạn</label>
            <select
              value={opts.daiHanStart}
              onChange={(e) => updateOption({ daiHanStart: e.target.value as DaiHanStartRule })}
              className={`${inputCls} py-1.5 text-xs`}
            >
              <option value="menh" className="bg-[#080d1d]">Chuẩn VN (từ Mệnh)</option>
              <option value="toan_thu" className="bg-[#080d1d]">Toàn Thư (từ Phụ/Huynh)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-400">Hệ phái (Tứ Hóa, Khôi Việt, Hỏa Linh)</label>
            <select
              value={opts.tuHoaSchool}
              onChange={(e) => updateOption({ tuHoaSchool: e.target.value as TuHoaSchool })}
              className={`${inputCls} py-1.5 text-xs`}
            >
              <option value="vn" className="bg-[#080d1d]">Chuẩn Nam phái VN (Tân Biên)</option>
              <option value="toan_thu" className="bg-[#080d1d]">Toàn Thư (Trần Đoàn)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-400">Xử lý tháng nhuận</label>
            <select
              value={opts.leapMonthRule}
              onChange={(e) => updateOption({ leapMonthRule: e.target.value as LeapMonthRule })}
              className={`${inputCls} py-1.5 text-xs`}
            >
              <option value="keep" className="bg-[#080d1d]">Giữ nguyên tháng gốc</option>
              <option value="split" className="bg-[#080d1d]">1–15 tháng cũ, 16–30 tháng sau</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-400">Giờ Tý sớm (23h–24h)</label>
            <select
              value={opts.ziHourRule}
              onChange={(e) => updateOption({ ziHourRule: e.target.value as ZiHourRule })}
              className={`${inputCls} py-1.5 text-xs`}
            >
              <option value="next_day" className="bg-[#080d1d]">Tính sang ngày hôm sau</option>
              <option value="current_day" className="bg-[#080d1d]">Giữ ngày hiện tại</option>
            </select>
          </div>
        </div>
      )}
    </form>
  );
};
