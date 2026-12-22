import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Layers,
  MessageCircle,
  Moon,
  MoreHorizontal,
  PhoneCall,
  Search,
  Send,
  Sun,
} from 'lucide-react';
import { privateProfile } from './data/privateServices';
import { SOFTWARE_CATALOG_META, UnitCategoryId } from './types/publicAssets';
import { submitLead } from './utils/submitLead';

const GlobalAmbient3D = lazy(() => import('./components/GlobalAmbient3D'));

const UNIT_TYPE_OPTIONS: {
  id: UnitCategoryId;
  label: string;
  shortTop: string;
  shortBottom?: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'truong-hoc',
    label: 'Trường học',
    shortTop: 'Trường học',
    icon: <GraduationCap className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'xa-phuong',
    label: 'Phòng ban Xã / Phường',
    shortTop: 'Phòng ban',
    shortBottom: 'Xã / Phường',
    icon: <Building2 className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'phong-ban',
    label: 'Phòng ban Sở / Ban ngành',
    shortTop: 'Phòng ban',
    shortBottom: 'Sở / Ban ngành',
    icon: <Layers className="h-4 w-4 shrink-0" />,
  },
];

const SOFTWARE_QUICK_PICKS = [
  'Tổng kiểm kê TSC',
  'CSDL Sở Tài chính',
  'G Solution',
  'MISA QLTS',
  'Phần mềm khác (...)',
];

const CONCISE_SCOPE_ITEMS = [
  {
    title: 'Chuyển TT 23 → TT 141',
    desc: 'Khớp nhóm tài sản & tỷ lệ hao mòn mới nhất.',
  },
  {
    title: 'Làm đủ cả TSCĐ & CCDC',
    desc: 'Xử lý trọn vẹn mọi nhóm tài sản đơn vị quản lý.',
  },
  {
    title: 'Tăng, giảm & thanh lý',
    desc: 'Nhắn Zalo phát sinh là nhập liệu kịp thời ngay.',
  },
  {
    title: 'Đối chiếu khớp các phần mềm',
    desc: 'Khớp số liệu giữa phần mềm, CSDL Sở & kho bạc.',
  },
  {
    title: 'Soạn sẵn Tờ trình & Kế hoạch',
    desc: 'Đủ biên bản kiểm kê, thanh lý để Kế toán trình ký.',
  },
  {
    title: 'Xuất trọn bộ Báo cáo kỳ',
    desc: 'Tổng kiểm kê & công khai tài sản đúng hạn nộp.',
  },
];

