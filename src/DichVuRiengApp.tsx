import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  MessageCircle,
  PhoneCall,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ShieldAlert,
  Mic,
  Calculator,
  Bot,
  Globe,
  FileCheck2,
  LayoutDashboard,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Send,
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  Lock,
  Sparkles,
  Maximize2,
  Play,
  Square,
} from 'lucide-react';
import {
  privateProfile,
  privateServices,
  privateSampleLessons,
  scopeBoundaries,
  privateWorkflow,
  privateFaqItems,
  PrivateSampleLesson,
} from './data/privateServices';
import { TiltCard } from './components/TiltCard';
import { submitLead } from './utils/submitLead';

const GlobalAmbient3D = lazy(() => import('./components/GlobalAmbient3D'));

const serviceLabelMap: Record<string, string> = {
  'hoc-lieu-a-z':
    'Hỗ trợ làm bài giảng Học liệu số A–Z (AI nhân bản giọng nói, SCORM/Web)',
  'ke-toan-qlts':
    'Hỗ trợ Kế toán: MISA QLTS, MISA Mimosa, Toàn Cầu, QLTS địa phương, Thông tư 141',
  'tu-van-goi-ai': 'Tư vấn chọn công cụ & hỗ trợ các gói AI phục vụ công việc',
  'thiet-ke-web-app-quan-ly':
    'Thiết kế Landing Page, tư vấn tên miền (Domain) & ứng dụng / hệ thống quản lý công việc, hàng hóa, đơn hàng',
};

