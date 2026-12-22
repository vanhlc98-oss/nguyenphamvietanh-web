import React, { useEffect, useMemo, useState, Suspense, lazy } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  AI_CURRICULUM_META,
  GRADE_LEVEL_PROFILES,
  GradeLevelProfile,
  LESSON_7_COMPONENTS,
  normalizeVietnameseSearch,
  PROVINCIAL_PORTALS,
  VIET_ANH_SUPPORT_ITEMS,
} from './data/aiCurriculum12';
import { submitLead } from './utils/submitLead';

const GlobalAmbient3D = lazy(() => import('./components/GlobalAmbient3D'));

const SUPPORT_INTEREST_OPTIONS = [
  'Nhận thông tin Tủ sách tương tác Giáo dục AI (Lớp 1–12)',
  'Tư vấn Bộ học liệu 12 tiết cốt lõi (144 tài liệu) / Gói hội viên CLS',
  'Hỗ trợ tra cứu & đăng nhập Cổng học tập theo Tỉnh/Thành (34 Sở GD&ĐT)',
  'Phối hợp giới thiệu / tập huấn triển khai tại Nhà trường – Đơn vị',
];

export function AiCurriculum12App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activePreviewTab, setActivePreviewTab] = useState<'files' | 'structure'>('structure');
  const [activeGradeId, setActiveGradeId] = useState<GradeLevelProfile['id']>('thcs');
  const [portalQuery, setPortalQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'Tất cả' | 'Bắc' | 'Trung' | 'Nam'>('Tất cả');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  // Form liên hệ hỗ trợ (Hương Việt Group)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [province, setProvince] = useState('Hà Nội');
  const [gradeLevel, setGradeLevel] = useState('THCS (Lớp 6–9)');
  const [interest, setInterest] = useState(SUPPORT_INTEREST_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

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

  const activeGrade = useMemo(
    () => GRADE_LEVEL_PROFILES.find((g) => g.id === activeGradeId) || GRADE_LEVEL_PROFILES[1],
    [activeGradeId]
  );

  const filteredPortals = useMemo(() => {
    const q = normalizeVietnameseSearch(portalQuery);
    return PROVINCIAL_PORTALS.filter((item) => {
      if (regionFilter !== 'Tất cả' && item.region !== regionFilter) return false;
      if (!q) return true;
      const hay = normalizeVietnameseSearch(`${item.stt} ${item.province} ${item.domain}`);
      return hay.includes(q);
    });
  }, [portalQuery, regionFilter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    setSubmitError(false);
    try {
      await submitLead({
        name,
        phone,
        organization: `${organization || 'Chưa ghi tên trường'} (${province})`,
        role: `Giáo viên / CBQL · ${gradeLevel}`,
        interest,
        message: note || `Tỉnh/Thành: ${province} · Cấp học: ${gradeLevel}`,
        source: 'Trang Học liệu 12 Tiết AI – Hương Việt (/giao-duc-ai-12-tiet)',
      });
      setSubmitSuccess(true);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const navLinks = [
    { href: '#cau-truc-bai', label: '7 Đầu mục' },
    { href: '#tu-sach-ai', label: 'Tủ sách 1–12' },
    { href: '#cong-dia-phuong', label: '34 Cổng Tỉnh' },
    { href: '#ho-tro', label: 'Hỗ trợ' },
    { href: '#lien-he', label: 'Đăng ký' },
  ];

  return (
    <div id="top" className="relative min-h-screen bg-transparent text-slate-900 dark:text-slate-100">
      <Suspense fallback={null}>
        <GlobalAmbient3D darkMode={darkMode} />
      </Suspense>

      {/* Top Official Hương Việt – CLS Context Bar */}
      <div className="relative z-40 border-b border-cyan-500/25 bg-[#0F2A4A] px-4 py-2 text-center text-xs font-semibold text-white">
        <span>
          Hệ sinh thái <strong className="text-cyan-300">Hương Việt Group – CLS LMS</strong> · Khung Giáo dục AI theo{' '}
          <strong className="text-amber-300">QĐ 2422/QĐ-BGDĐT &amp; CV 5588/BGDĐT-GDPT</strong>
        </span>{' '}
        <a
          href="/"
          className="ml-2 inline-flex items-center gap-1 font-bold text-cyan-300 underline hover:text-white"
        >
          ← Trang chính Nguyễn Phạm Việt Anh
        </a>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#02040a]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <a
            href="/"
            title="Quay về Trang chủ Nguyễn Phạm Việt Anh"
            className="group flex min-w-0 flex-1 items-center gap-2.5 lg:flex-initial lg:shrink-0"
          >
            <img
              src={AI_CURRICULUM_META.portraitUrl}
              alt={AI_CURRICULUM_META.ownerName}
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover object-top ring-2 ring-cyan-500/50"
            />
            <div className="min-w-0">
              <div className="truncate font-display text-sm sm:text-[15px] font-extrabold text-[#0F2A4A] transition-colors group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-400">
                {AI_CURRICULUM_META.ownerName}
              </div>
              <div className="truncate text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                Hương Việt Group · Giáo dục AI 12 Tiết
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-4 text-[13px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
            <a
              href="/"
              className="inline-flex items-center gap-1 font-bold text-[#0F2A4A] transition hover:text-cyan-600 dark:text-white dark:hover:text-cyan-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Trang chủ
            </a>
            <span className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
            <span className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
            <a
              href="/dich-vu-rieng/"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600 transition hover:border-orange-500/40 hover:text-orange-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-orange-400"
            >
              Dịch vụ cá nhân
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={`${AI_CURRICULUM_META.ownerZaloUrl}?text=${encodeURIComponent(
                'Chào Việt Anh, mình muốn tìm hiểu Bộ học liệu 12 tiết AI & Tủ sách tương tác của Hương Việt – CLS.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 text-xs font-extrabold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" /> Zalo {AI_CURRICULUM_META.ownerPhoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2.5 dark:border-slate-800 dark:bg-[#0B1222]">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[42px] items-center text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/"
              className="flex min-h-[42px] items-center gap-1.5 border-t border-slate-100 pt-2 text-sm font-bold text-[#0F2A4A] dark:border-slate-800 dark:text-cyan-400"
            >
              <ArrowLeft className="h-4 w-4" /> Về Trang chủ chính thức
            </a>
            <a
              href="/dich-vu-rieng/"
              className="flex min-h-[42px] items-center justify-between text-sm font-bold text-orange-600 dark:text-orange-400"
            >
              <span>Dịch vụ cá nhân</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/kho-prompt/"
              className="flex min-h-[42px] items-center justify-between text-sm font-semibold text-cyan-700 dark:text-cyan-400"
            >
              <span>Kho 50 Prompt AI</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* =================================================================
            KHỐI 1: HERO CHÍNH THỐNG & ẢNH KHO HỌC LIỆU 144 TÀI LIỆU
            ================================================================= */}
        <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              {/* Logos Hương Việt + CLS */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-1.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900">
                  <img
                    src={AI_CURRICULUM_META.logoHuongViet}
                    alt="Hương Việt Group"
                    className="h-5 w-auto object-contain"
                  />
                  <span className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
                  <img
                    src={AI_CURRICULUM_META.logoCls}
                    alt="CLS Cloud Learning System"
                    className="h-5 w-auto object-contain"
                  />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-50 px-3 py-1 text-[11px] font-extrabold text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300">
                  <Sparkles className="h-3 w-3 text-[#F97316]" /> QĐ 2422/QĐ-BGDĐT · CV 5588
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#0F2A4A] dark:text-white sm:text-4xl lg:text-[42px]">
                Kho Học Liệu{' '}
                <span className="text-gradient-tech">12 Tiết Cốt Lõi</span> &amp; Tủ Sách Tương Tác Giáo Dục AI (Lớp 1–12)
              </h1>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Gỡ rối khâu tìm tài liệu và dựng hoạt động dạy AI cho thầy cô: Bộ học liệu do{' '}
                <strong className="text-[#0F2A4A] dark:text-white">GS.TS Lê Anh Vinh</strong> biên soạn, bám sát Khung nội dung giáo dục trí tuệ nhân tạo của Bộ GD&amp;ĐT (<strong>12 tiết/lớp/năm học</strong>), đầy đủ từ Slide, Kế hoạch bài dạy, Phiếu học tập đến Thẻ tình huống &amp; Bao thư — <strong>tải về là lên lớp dùng được ngay</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#cong-dia-phuong"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#0F2A4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950"
                >
                  <MapPin className="h-4 w-4 text-cyan-300 dark:text-slate-950" />
                  <span>Tra cứu 34 Cổng Tỉnh/Thành</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={`${AI_CURRICULUM_META.ownerZaloUrl}?text=${encodeURIComponent(
                    'Chào Việt Anh, mình là giáo viên muốn nhờ hỗ trợ tìm hiểu Bộ học liệu 12 tiết AI (QĐ 2422) và Tủ sách tương tác Lớp 1–12.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#F97316] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
                >
                  <MessageCircle className="h-4 w-4" /> Nhắn Zalo Việt Anh hỗ trợ
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                {[
                  { val: 'Lớp 1–12', lbl: '12 khối phổ thông' },
                  { val: '12 tiết', lbl: 'Cốt lõi / lớp / năm' },
                  { val: '144 tài liệu', lbl: 'Trọn bộ trên CLS' },
                  { val: '34 cổng', lbl: 'Theo 34 Sở GD&ĐT' },
                ].map((st) => (
                  <div
                    key={st.lbl}
                    className="rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900/80"
                  >
                    <div className="font-display text-base font-extrabold text-[#0F2A4A] dark:text-cyan-400">
                      {st.val}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {st.lbl}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Authentic CLS Overview Screenshot */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-2 flex items-center justify-between px-1.5 text-[11px] font-bold text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-1 text-[#0F2A4A] dark:text-slate-200">
                      Giao diện thật · Kho học liệu số 144 tài liệu (CLS)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: AI_CURRICULUM_META.images.overview,
                        caption: 'Kho học liệu số 12 tiết cốt lõi (144 tài liệu · Lớp 1 đến Lớp 12) do GS.TS Lê Anh Vinh biên soạn trên CLS',
                      })
                    }
                    className="inline-flex items-center gap-1 text-cyan-700 hover:underline dark:text-cyan-400"
                  >
                    <ZoomIn className="h-3.5 w-3.5" /> Phóng to
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: AI_CURRICULUM_META.images.overview,
                      caption: 'Kho học liệu số 12 tiết cốt lõi (144 tài liệu · Lớp 1 đến Lớp 12) do GS.TS Lê Anh Vinh biên soạn trên CLS',
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800"
                >
                  <img
                    src={AI_CURRICULUM_META.images.overview}
                    alt="Giao diện Kho học liệu số 12 tiết cốt lõi Giáo dục AI do GS.TS Lê Anh Vinh biên soạn trên CLS"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    Xem trước nội dung &amp; đánh giá trước khi tải về dùng trên lớp
                  </span>
                  <a
                    href="#cong-dia-phuong"
                    className="inline-flex items-center gap-1 font-extrabold text-orange-600 hover:underline"
                  >
                    Tra cứu 34 cổng tỉnh <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            KHỐI 2: CẤU TRÚC TRỌN VẸN 7 ĐẦU MỤC TRONG MỖI BÀI (ẢNH THẬT CLS)
            ================================================================= */}
        <section id="cau-truc-bai" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              <Layers className="h-3.5 w-3.5" /> Tải về là dùng ngay · Đỡ công ghép từng mảnh nhỏ
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
              Bên trong mỗi tiết dạy có trọn bộ 7 đầu mục đi kèm đồng bộ
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Thầy cô có sẵn từ Slide trình chiếu, Kế hoạch bài dạy, Phiếu học tập A4 đến Thẻ tình huống/Bao thư giúp học sinh trải nghiệm thực tế thay vì chỉ học lý thuyết khô khan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: 7 checklist items */}
            <div className="space-y-2.5 lg:col-span-5">
              {LESSON_7_COMPONENTS.map((comp) => (
                <div
                  key={comp.id}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-2xs transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F2A4A] font-display text-xs font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                    {comp.order}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                        {comp.title}
                      </h3>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                          comp.fileType === 'PPT'
                            ? 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300'
                            : comp.fileType === 'Word'
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                              : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        }`}
                      >
                        {comp.fileType} · {comp.spec}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {comp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Real CLS Lesson Detail Screenshots Switcher */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900/95 lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                    Ảnh chụp thực tế từ hệ thống CLS
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0F2A4A] dark:text-white">
                    Minh họa Bài 5 (Lớp 10): Phân biệt AI tạo sinh, phân loại &amp; dự đoán
                  </h3>
                </div>

                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setActivePreviewTab('structure')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                      activePreviewTab === 'structure'
                        ? 'bg-[#0F2A4A] text-white dark:bg-cyan-500 dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Bộ tài liệu 1 tiết
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePreviewTab('files')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                      activePreviewTab === 'files'
                        ? 'bg-[#0F2A4A] text-white dark:bg-cyan-500 dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Danh sách file tải
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src:
                      activePreviewTab === 'structure'
                        ? AI_CURRICULUM_META.images.lessonStructure
                        : AI_CURRICULUM_META.images.lessonFiles,
                    caption:
                      activePreviewTab === 'structure'
                        ? 'Bộ tài liệu 1 tiết 45 phút (Slide 15 trang, Thuyết minh, Phiếu học tập A4 hai mặt, Kế hoạch bài dạy) & Yêu cầu cần đạt 10.C3.3'
                        : 'Chi tiết 6 file Word/PowerPoint sẵn sàng tải xuống của Bài 5 – Lớp 10 trên hệ thống CLS',
                  })
                }
                className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800"
              >
                <img
                  src={
                    activePreviewTab === 'structure'
                      ? AI_CURRICULUM_META.images.lessonStructure
                      : AI_CURRICULUM_META.images.lessonFiles
                  }
                  alt={
                    activePreviewTab === 'structure'
                      ? 'Ảnh chụp cấu trúc bộ tài liệu 1 tiết 45 phút trên CLS'
                      : 'Ảnh chụp danh sách file Slide và Word của bài học trên CLS'
                  }
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-xl bg-[#0F2A4A] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-md">
                  <ZoomIn className="h-3.5 w-3.5" /> Bấm phóng to ảnh gốc
                </span>
              </button>

              <div className="rounded-2xl border border-cyan-500/25 bg-cyan-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:bg-cyan-950/30 dark:text-slate-200">
                <strong className="text-[#0F2A4A] dark:text-cyan-300">Lưu ý thực tế khi đứng lớp:</strong> Tùy sĩ số và mức độ tiếp nhận của từng lớp, thầy cô hoàn toàn có thể mở file Word/PowerPoint để gia giảm thêm cho vừa vặn, nhưng có sẵn bộ khung chắc chắn thế này giúp tiết kiệm rất nhiều thời gian soạn giảng.
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            KHỐI 3: TỦ SÁCH TƯƠNG TÁC GIÁO DỤC AI (LỚP 1–12) & 3 CẤP HỌC
            ================================================================= */}
        <section id="tu-sach-ai" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#0F2A4A] via-[#13335A] to-slate-900 p-6 text-white shadow-2xl sm:p-9 space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-cyan-300">
                  <BookOpen className="h-3.5 w-3.5" /> Tủ Sách Tương Tác Giáo Dục Trí Tuệ Nhân Tạo (Lớp 1 → Lớp 12)
                </span>
                <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  Không chỉ dạy học sinh sử dụng AI — mà giúp các em hiểu AI, làm chủ AI và kiến tạo tương lai
                </h2>
                <p className="text-sm leading-relaxed text-slate-200">
                  Tủ sách do <strong>GS.TS Lê Anh Vinh</strong> biên soạn, bám sát <strong>Quyết định số 2422/QĐ-BGDĐT</strong> và <strong>Công văn số 5588/BGDĐT-GDPT</strong> của Bộ GD&amp;ĐT (thời lượng cốt lõi 12 tiết/lớp/năm học), hướng tới phát triển năng lực AI, tư duy phản biện, sáng tạo và sử dụng công nghệ an toàn, có đạo đức, có trách nhiệm.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md space-y-3 lg:col-span-5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-orange-300">
                  Quà tặng &amp; Hỗ trợ thông tin cho Thầy Cô / Nhà trường
                </div>
                <p className="text-xs leading-relaxed text-slate-200">
                  Thầy cô hoặc Ban Giám hiệu muốn nhận thông tin chi tiết về <strong>Tủ sách tương tác Giáo dục AI (từ Lớp 1 đến Lớp 12)</strong> và hướng dẫn triển khai theo cấp học của trường mình, nhắn trực tiếp Việt Anh để được gửi tài liệu hỗ trợ.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={`${AI_CURRICULUM_META.ownerZaloUrl}?text=${encodeURIComponent(
                      'Chào Việt Anh, mình muốn nhận thông tin Tủ sách tương tác Giáo dục AI (Lớp 1–12) theo QĐ 2422 & CV 5588 nhé.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-4 text-xs font-extrabold text-white hover:bg-orange-600 transition"
                  >
                    <MessageCircle className="h-4 w-4" /> Nhận qua Zalo Việt Anh
                  </a>
                  <a
                    href="#lien-he"
                    onClick={() => setInterest(SUPPORT_INTEREST_OPTIONS[0])}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20 transition"
                  >
                    Đăng ký form
                  </a>
                </div>
              </div>
            </div>

            {/* 3 Grade Tabs */}
            <div className="space-y-4 border-t border-white/15 pt-5">
              <div className="flex flex-wrap gap-2">
                {GRADE_LEVEL_PROFILES.map((g) => {
                  const active = g.id === activeGradeId;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setActiveGradeId(g.id)}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-2xl px-4 text-xs sm:text-sm font-extrabold transition ${
                        active
                          ? 'bg-[#F97316] text-white shadow-lg'
                          : 'border border-white/20 bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      <GraduationCap className="h-4 w-4" />
                      <span>
                        {g.label} ({g.grades})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-5 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md lg:grid-cols-12">
                <div className="space-y-2.5 lg:col-span-6">
                  <span className="inline-block rounded-full bg-cyan-500/20 px-3 py-0.5 text-[11px] font-extrabold text-cyan-200">
                    {activeGrade.grades} · {activeGrade.lessonsCount}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                    {activeGrade.focusTitle}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                    {activeGrade.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeGrade.sampleHighlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-100"
                      >
                        ✓ {hl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 lg:col-span-6">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-orange-300">
                    Trọng tâm nội dung cấp {activeGrade.label}:
                  </div>
                  <ul className="space-y-2">
                    {activeGrade.keyTopics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2 text-xs sm:text-sm text-slate-100">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            KHỐI 4: TRA CỨU NHANH 34 CỔNG HỌC TẬP THEO ĐỊA PHƯƠNG (SỞ GD&ĐT)
            ================================================================= */}
        <section id="cong-dia-phuong" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              <MapPin className="h-3.5 w-3.5" /> Hệ thống học tập trực tuyến theo địa phương
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
              Tra cứu nhanh 34 Cổng Sở GD&amp;ĐT trên hệ thống CLS
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Thầy cô chọn hoặc gõ tên tỉnh/thành phố nơi công tác để mở đúng cổng học tập và tham khảo kho học liệu 12 tiết AI.
            </p>
          </div>

          {/* Search + Region Filter Bar */}
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={portalQuery}
                onChange={(e) => setPortalQuery(e.target.value)}
                placeholder="Gõ tên tỉnh / thành phố (VD: Hà Nội, Hồ Chí Minh, Lào Cai, Bắc Ninh, Nghệ An...)"
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['Tất cả', 'Bắc', 'Trung', 'Nam'] as const).map((reg) => {
                const active = regionFilter === reg;
                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setRegionFilter(reg)}
                    className={`min-h-[38px] rounded-xl px-3 text-xs font-bold transition ${
                      active
                        ? 'bg-[#0F2A4A] text-white dark:bg-cyan-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {reg === 'Tất cả' ? `Tất cả (${PROVINCIAL_PORTALS.length})` : `Miền ${reg}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 34 Portals Grid */}
          {filteredPortals.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              Không tìm thấy địa phương khớp với &ldquo;{portalQuery}&rdquo;. Thầy cô thử gõ tên tỉnh sau sáp nhập hoặc bấm{' '}
              <button
                type="button"
                onClick={() => {
                  setPortalQuery('');
                  setRegionFilter('Tất cả');
                }}
                className="font-bold text-cyan-700 underline"
              >
                hiện lại đủ 34 cổng
              </button>
              .
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredPortals.map((portal) => (
                <a
                  key={portal.stt}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-3 shadow-2xs transition hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-display text-[11px] font-extrabold text-[#0F2A4A] group-hover:bg-[#0F2A4A] group-hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-cyan-500 dark:group-hover:text-slate-950">
                      {portal.stt}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold text-[#0F2A4A] group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
                        {portal.province}
                      </div>
                      <div className="truncate text-[11px] font-medium text-cyan-700 dark:text-cyan-400">
                        {portal.domain}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-orange-500" />
                </a>
              ))}
            </div>
          )}

          {/* Support Note */}
          <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-[#0F2A4A] dark:text-white">Chưa rõ tỉnh/thành mình vào cổng nào hoặc quên tài khoản?</strong>{' '}
              Nhắn Zalo <strong>{AI_CURRICULUM_META.ownerPhoneDisplay}</strong> (Nguyễn Phạm Việt Anh) để được gửi đúng link và hỗ trợ nhanh.
            </div>
            <a
              href={`${AI_CURRICULUM_META.ownerZaloUrl}?text=${encodeURIComponent(
                'Chào Việt Anh, nhờ bạn hỗ trợ mình tìm đúng cổng học tập tỉnh/thành trên CLS nhé.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-orange-600 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Nhắn Zalo hỗ trợ ngay
            </a>
          </div>
        </section>

        {/* =================================================================
            KHỐI 5: HỖ TRỢ TRỰC TIẾP TỪ NGUYỄN PHẠM VIỆT ANH (HƯƠNG VIỆT GROUP)
            ================================================================= */}
        <section id="ho-tro" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900/90 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  Đồng hành triển khai cùng nhà trường &amp; giáo viên
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                  Cần hỗ trợ gì? Liên hệ trực tiếp Việt Anh (Hương Việt Group)
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" /> Hỗ trợ chính thống hệ sinh thái Hương Việt – CLS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {VIET_ANH_SUPPORT_ITEMS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60 space-y-2"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F2A4A] font-display text-xs font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                    {item.step}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            KHỐI 6: FORM ĐĂNG KÝ HỖ TRỢ & LIÊN HỆ TRỰC TIẾP
            ================================================================= */}
        <section id="lien-he" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-50 px-3 py-1 text-xs font-extrabold text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300">
                <FileText className="h-3.5 w-3.5" /> Hỗ trợ giáo viên &amp; Ban Giám hiệu toàn quốc
              </span>
              <h2 className="font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
                Nhắn Việt Anh để được hỗ trợ tra cứu, gói hội viên &amp; Tủ sách AI
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Để lại thông tin Tỉnh/Thành và cấp học bên cạnh, mình sẽ phản hồi trực tiếp qua Zalo để gửi link cổng chuẩn, thông tin Tủ sách tương tác hoặc phương án triển khai cho nhà trường.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href={`${AI_CURRICULUM_META.ownerZaloUrl}?text=${encodeURIComponent(
                    `Chào Việt Anh, mình ở ${province} (${gradeLevel}), muốn nhờ hỗ trợ về: ${interest}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
                >
                  <MessageCircle className="h-4 w-4" /> Nhắn Zalo {AI_CURRICULUM_META.ownerPhoneDisplay}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${AI_CURRICULUM_META.ownerEmail}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
                >
                  <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" /> Email công tác:{' '}
                  {AI_CURRICULUM_META.ownerEmail}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/60 sm:p-6 lg:col-span-7">
              {submitSuccess ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <CheckCircle2 className="mb-3 h-12 w-12 text-emerald-500" />
                  <h3 className="font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white">
                    Đã nhận thông tin hỗ trợ của thầy/cô!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                    Việt Anh sẽ nhắn lại qua Zalo <strong>{phone}</strong> để hỗ trợ cổng <strong>{province}</strong> và gửi tài liệu sớm nhất.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Gửi thêm yêu cầu khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Họ và tên thầy/cô *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nguyễn Văn A"
                        className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Số điện thoại / Zalo *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09xx.xxx.xxx"
                        className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Tỉnh / Thành phố công tác
                      </label>
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      >
                        {PROVINCIAL_PORTALS.map((p) => (
                          <option key={p.stt} value={p.province}>
                            {p.province} ({p.domain})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Cấp học
                      </label>
                      <select
                        value={gradeLevel}
                        onChange={(e) => setGradeLevel(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      >
                        <option value="Tiểu học (Lớp 1–5)">Tiểu học (Lớp 1–5)</option>
                        <option value="THCS (Lớp 6–9)">THCS (Lớp 6–9)</option>
                        <option value="THPT (Lớp 10–12)">THPT (Lớp 10–12)</option>
                        <option value="Ban Giám hiệu / Sở - Phòng GD&ĐT">Ban Giám hiệu / Sở – Phòng GD&amp;ĐT</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Tên trường / Đơn vị
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="VD: Trường THCS Nguyễn Trãi..."
                      className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Nội dung cần hỗ trợ
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      {SUPPORT_INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Ghi chú thêm (nếu có)
                    </label>
                    <textarea
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="VD: Nhờ gửi giúp thông tin Tủ sách tương tác cho tổ Tin học của trường..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  {submitError && (
                    <div className="rounded-xl border border-amber-400/50 bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                      Chưa gửi tự động được, thầy/cô nhắn trực tiếp Zalo {AI_CURRICULUM_META.ownerPhoneDisplay} giúp Việt Anh nhé.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 disabled:opacity-60 dark:bg-cyan-500 dark:text-slate-950"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Đang gửi...' : 'Gửi yêu cầu để Việt Anh hỗ trợ qua Zalo'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-slate-50 px-4 py-8 pb-24 sm:pb-10 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#040814] dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {AI_CURRICULUM_META.ownerName} — {AI_CURRICULUM_META.ownerRole}
            </div>
            <div>
              Zalo {AI_CURRICULUM_META.ownerPhoneDisplay} · Email {AI_CURRICULUM_META.ownerEmail} · Hệ sinh thái Hương Việt Group – CLS LMS.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/" className="font-bold text-[#0F2A4A] hover:underline dark:text-cyan-400">
              ← Trang chủ chính thức
            </a>
            <a href="/kho-prompt/" className="font-semibold text-cyan-700 hover:underline dark:text-cyan-400">
              Kho 50 Prompt AI
            </a>
            <a href="/dich-vu-rieng/" className="font-semibold text-slate-600 hover:text-orange-600 hover:underline dark:text-slate-300">
              Dịch vụ cá nhân →
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-3 right-3 left-3 z-40 flex items-center justify-end gap-2 sm:left-auto sm:bottom-5 sm:right-5 pointer-events-none">
        <a
          href="#cong-dia-phuong"
          className="pointer-events-auto inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border border-slate-200 bg-white/95 px-3.5 text-[11px] sm:px-4 sm:text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md transition hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-white"
        >
          34 Cổng Tỉnh
        </a>
        <a
          href={AI_CURRICULUM_META.ownerZaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#F97316] px-3.5 text-[11px] sm:px-4 sm:text-xs font-extrabold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-600"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          Zalo {AI_CURRICULUM_META.ownerPhoneDisplay}
        </a>
      </div>

      {/* Lightbox Phóng to Ảnh Chụp Thật */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/15 bg-slate-900 p-4 text-white shadow-2xl space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs sm:text-sm font-bold text-slate-200">{lightboxImage.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full rounded-2xl border border-white/10 object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default AiCurriculum12App;