export function AssetInviteApp() {
  const [darkMode, setDarkMode] = useState(false);

  // Form tối giản 5 giây: mặc định Trường học, chỉ SĐT bắt buộc
  const [unitType, setUnitType] = useState<UnitCategoryId>('truong-hoc');
  const [phone, setPhone] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [selectedSoftwares, setSelectedSoftwares] = useState<string[]>([
    'MISA QLTS',
    'Tổng kiểm kê TSC',
  ]);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.body.style.backgroundColor = '#02040a';
    } else {
      root.classList.remove('dark');
      document.body.style.backgroundColor = '#FFFFFF';
    }
  }, [darkMode]);

  const toggleSoftwarePick = (name: string) => {
    setSelectedSoftwares((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const selectedUnitLabel =
    UNIT_TYPE_OPTIONS.find((u) => u.id === unitType)?.label || 'Trường học';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitting(true);
    setError(false);
    try {
      const softwareText =
        selectedSoftwares.length > 0 ? selectedSoftwares.join(', ') : 'Cần tư vấn tổng thể';
      await submitLead({
        name: schoolName.trim() ? `Kế toán ${schoolName.trim()}` : `Kế toán (${selectedUnitLabel})`,
        phone: phone.trim(),
        organization: schoolName.trim() || `${selectedUnitLabel} (Chưa ghi tên cụ thể)`,
        role: selectedUnitLabel,
        interest: `Mời đồng hành trọn gói Tài sản công (TT 23 → TT 141) · ${softwareText}`,
        message: note.trim() || `Phần mềm đang dùng: ${softwareText}`,
        source: 'Link mời Dịch vụ Tài sản công (/moi-tai-san)',
      });
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const softwareShowcase = [
    SOFTWARE_CATALOG_META.tongKiemKe,
    SOFTWARE_CATALOG_META.csdlSo,
    SOFTWARE_CATALOG_META.gSolution,
    SOFTWARE_CATALOG_META.misaQlts,
  ];

  return (
    <div id="top" className="relative min-h-screen bg-transparent text-slate-900 dark:text-slate-100">
      <Suspense fallback={null}>
        <GlobalAmbient3D darkMode={darkMode} />
      </Suspense>

      {/* Top Strip siêu gọn */}
      <div className="relative z-40 border-b border-amber-500/25 bg-amber-50/95 px-3 py-1.5 text-center text-[11px] sm:text-xs font-semibold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
        <span>Đồng hành 1-1 cùng Kế toán đơn vị.</span>{' '}
        <a
          href="/tra-cuu-tai-san/"
          className="ml-1 inline-flex items-center font-extrabold text-[#0F2A4A] underline dark:text-cyan-300"
        >
          Đã có hồ sơ? Tra cứu →
        </a>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#02040a]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <a href="/ke-toan-qlts/" className="flex min-w-0 items-center gap-2">
            <img
              src={privateProfile.portraitUrl}
              alt={privateProfile.name}
              className="h-9 w-9 shrink-0 rounded-full object-cover object-top ring-2 ring-orange-500/70"
            />
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                {privateProfile.name}
              </div>
              <div className="truncate text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                Làm thay Tài sản công · TT 23 → 141
              </div>
            </div>
          </a>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href="/tra-cuu-tai-san/"
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-cyan-500/35 bg-cyan-50 px-2.5 sm:px-3 text-xs font-bold text-[#0F2A4A] dark:bg-cyan-500/15 dark:text-cyan-300"
            >
              <Search className="h-3.5 w-3.5 text-cyan-600" />
              <span className="hidden sm:inline">Tra cứu đơn vị</span>
              <span className="sm:hidden">Tra cứu</span>
            </a>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={privateProfile.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#F97316] px-3 text-xs font-extrabold text-white shadow-sm"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Zalo {privateProfile.phoneDisplay}</span>
              <span className="sm:hidden">Zalo</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO + FORM: Hiểu ngay trong 3 giây trên điện thoại */}
        <section className="mx-auto max-w-6xl px-4 pt-5 pb-6 sm:px-6 sm:pt-9">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left: Pitch siêu ngắn */}
            <div className="space-y-3.5 lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/35 bg-orange-50 px-3 py-1 text-[11px] font-extrabold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                <Award className="h-3.5 w-3.5" />
                <span>Dịch vụ Tài sản công trọn gói · Trường học &amp; Cơ quan</span>
              </div>

              <h1 className="font-display text-2xl font-extrabold leading-[1.18] text-[#0F2A4A] dark:text-white sm:text-4xl">
                Làm Thay 100% Nghiệp Vụ{' '}
                <span className="text-gradient-orange">Tài Sản Công &amp; CCDC</span> — Chuẩn TT 23 Sang 141
              </h1>

              <p className="text-[14px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Chỉ cần có phát sinh thì nhắn Zalo — Việt Anh tự vào phần mềm xử lý từ{' '}
                <strong>tăng/giảm, tính hao mòn TT 141, tờ trình đến báo cáo nộp kỳ</strong>.
              </p>

              {/* 3 Pill gạch đầu dòng 1 hàng cực gọn */}
              <div className="flex flex-wrap gap-2 pt-0.5 text-[11px] sm:text-xs font-bold">
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                  ✓ Khớp TT 23 → TT 141
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/15 dark:text-cyan-300">
                  ✓ Đủ TSCĐ &amp; CCDC
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-orange-800 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-300">
                  ✓ Tặng Link ghim Zalo riêng
                </span>
              </div>

              <div className="hidden sm:flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="#phan-mem"
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-[#0F2A4A] hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  4 phần mềm hỗ trợ + ...
                </a>
                <a
                  href="/tra-cuu-tai-san/?donvi=mau-demo-2027"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-50 px-4 text-xs font-extrabold text-cyan-800 hover:bg-cyan-100 dark:bg-cyan-500/20 dark:text-cyan-300"
                >
                  Xem thử trang theo dõi mẫu →
                </a>
              </div>
            </div>

            {/* Right: Form tối giản 5 giây */}
            <div
              id="dang-ky"
              className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-6 lg:col-span-5"
            >
              {submitted ? (
                <div className="py-5 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-500" />
                  <h2 className="font-display text-lg font-extrabold text-[#0F2A4A] dark:text-white">
                    Đã gửi SĐT thành công!
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Việt Anh sẽ nhắn Zalo hoặc gọi lại số <strong className="text-orange-600">{phone}</strong> ({selectedUnitLabel}) ngay để trao đổi chi tiết.
                  </p>
                  <div className="pt-1 flex flex-wrap justify-center gap-2">
                    <a
                      href={privateProfile.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#F97316] px-4 text-xs font-extrabold text-white"
                    >
                      <MessageCircle className="h-4 w-4" /> Nhắn Zalo luôn
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setPhone('');
                        setSchoolName('');
                      }}
                      className="inline-flex min-h-[42px] items-center rounded-xl border border-slate-300 px-3.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      Gửi số khác
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-orange-600 dark:text-orange-400">
                      <PhoneCall className="h-3 w-3" /> Để lại SĐT · Việt Anh gọi lại ngay
                    </div>
                    <h2 className="mt-0.5 font-display text-lg font-extrabold text-[#0F2A4A] dark:text-white">
                      Đăng ký nhận hỗ trợ trọn gói
                    </h2>
                  </div>

                  {/* Chọn loại đơn vị — Trường học mặc định */}
                  <div className="grid grid-cols-3 gap-1.5">
                    {UNIT_TYPE_OPTIONS.map((opt) => {
                      const active = unitType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setUnitType(opt.id)}
                          className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-1.5 text-center text-[11px] font-extrabold leading-[1.2] transition ${
                            active
                              ? 'border-[#0F2A4A] bg-[#0F2A4A] text-white shadow-sm dark:border-cyan-400 dark:bg-cyan-500 dark:text-slate-950'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          {opt.icon}
                          <span>
                            {opt.shortTop}
                            {opt.shortBottom && (
                              <>
                                <br />
                                {opt.shortBottom}
                              </>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* SĐT bắt buộc */}
                  <div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Nhập Số điện thoại / Zalo của bạn *"
                      className="min-h-[46px] w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 text-sm font-bold text-slate-900 placeholder:font-normal focus:border-[#F97316] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  {/* Tên trường không bắt buộc */}
                  <div>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder={`Tên ${selectedUnitLabel} (Không bắt buộc — điền hoặc bỏ qua)`}
                      className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs sm:text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  {/* Tùy chọn mở rộng thu gọn để giữ form siêu gọn trên Mobile */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowMoreFields((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-700 hover:underline dark:text-cyan-400"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${showMoreFields ? 'rotate-180' : ''}`}
                      />
                      {showMoreFields
                        ? 'Thu gọn tùy chọn'
                        : 'Chọn nhanh phần mềm / ghi chú (không bắt buộc)'}
                    </button>

                    {showMoreFields && (
                      <div className="mt-2.5 space-y-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/70">
                        <div className="flex flex-wrap gap-1.5">
                          {SOFTWARE_QUICK_PICKS.map((sw) => {
                            const active = selectedSoftwares.includes(sw);
                            return (
                              <button
                                key={sw}
                                type="button"
                                onClick={() => toggleSoftwarePick(sw)}
                                className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                                  active
                                    ? 'border-orange-500 bg-orange-50 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300'
                                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                                }`}
                              >
                                {active ? '✓ ' : '+ '}
                                {sw}
                              </button>
                            );
                          })}
                        </div>
                        <input
                          type="text"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Ghi chú thêm (VD: Rà soát TT 23 → 141...)"
                          className="min-h-[38px] w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        />
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="rounded-xl border border-amber-300 bg-amber-50 p-2 text-xs text-amber-800">
                      Chưa gửi được, bạn nhắn thẳng Zalo <strong>{privateProfile.phoneDisplay}</strong> nhé.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Đang gửi...' : 'Gửi SĐT — Việt Anh gọi lại ngay'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* SECTION: 4 PHẦN MỀM + ... (Lưới 2x2 cực gọn trên Mobile) */}
        <section id="phan-mem" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#0F2A4A] dark:text-white sm:text-2xl">
                Làm chuẩn trên 4 phần mềm &amp; các hệ thống khác...
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {softwareShowcase.map((sw) => (
              <div
                key={sw.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-sm dark:border-slate-800 dark:bg-slate-900/95"
              >
                <div className="flex h-16 sm:h-24 items-center justify-center overflow-hidden border-b border-slate-100 bg-[#0F2A4A]/5 p-1.5 dark:border-slate-800 dark:bg-slate-950">
                  <img
                    src={sw.banner}
                    alt={sw.bannerAlt}
                    className="max-h-full w-full rounded-lg object-contain"
                  />
                </div>
                <div className="p-2.5 sm:p-3.5">
                  <h3 className="font-display text-xs sm:text-sm font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                    {sw.shortName}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {sw.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Open "..." Strip */}
          <div className="mt-2.5 flex items-center justify-between gap-2.5 rounded-2xl border border-dashed border-cyan-500/50 bg-cyan-50/70 px-3.5 py-2.5 dark:bg-cyan-950/30">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2A4A] text-white dark:bg-cyan-500 dark:text-slate-950">
                <MoreHorizontal className="h-4 w-4" />
              </span>
              <p className="text-xs sm:text-sm font-bold text-[#0F2A4A] dark:text-white">
                ...Và hỗ trợ cả các phần mềm Tài sản / Kế toán khác theo đặc thù từng đơn vị.
              </p>
            </div>
            <a
              href="#dang-ky"
              className="hidden sm:inline-flex shrink-0 items-center rounded-lg bg-[#0F2A4A] px-3 py-1.5 text-xs font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950"
            >
              Để lại SĐT →
            </a>
          </div>
        </section>

        {/* SECTION: 6 VIỆC LÀM THAY (Gọn 1 dòng mỗi ý) */}
        <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 sm:p-6">
            <h2 className="font-display text-base font-extrabold text-[#0F2A4A] dark:text-white sm:text-xl mb-3">
              Việt Anh làm hết các phần việc cho đơn vị:
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {CONCISE_SCOPE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div className="text-xs leading-snug">
                    <div className="font-extrabold text-[#0F2A4A] dark:text-white">{item.title}</div>
                    <div className="text-slate-600 dark:text-slate-300 mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: LINK RIÊNG GHIM ZALO (1 thẻ gọn) */}
        <section className="mx-auto max-w-6xl px-4 pt-3 pb-10 sm:px-6">
          <div className="flex flex-col gap-3 rounded-3xl bg-gradient-to-r from-[#0F2A4A] to-[#0E7490] p-4 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-300">
                Đơn vị Việt Anh hỗ trợ 2027 · Ghim ngay Zalo
              </div>
              <h2 className="font-display text-base font-extrabold sm:text-xl">
                Tặng kèm 1 Link Tra Cứu Riêng cho từng Kế toán
              </h2>
              <p className="text-xs text-cyan-100">
                Bấm mở xem ngay tài khoản, số lượng tài sản &amp; nhật ký công việc Việt Anh làm mỗi ngày.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="/tra-cuu-tai-san/?donvi=mau-demo-2027"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#F97316] px-4 text-xs font-extrabold text-white shadow-md hover:bg-orange-600"
              >
                Xem thử Link mẫu <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/tra-cuu-tai-san/"
                className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-white/25 bg-white/10 px-3.5 text-xs font-bold text-white hover:bg-white/20"
              >
                Tra cứu SĐT
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-200 bg-slate-50 px-4 py-5 sm:pb-6 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#040814] dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span>
            <strong>{privateProfile.name}</strong> · Zalo {privateProfile.phoneDisplay}
          </span>
          <a href="/ke-toan-qlts/" className="inline-flex items-center gap-1 font-bold text-[#0F2A4A] dark:text-cyan-400">
            <ArrowLeft className="h-3.5 w-3.5" /> Trang Chi tiết Kế toán QLTS
          </a>
        </div>
      </footer>

      {/* Sticky CTA (Desktop) — trên Mobile đã có Header Zalo ghim sẵn để không che nút Gửi form */}
      <div className="hidden sm:flex fixed bottom-5 right-5 z-40 items-center justify-end gap-2 pointer-events-none">
        <a
          href="#dang-ky"
          className="pointer-events-auto inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-full border border-slate-200 bg-white/95 px-3.5 text-[11px] font-bold text-slate-800 shadow-lg backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95 dark:text-white"
        >
          Nhập SĐT ngay
        </a>
        <a
          href={privateProfile.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#F97316] px-3.5 text-[11px] font-extrabold text-white shadow-lg shadow-orange-500/30 hover:bg-orange-600"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          Zalo {privateProfile.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

export default AssetInviteApp;