export function DichVuRiengApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [fullscreenLesson, setFullscreenLesson] = useState<PrivateSampleLesson | null>(null);

  // Form liên hệ riêng cho các dịch vụ cá nhân (gắn nhãn nguồn riêng biệt)
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadUnit, setLeadUnit] = useState('');
  const [leadService, setLeadService] = useState(
    'Hỗ trợ làm bài giảng Học liệu số A–Z (AI nhân bản giọng nói, SCORM/Web)'
  );
  const [leadMessage, setLeadMessage] = useState('');
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [leadError, setLeadError] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;
    setLeadSubmitting(true);
    setLeadError(false);
    try {
      await submitLead({
        name: leadName,
        phone: leadPhone,
        organization: leadUnit,
        role: leadService.includes('Kế toán')
          ? 'Kế toán'
          : leadService.includes('gói AI')
            ? 'Người học / Cần tư vấn AI'
            : leadService.includes('Landing Page') || leadService.includes('quản lý')
              ? 'Khách hàng Web / App Quản lý'
              : 'Giáo viên',
        interest: leadService,
        message: leadMessage,
        source: 'Trang Dịch vụ Cá nhân (/dich-vu-rieng)',
      });
      setLeadSuccess(true);
    } catch {
      setLeadError(true);
    } finally {
      setLeadSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `[Dịch vụ Cá nhân] ${leadName} - ${leadPhone}`
  );
  const mailtoBody = encodeURIComponent(
    `Chào Việt Anh,\n\nMình muốn trao đổi về dịch vụ cá nhân:\n- Họ tên: ${leadName}\n- SĐT/Zalo: ${leadPhone}\n- Đơn vị: ${leadUnit || 'Chưa ghi rõ'}\n- Dịch vụ cần hỗ trợ: ${leadService}\n- Nội dung chi tiết: ${leadMessage || 'Không có'}`
  );

  return (
    <div className="relative min-h-screen bg-transparent text-slate-900 dark:text-slate-100">
      <Suspense fallback={null}>
        <GlobalAmbient3D darkMode={darkMode} />
      </Suspense>

      {/* Top Disclaimer Bar */}
      <div className="relative z-40 border-b border-amber-500/30 bg-amber-50/90 dark:bg-amber-950/50 px-4 py-2 text-center text-xs font-semibold text-amber-900 dark:text-amber-200 backdrop-blur-md">
        <span>{privateProfile.disclaimerBanner}</span>{' '}
        <a
          href="/"
          className="ml-1 inline-flex items-center gap-1 underline font-bold text-[#0F2A4A] dark:text-cyan-300"
        >
          ← Quay về Trang chính Hệ sinh thái Hương Việt
        </a>
      </div>

      {/* Header riêng */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#02040a]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <img
              src={privateProfile.portraitUrl}
              alt={privateProfile.name}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover object-top ring-2 ring-orange-500/70 shrink-0"
            />
            <div className="whitespace-nowrap">
              <div className="font-display text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white">
                {privateProfile.name}
              </div>
              <div className="text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                Dịch vụ Cá nhân theo Đầu việc
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-[13px] xl:text-sm font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
            <a href="#dich-vu" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
              4 Dịch vụ riêng
            </a>
            <a href="#bai-giang-mau" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
              Bài giảng mẫu
            </a>
            <a href="#pham-vi-bao-mat" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
              Phạm vi &amp; Bảo mật
            </a>
            <a href="#quy-trinh" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
              Quy trình &amp; Phí
            </a>
            <a href="#faq" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
              FAQ
            </a>
            <a href="/" className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-400 hover:underline">
              <ArrowLeft className="h-3.5 w-3.5" /> Trang chính Hương Việt
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-2 text-slate-700 dark:text-slate-300 hover:border-cyan-500 transition"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
            </button>

            <a
              href={privateProfile.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-2 text-xs xl:text-sm font-bold text-white shadow-md hover:from-orange-600 hover:to-amber-600 transition"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Zalo {privateProfile.phoneDisplay}</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Mở menu"
              className="lg:hidden rounded-xl border border-slate-200 dark:border-slate-800 p-2 bg-white dark:bg-slate-900"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090F1E] px-4 py-3 space-y-1.5 text-sm font-semibold">
            <a href="#dich-vu" onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2">
              1. 4 Dịch vụ: Học liệu A–Z, Kế toán, Gói AI &amp; Web/App Quản lý
            </a>
            <a href="#bai-giang-mau" onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2">
              2. Sản phẩm bài giảng mẫu thực tế
            </a>
            <a href="#pham-vi-bao-mat" onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2">
              3. Phạm vi Làm / Không Làm &amp; Bảo mật
            </a>
            <a href="#quy-trinh" onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2">
              4. Quy trình 4 bước &amp; Cách tính phí
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2">
              5. Câu hỏi thường gặp (FAQ)
            </a>
            <a href="#lien-he" onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2">
              6. Đặt lịch hỗ trợ ngay
            </a>
            <a href="/" className="block rounded-lg px-3 py-2 text-cyan-700 dark:text-cyan-400">
              ← Quay về Trang chính (Hương Việt)
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION CÁ NHÂN */}
      <section id="top" className="relative z-10 pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-slate-200/60 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-50 dark:bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-700 dark:text-orange-300">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>Dịch vụ Cá nhân Độc lập • Thỏa thuận Theo Đầu việc</span>
              </div>

              <h1 className="text-[26px] sm:text-4xl lg:text-[40px] font-extrabold tracking-tight leading-[1.24] text-[#0F2A4A] dark:text-white text-balance">
                {privateProfile.heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {privateProfile.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#lien-he"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-orange-500/25 hover:from-orange-600 hover:to-amber-600 transition whitespace-nowrap"
                >
                  <span>Đặt lịch &amp; Trao đổi đầu việc</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={privateProfile.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#0F2A4A]/20 dark:border-cyan-500/60 bg-white/85 dark:bg-[#090F1E]/80 px-6 py-3.5 text-sm sm:text-base font-bold text-[#0F2A4A] dark:text-cyan-300 hover:border-cyan-600 transition whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span>Nhắn Zalo {privateProfile.zaloName} ({privateProfile.phoneDisplay})</span>
                </a>
              </div>
            </div>

            {/* Thẻ ảnh chân dung cá nhân (không logo công ty) */}
            <div className="lg:col-span-5 flex justify-center">
              <TiltCard className="w-full max-w-[350px] rounded-3xl border border-slate-200 dark:border-white/15 bg-white/85 dark:bg-[#090F1E]/80 backdrop-blur-md p-3.5 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700/80">
                  <img
                    src={privateProfile.portraitUrl}
                    alt={privateProfile.name}
                    className="h-72 sm:h-80 w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-2.5 py-0.5 text-[11px] font-bold">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>Dịch vụ Cá nhân Độc lập</span>
                    </div>
                    <div className="mt-1 text-lg font-extrabold">{privateProfile.name}</div>
                    <div className="text-xs text-slate-200">
                      Học liệu A–Z • Kế toán QLTS (TT{'\u00A0'}141) • Gói AI • Thiết kế Web &amp; Hệ thống Quản lý
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* BỐN KHỐI DỊCH VỤ CÁ NHÂN (Lưới 2x2 trực quan có Visual Header 16:9) */}
      <section id="dich-vu" className="relative z-10 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              01 • BỐN DỊCH VỤ CÁ NHÂN THEO ĐẦU VIỆC
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white leading-tight text-balance">
              Hỗ Trợ Giáo Viên, Kế Toán, Tư Vấn AI &amp; Thiết Kế Web / Hệ Thống Quản Lý
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {privateServices.map((srv, idx) => (
              <TiltCard
                key={srv.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#090F1E]/85 backdrop-blur-md shadow-[0_14px_34px_-12px_rgba(15,23,42,0.14)] hover:shadow-[0_22px_46px_-14px_rgba(15,23,42,0.22)] transition-shadow"
              >
                <div>
                  {/* Visual Header 16:9 (180px-200px) + Floating UI Badges */}
                  <div className="relative aspect-[16/9] h-[185px] sm:h-[200px] w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                    <img
                      src={srv.visualImage}
                      alt={srv.visualAlt}
                      width={1120}
                      height={625}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/65 via-[#0F172A]/10 to-transparent" />

                    {/* Huy hiệu nổi góc trên phải */}
                    <div
                      className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold shadow-md backdrop-blur-md ${
                        idx === 1
                          ? 'bg-[#F97316] text-white'
                          : 'bg-[#0F172A]/90 text-white ring-1 ring-white/20'
                      }`}
                    >
                      {idx === 0 && <Sparkles className="h-3 w-3 text-cyan-300" />}
                      {idx === 1 && <FileCheck2 className="h-3 w-3 text-white" />}
                      {idx === 2 && <Bot className="h-3 w-3 text-cyan-300" />}
                      {idx === 3 && <LayoutDashboard className="h-3 w-3 text-cyan-300" />}
                      <span>{srv.floatingPrimaryBadge}</span>
                    </div>

                    {/* Thẻ nổi góc dưới trái (sóng âm AI cho thẻ 1, badge đặc trưng cho các thẻ khác) */}
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-xl bg-white/95 dark:bg-[#0F172A]/90 px-3 py-1.5 text-xs font-bold text-[#0F172A] dark:text-white shadow-lg ring-1 ring-slate-900/10 backdrop-blur-md">
                      {idx === 0 ? (
                        <>
                          <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
                            <span className="w-[2.5px] h-1.5 rounded-full bg-cyan-500" />
                            <span className="w-[2.5px] h-3.5 rounded-full bg-[#F97316]" />
                            <span className="w-[2.5px] h-2.5 rounded-full bg-cyan-600" />
                            <span className="w-[2.5px] h-3 rounded-full bg-sky-500" />
                            <span className="w-[2.5px] h-1.5 rounded-full bg-cyan-500" />
                          </span>
                          <span>{srv.floatingSecondaryBadge}</span>
                        </>
                      ) : idx === 1 ? (
                        <>
                          <Calculator className="h-3.5 w-3.5 text-[#F97316]" />
                          <span>{srv.floatingSecondaryBadge}</span>
                        </>
                      ) : idx === 2 ? (
                        <>
                          <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{srv.floatingSecondaryBadge}</span>
                        </>
                      ) : (
                        <>
                          <Globe className="h-3.5 w-3.5 text-cyan-600" />
                          <span>{srv.floatingSecondaryBadge}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Nội dung cô đọng, in đậm từ khóa đầu câu */}
                  <div className="p-5 sm:p-6 pb-0">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        idx === 0
                          ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                          : idx === 1
                            ? 'bg-orange-500/15 text-orange-700 dark:text-orange-300'
                            : idx === 2
                              ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                              : 'bg-sky-500/15 text-sky-800 dark:text-sky-300'
                      }`}
                    >
                      {idx === 0 ? (
                        <Mic className="h-3.5 w-3.5" />
                      ) : idx === 1 ? (
                        <Calculator className="h-3.5 w-3.5" />
                      ) : idx === 2 ? (
                        <Bot className="h-3.5 w-3.5" />
                      ) : (
                        <Globe className="h-3.5 w-3.5" />
                      )}
                      <span>{srv.badge}</span>
                    </span>

                    <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white leading-snug">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {srv.description}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {srv.deliverables.map((d, j) => (
                        <li key={j} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-bold text-[#0F172A] dark:text-white">
                              {d.lead}:
                            </strong>{' '}
                            {d.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 p-5 sm:p-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="rounded-xl bg-slate-50/90 dark:bg-slate-900/70 px-3.5 py-2.5 text-xs space-y-1 text-slate-600 dark:text-slate-300">
                    <div>
                      <strong className="text-[#0F172A] dark:text-white">Đối tượng:</strong>{' '}
                      {srv.targetGroup}
                    </div>
                    <div>
                      <strong className="text-[#0F172A] dark:text-white">Cách tính phí:</strong>{' '}
                      {srv.pricingModel}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={srv.detailUrl}
                      className="flex-1 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#0F2A4A] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950 transition whitespace-nowrap"
                    >
                      <span>Xem trang chi tiết</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href={`${privateProfile.zaloUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-500/20 hover:bg-orange-600 transition whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Nhắn Zalo</span>
                    </a>
                    <a
                      href="#lien-he"
                      onClick={() => setLeadService(serviceLabelMap[srv.id] || srv.title)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-cyan-600/40 bg-cyan-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-600 hover:text-white transition whitespace-nowrap"
                    >
                      <span>Gửi form</span>
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SẢN PHẨM BÀI GIẢNG MẪU THỰC TẾ (Thumbnail thật + Gradient + Nút trải nghiệm nổi bật) */}
      <section
        id="bai-giang-mau"
        className="relative z-10 py-14 sm:py-18 border-t border-slate-200/60 dark:border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              <Play className="h-3.5 w-3.5 fill-current" /> SẢN PHẨM THỰC TẾ DỊCH VỤ HỌC LIỆU A–Z
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white leading-tight text-balance">
              Trải Nghiệm Trực Tiếp Bài Giảng Mẫu Đã Hoàn Thiện
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Bấm trực tiếp vào ảnh giao diện thật bên dưới để chạy thử bài giảng tương tác (có âm thanh &amp; trò chơi) ngay trên máy tính hoặc điện thoại.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
            {privateSampleLessons.map((lesson) => {
              const isPlaying = activeLessonId === lesson.id;
              return (
                <div
                  key={lesson.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#090F1E]/85 shadow-[0_16px_38px_-12px_rgba(15,23,42,0.16)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 px-5 py-3.5">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-white">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{lesson.subject}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {isPlaying && (
                        <button
                          type="button"
                          onClick={() => setActiveLessonId(null)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs sm:text-sm font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300"
                        >
                          <Square className="h-3.5 w-3.5 fill-current" /> Dừng xem
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLessonId(null);
                          setFullscreenLesson(lesson);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Maximize2 className="h-3.5 w-3.5" /> Toàn màn hình
                      </button>
                    </div>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    {isPlaying ? (
                      <iframe
                        src={lesson.demoUrl}
                        title={lesson.title}
                        allow="fullscreen; autoplay"
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <div className="relative h-full w-full">
                        <img
                          src={lesson.thumbnailUrl}
                          alt={lesson.thumbnailAlt}
                          width={1007}
                          height={569}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        {/* Lớp phủ gradient nhẹ phía dưới giữ trọn ảnh bìa sắc nét ở trên, làm nổi nút trải nghiệm */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/15 to-transparent" />

                        {/* Nhãn góc trên trái */}
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] sm:text-xs font-bold text-white shadow-md ring-1 ring-white/20 backdrop-blur-md">
                          <span className="h-2 w-2 rounded-full bg-cyan-400" />
                          <span>{lesson.tagLabel}</span>
                        </div>

                        {/* Nút mở trải nghiệm nổi bật ở chân thẻ */}
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-3.5 sm:p-5 text-white">
                          <div className="hidden sm:block text-xs sm:text-sm font-semibold text-slate-100 drop-shadow">
                            Chạy trực tiếp trên trình duyệt • Có giọng đọc &amp; tương tác
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveLessonId(lesson.id)}
                            className="w-full sm:w-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-600/35 hover:bg-orange-600 transition whitespace-nowrap"
                          >
                            <Play className="h-4 w-4 fill-current" />
                            <span>{lesson.ctaLabel}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHẠM VI LÀM / KHÔNG LÀM & BẢO MẬT DỮ LIỆU (3 thẻ quy tắc trực quan) */}
      <section
        id="pham-vi-bao-mat"
        className="relative z-10 py-14 sm:py-18 bg-slate-50/45 dark:bg-transparent border-y border-slate-200/60 dark:border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F97316] dark:text-orange-400">
              02 • MINH BẠCH TRÁCH NHIỆM &amp; AN TOÀN THÔNG TIN
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white leading-tight text-balance">
              Phạm Vi Làm / Không Làm &amp; Cam Kết Bảo Mật Dữ Liệu
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cột 1: Phạm Vi Nhận Hỗ Trợ (Xanh ngọc / xanh dương nhạt + Khiên dấu kiểm) */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-emerald-200/90 dark:border-emerald-500/30 bg-white/95 dark:bg-[#090F1E]/85 shadow-lg">
              <div className="flex items-center gap-3.5 border-b border-emerald-100 dark:border-emerald-500/20 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-cyan-50/80 dark:from-emerald-950/60 dark:to-cyan-950/40 px-6 py-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-600/25">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-emerald-900 dark:text-emerald-300">
                    Phạm Vi Nhận Hỗ Trợ
                  </h3>
                  <p className="text-xs font-medium text-emerald-700/90 dark:text-emerald-400/80">
                    Đầu việc nhận làm rõ ràng, đúng hẹn
                  </p>
                </div>
              </div>
              <ul className="flex-1 p-6 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {scopeBoundaries.willDo.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                    <span>
                      <strong className="font-bold text-[#0F172A] dark:text-white">
                        {item.lead}:
                      </strong>{' '}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cột 2: Việc Không Thực Hiện (Cam hổ phách / đỏ nhạt + Icon cảnh báo/từ chối) */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-amber-200/90 dark:border-rose-500/30 bg-white/95 dark:bg-[#090F1E]/85 shadow-lg">
              <div className="flex items-center gap-3.5 border-b border-amber-100 dark:border-rose-500/20 bg-gradient-to-r from-amber-50 via-orange-50/80 to-rose-50/80 dark:from-amber-950/50 dark:to-rose-950/40 px-6 py-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-md shadow-rose-600/25">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-rose-900 dark:text-rose-300">
                    Việc Không Thực Hiện
                  </h3>
                  <p className="text-xs font-medium text-amber-800/90 dark:text-amber-300/80">
                    Ranh giới pháp lý minh bạch từ đầu
                  </p>
                </div>
              </div>
              <ul className="flex-1 p-6 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {scopeBoundaries.willNotDo.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1" />
                    <span>
                      <strong className="font-bold text-[#0F172A] dark:text-white">
                        {item.lead}:
                      </strong>{' '}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cột 3: Cam Kết Bảo Mật Dữ Liệu (Xanh navy / xanh dương + Ổ khóa bảo mật) */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-sky-200/90 dark:border-cyan-500/30 bg-white/95 dark:bg-[#090F1E]/85 shadow-lg">
              <div className="flex items-center gap-3.5 border-b border-sky-100 dark:border-cyan-500/20 bg-gradient-to-r from-slate-100 via-blue-50/80 to-sky-50/90 dark:from-slate-800/80 dark:to-sky-950/50 px-6 py-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] dark:bg-cyan-600 text-white shadow-md shadow-slate-900/25">
                  <Lock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-cyan-300">
                    Cam Kết Bảo Mật Dữ Liệu
                  </h3>
                  <p className="text-xs font-medium text-sky-800/90 dark:text-sky-300/80">
                    An toàn tuyệt đối cho mọi hồ sơ
                  </p>
                </div>
              </div>
              <ul className="flex-1 p-6 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {scopeBoundaries.securityCommitments.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Lock className="h-4 w-4 text-cyan-700 dark:text-cyan-400 shrink-0 mt-1" />
                    <span>
                      <strong className="font-bold text-[#0F172A] dark:text-white">
                        {item.lead}:
                      </strong>{' '}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* QUY TRÌNH 4 BƯỚC & CÁCH TÍNH PHÍ */}
      <section id="quy-trinh" className="relative z-10 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              03 • QUY TRÌNH HỖ TRỢ &amp; THỎA THUẬN PHÍ CÔNG
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white leading-tight text-balance">
              Quy Trình 4 Bước Minh Bạch Theo Đầu Việc
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {privateWorkflow.map((wf, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#090F1E]/75 backdrop-blur-md p-5 shadow-md"
              >
                <div className="text-xs font-extrabold text-orange-600 dark:text-orange-400">
                  {wf.step}
                </div>
                <div className="mt-1 text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  {wf.title}
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {wf.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ RIÊNG */}
      <section
        id="faq"
        className="relative z-10 py-14 sm:py-18 bg-slate-50/35 dark:bg-transparent border-t border-slate-200/60 dark:border-white/10"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              04 • CÂU HỎI THƯỜNG GẶP
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white leading-tight">
              Giải Đáp Về Dịch Vụ Cá Nhân &amp; Bảo Mật
            </h2>
          </div>

          <div className="space-y-3">
            {privateFaqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#090F1E]/75 backdrop-blur-md overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-orange-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM LIÊN HỆ RIÊNG */}
      <section id="lien-he" className="relative z-10 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#090F1E]/80 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                  Đặt Lịch Hỗ Trợ Dịch Vụ Cá Nhân
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Mục này gắn nhãn riêng biệt khỏi hệ thống công ty để theo dõi và bảo mật thông tin trực tiếp.
                </p>
              </div>
              <a
                href={privateProfile.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-cyan-700 shrink-0 whitespace-nowrap"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Zalo {privateProfile.zaloName}: {privateProfile.phoneDisplay}</span>
              </a>
            </div>

            {!leadSuccess ? (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Họ và tên *</label>
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Nhập họ tên của bạn..."
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Số điện thoại / Zalo *</label>
                    <input
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="Ví dụ: 0364xxxxxx"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Đơn vị / Trường học / Cửa hàng</label>
                    <input
                      type="text"
                      value={leadUnit}
                      onChange={(e) => setLeadUnit(e.target.value)}
                      placeholder="Tên trường, đơn vị hoặc cửa hàng (nếu có)..."
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Dịch vụ cá nhân cần hỗ trợ</label>
                    <select
                      value={leadService}
                      onChange={(e) => setLeadService(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
                    >
                      <option value="Hỗ trợ làm bài giảng Học liệu số A–Z (AI nhân bản giọng nói, SCORM/Web)">
                        Hỗ trợ làm bài giảng Học liệu số A–Z (AI nhân bản giọng nói, SCORM/Web)
                      </option>
                      <option value="Hỗ trợ Kế toán: MISA QLTS, MISA Mimosa, Toàn Cầu, QLTS địa phương, Thông tư 141">
                        Hỗ trợ Kế toán: MISA QLTS, MISA Mimosa, Toàn Cầu, QLTS địa phương, Thông tư 141
                      </option>
                      <option value="Tư vấn chọn công cụ & hỗ trợ các gói AI phục vụ công việc">
                        Tư vấn chọn công cụ &amp; hỗ trợ các gói AI phục vụ công việc
                      </option>
                      <option value="Thiết kế Landing Page, tư vấn tên miền (Domain) & ứng dụng / hệ thống quản lý công việc, hàng hóa, đơn hàng">
                        Thiết kế Landing Page, tư vấn tên miền (Domain) &amp; ứng dụng / hệ thống quản lý công việc, hàng hóa, đơn hàng
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1.5">Mô tả đầu việc cần hỗ trợ</label>
                  <textarea
                    rows={3}
                    value={leadMessage}
                    onChange={(e) => setLeadMessage(e.target.value)}
                    placeholder="Ví dụ: Số lượng slide bài giảng / Phần mềm QLTS / Gói AI / Yêu cầu thiết kế Landing Page, tên miền, ứng dụng quản lý công việc, hàng hóa, đơn hàng..."
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={leadSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-xl hover:from-orange-600 hover:to-amber-600 transition disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{leadSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu hỗ trợ cá nhân'}</span>
                </button>
                {leadError && (
                  <p className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                    Chưa gửi được yêu cầu. Bạn vui lòng nhắn trực tiếp qua Zalo {privateProfile.phoneDisplay} giúp mình nhé.
                  </p>
                )}
              </form>
            ) : (
              <div className="mt-5 rounded-2xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/10 p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-10 w-10 text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="text-base font-extrabold">Đã ghi nhận yêu cầu dịch vụ cá nhân!</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Việt Anh sẽ liên hệ qua Zalo/SĐT <strong>{leadPhone}</strong> để trao đổi đầu việc cụ thể.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={privateProfile.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2.5 text-xs font-bold text-white"
                  >
                    <MessageCircle className="h-4 w-4" /> Nhắn Zalo {privateProfile.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${privateProfile.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-white"
                  >
                    <Mail className="h-4 w-4" /> Gửi Email {privateProfile.email}
                  </a>
                  <button
                    onClick={() => setLeadSuccess(false)}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer riêng */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800 bg-slate-50/85 dark:bg-[#050811]/90 py-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="font-bold text-slate-900 dark:text-white text-sm">
              {privateProfile.name} – Trang Dịch Vụ Cá Nhân
            </div>
            <p className="mt-1">{privateProfile.disclaimerBanner}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="/" className="font-semibold text-cyan-700 dark:text-cyan-400 hover:underline">
              ← Trang chính (Hệ sinh thái Hương Việt)
            </a>
            <a href={`mailto:${privateProfile.email}`} className="hover:underline">
              {privateProfile.email}
            </a>
            <a
              href={privateProfile.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 dark:text-orange-400 font-bold"
            >
              Zalo: {privateProfile.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      {fullscreenLesson && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-slate-950"
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenLesson.title}
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3 text-white">
            <div className="truncate text-sm sm:text-base font-bold">{fullscreenLesson.title}</div>
            <button
              type="button"
              onClick={() => setFullscreenLesson(null)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-bold text-white hover:bg-slate-700"
            >
              <X className="h-4 w-4" /> Đóng
            </button>
          </div>
          <iframe
            src={fullscreenLesson.demoUrl}
            title={fullscreenLesson.title}
            allow="fullscreen; autoplay"
            className="h-full w-full flex-1 border-0 bg-white"
          />
        </div>
      )}
    </div>
  );
}

export default DichVuRiengApp;
