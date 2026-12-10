import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Eye,
  Globe,
  GraduationCap,
  Layers,
  LayoutDashboard,
  MessageCircle,
  Monitor,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Users,
  X,
} from 'lucide-react';
import { PrivateLeadSection, PrivateServiceShell } from './components/PrivateServiceShell';
import { TiltCard } from './components/TiltCard';
import { InteractiveHero3DStage, LiveDemoPreviewModal } from './components/WebShowcase3D';
import { privateProfile } from './data/privateServices';
import {
  DOMAIN_ADVISOR_EXTENSIONS,
  slugifyVietnameseDomain,
  WEB_DELIVERY_WORKFLOW,
  WEB_DESIGN_STANDARDS,
  WEB_ROLE_PROFILES,
  WebRoleId,
  WebRoleProfile,
} from './data/webDesignService';

const ROLE_ACCENT_STYLES: Record<
  WebRoleProfile['accent'],
  { pill: string; numberBadge: string; titleColor: string; bar: string }
> = {
  cyan: {
    pill: 'border-cyan-500/30 bg-cyan-50 text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300',
    numberBadge: 'bg-cyan-600 text-white',
    titleColor: 'text-[#0F2A4A] group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300',
    bar: 'from-cyan-500 to-sky-500',
  },
  indigo: {
    pill: 'border-indigo-500/30 bg-indigo-50 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300',
    numberBadge: 'bg-indigo-600 text-white',
    titleColor: 'text-[#0F2A4A] group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300',
    bar: 'from-indigo-500 to-blue-600',
  },
  navy: {
    pill: 'border-slate-400/40 bg-slate-100 text-[#0F2A4A] dark:bg-slate-800 dark:text-slate-200',
    numberBadge: 'bg-[#0F2A4A] text-white dark:bg-sky-500 dark:text-slate-950',
    titleColor: 'text-[#0F2A4A] group-hover:text-blue-700 dark:text-white dark:group-hover:text-sky-300',
    bar: 'from-[#0F2A4A] to-blue-700',
  },
  orange: {
    pill: 'border-orange-500/35 bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
    numberBadge: 'bg-[#F97316] text-white',
    titleColor: 'text-[#0F2A4A] group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-300',
    bar: 'from-[#F97316] to-amber-500',
  },
  emerald: {
    pill: 'border-emerald-500/30 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
    numberBadge: 'bg-emerald-600 text-white',
    titleColor: 'text-[#0F2A4A] group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300',
    bar: 'from-emerald-500 to-teal-500',
  },
  violet: {
    pill: 'border-violet-500/30 bg-violet-50 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300',
    numberBadge: 'bg-violet-600 text-white',
    titleColor: 'text-[#0F2A4A] group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300',
    bar: 'from-violet-600 to-indigo-500',
  },
};

function renderRoleIcon(id: WebRoleId, className = 'h-4 w-4') {
  switch (id) {
    case 'giao-vien':
      return <GraduationCap className={className} />;
    case 'cong-chuc':
      return <Building2 className={className} />;
    case 'doanh-nhan':
      return <Briefcase className={className} />;
    case 'ho-kinh-doanh':
      return <Store className={className} />;
    case 'app-quan-ly':
      return <LayoutDashboard className={className} />;
    case 'dao-tao-su-kien':
      return <Sparkles className={className} />;
  }
}

export function WebDesignApp() {
  const [selectedRoleId, setSelectedRoleId] = useState<WebRoleId>('giao-vien');
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [brandInput, setBrandInput] = useState('Nguyễn Phạm Việt Anh');
  const [selectedDomainCandidate, setSelectedDomainCandidate] = useState('');
  const [previewModalState, setPreviewModalState] = useState<{
    role: WebRoleProfile;
    mode: '3d' | 'desktop' | 'mobile';
  } | null>(null);

  const activeRole = useMemo(
    () => WEB_ROLE_PROFILES.find((r) => r.id === selectedRoleId) || WEB_ROLE_PROFILES[0],
    [selectedRoleId]
  );

  const [selectedInterest, setSelectedInterest] = useState(activeRole.defaultInterest);

  const handleSelectRole = (id: WebRoleId) => {
    setSelectedRoleId(id);
    const found = WEB_ROLE_PROFILES.find((r) => r.id === id);
    if (found) {
      setSelectedInterest(found.defaultInterest);
    }
    setRoleModalOpen(false);
  };

  const openDemoModal = (role: WebRoleProfile, mode: '3d' | 'desktop' | 'mobile' = '3d') => {
    handleSelectRole(role.id);
    setPreviewModalState({ role, mode });
  };

  const domainSlug = useMemo(() => {
    const clean = slugifyVietnameseDomain(brandInput);
    return clean || 'thuonghieucuaban';
  }, [brandInput]);

  const generatedDomains = useMemo(
    () =>
      DOMAIN_ADVISOR_EXTENSIONS.map((item) => ({
        ...item,
        fullDomain: `${domainSlug}${item.ext}`,
      })),
    [domainSlug]
  );

  const interestOptions = useMemo(
    () => [
      ...WEB_ROLE_PROFILES.map((r) => r.defaultInterest),
      'Tư vấn chọn & cấu hình tên miền (.vn / .io.vn / .id.vn / .com)',
    ],
    []
  );

  const prefilledFormMessage = selectedDomainCandidate
    ? `Mình quan tâm mô hình #${activeRole.orderNumber} (${activeRole.modelTitle}), tên miền dự kiến: ${selectedDomainCandidate}`
    : '';

  return (
    <PrivateServiceShell
      currentKey="thiet-ke-web"
      headerSubtitle="Thiết kế Web, Landing Page & Tên miền"
      navAnchors={[
        { href: '#mau-giao-dien', label: '6 Mô hình 3D' },
        { href: '#chon-doi-tuong', label: 'Bạn là ai?' },
        { href: '#tu-van-ten-mien', label: 'Chọn tên miền' },
        { href: '#tieu-chuan-thiet-ke', label: 'Tiêu chuẩn UI/UX' },
        { href: '#lien-he', label: 'Gửi yêu cầu' },
      ]}
      roleButtonLabel={`Bạn là ai? (${activeRole.shortName})`}
      onRoleButtonClick={() => setRoleModalOpen(true)}
      stickyCtaLabel="Tư vấn Web & Domain"
      stickyCtaHref="#lien-he"
    >
      {/* HERO WITH INTERACTIVE 3D STAGE */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/90 px-3.5 py-1.5 text-xs font-extrabold text-[#0F2A4A] shadow-xs dark:bg-slate-900 dark:text-cyan-300">
              <Globe className="h-3.5 w-3.5 text-[#F97316]" />
              <span>Dịch vụ Riêng #4 · Landing Page, Website, Tên miền &amp; App Quản lý</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.14] text-[#0F2A4A] dark:text-white sm:text-4xl lg:text-5xl">
              Thiết Kế{' '}
              <span className="text-gradient-tech">Landing Page &amp; Website</span> Chuẩn Đẹp Theo Đúng Nghề
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Từ <strong>tư vấn chọn tên miền đẹp</strong> (.io.vn, .id.vn, .vn, .com), dựng giao diện chuẩn điện thoại mở mượt trong Zalo, đến gắn form về Google Sheet hoặc xây <strong>Web App quản lý đơn hàng – tồn kho – công việc</strong> may đo thực tế.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setRoleModalOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#0F2A4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950"
              >
                <Users className="h-4 w-4" />
                <span>Bạn là ai? Chọn nhóm xem mẫu</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => openDemoModal(activeRole, 'desktop')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-orange-500/40 bg-orange-50 px-5 py-3 text-sm font-bold text-orange-700 transition hover:bg-[#F97316] hover:text-white dark:bg-orange-500/15 dark:text-orange-300"
              >
                <Box className="h-4 w-4" /> Trải nghiệm Demo sống
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {[
                { val: '6 mô hình', lbl: 'Đa dạng ngành nghề' },
                { val: '3 – 7 ngày', lbl: 'Có link xem thử' },
                { val: '100%', lbl: 'Chuẩn Mobile & Zalo' },
                { val: 'Domain + SSL', lbl: 'Bàn giao toàn quyền' },
              ].map((stat) => (
                <div
                  key={stat.lbl}
                  className="rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <div className="font-display text-base font-extrabold text-[#0F2A4A] dark:text-cyan-400">
                    {stat.val}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {stat.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive 3D Stage */}
          <div className="lg:col-span-6">
            <InteractiveHero3DStage
              role={activeRole}
              domainSlug={domainSlug}
              onOpenLiveDemo={(role, mode) => openDemoModal(role, mode)}
            />
          </div>
        </div>
      </section>

      {/* SECTION: KHO 6 MÔ HÌNH GIAO DIỆN 3D (LƯỚI 3x2 CÂN ĐỐI, TÊN MÔ HÌNH NỔI BẬT) */}
      <section id="mau-giao-dien" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              <Palette className="h-3.5 w-3.5" /> Kho 6 Mô Hình Giao Diện 3D &amp; Demo Sống
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
              Mỗi ngành nghề một phong cách — Xem trực quan 3D &amp; Demo thật
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            6 mô hình (3×2) · Bấm xem trực tiếp bản Desktop &amp; Mobile
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WEB_ROLE_PROFILES.map((item) => {
            const style = ROLE_ACCENT_STYLES[item.accent];
            const isSelected = item.id === selectedRoleId;
            return (
              <TiltCard
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white/95 shadow-lg transition-all duration-300 hover:shadow-2xl dark:bg-slate-900/95 ${
                  isSelected
                    ? 'border-cyan-500 ring-2 ring-cyan-500/20'
                    : 'border-slate-200/90 dark:border-slate-800'
                }`}
              >
                {/* Top color bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`} />

                {/* 3D Visual Preview Header */}
                <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2A4A]/65 via-transparent to-transparent" />

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#0F2A4A] px-3 py-1 text-[11px] font-extrabold text-white shadow-md ring-1 ring-white/20">
                    {renderRoleIcon(item.id, 'h-3.5 w-3.5 text-cyan-300')}
                    <span>{item.badge}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => openDemoModal(item, 'desktop')}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-xl bg-white/95 px-2.5 py-1.5 text-[11px] font-extrabold text-[#0F2A4A] shadow-md backdrop-blur-md transition hover:bg-[#F97316] hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" /> Demo sống
                  </button>
                </div>

                {/* Card Body — TÊN MÔ HÌNH NỔI BẬT NHẤT */}
                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold shadow-sm ${style.numberBadge}`}
                      >
                        {item.orderNumber}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display text-lg sm:text-[19px] font-extrabold leading-snug tracking-tight transition-colors ${style.titleColor}`}
                        >
                          {item.modelTitle}
                        </h3>
                        <div className="mt-0.5 text-xs font-bold text-orange-600 dark:text-orange-400">
                          {item.headline}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                      {item.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {item.liveDemo.floatingBadges.map((b) => (
                        <span
                          key={b}
                          className="rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        >
                          ✓ {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => openDemoModal(item, 'desktop')}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-bold text-slate-800 transition hover:border-cyan-500 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <Monitor className="h-3.5 w-3.5 text-cyan-600" /> Xem 3D &amp; Demo
                    </button>
                    <a
                      href="#lien-he"
                      onClick={() => handleSelectRole(item.id)}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F2A4A] px-3 text-xs font-extrabold text-white transition hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950"
                    >
                      Chọn mẫu này <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* SECTION: BẠN LÀ AI? XEM CHI TIẾT TỪNG MÔ HÌNH */}
      <section id="chon-doi-tuong" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              Phân tích sâu cấu trúc theo từng đối tượng
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
              Bạn là ai? Chạm đúng mô hình để xem chi tiết hạng mục
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            6 mô hình · Tự động cập nhật cấu trúc &amp; tên miền bên dưới
          </span>
        </div>

        {/* 6 Role Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {WEB_ROLE_PROFILES.map((role) => {
            const isActive = role.id === selectedRoleId;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => handleSelectRole(role.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-2xl border px-4 py-2 text-xs sm:text-sm font-bold transition ${
                  isActive
                    ? 'border-[#0F2A4A] bg-[#0F2A4A] text-white shadow-lg dark:border-cyan-400 dark:bg-cyan-500 dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-500/60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <span className="opacity-75">#{role.orderNumber}</span>
                <span>{role.modelTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Role Detail Card */}
        <div className="mt-5 grid grid-cols-1 gap-6 rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold ${
                  ROLE_ACCENT_STYLES[activeRole.accent].pill
                }`}
              >
                {renderRoleIcon(activeRole.id, 'h-3.5 w-3.5')}
                <span>
                  #{activeRole.orderNumber} · {activeRole.modelTitle}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5 text-cyan-600" /> {activeRole.turnaround}
              </span>
            </div>

            <h3 className="font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-2xl">
              {activeRole.headline}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activeRole.summary}
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F2A4A] dark:text-cyan-300">
                  Tính năng cốt lõi bàn giao
                </div>
                <ul className="space-y-2">
                  {activeRole.recommendedFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 rounded-2xl border border-cyan-500/20 bg-cyan-50/60 p-4 dark:border-cyan-500/30 dark:bg-cyan-950/30">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F2A4A] dark:text-cyan-300">
                  Điểm nhấn thiết kế chuyên sâu
                </div>
                <ul className="space-y-2">
                  {activeRole.designDepthNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-xs font-extrabold text-[#0F2A4A] dark:text-cyan-300">
                Gợi ý đuôi Tên miền hợp cho {activeRole.modelTitle}:
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeRole.suggestedExtensions.map((item) => (
                  <div
                    key={item.ext}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                  >
                    <div className="font-display font-extrabold text-[#0F2A4A] dark:text-white">
                      {domainSlug}
                      <span className="text-orange-600">{item.ext}</span>
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-700">
              <img
                src={activeRole.image}
                alt={activeRole.imageAlt}
                className="aspect-video w-full object-cover"
              />
              <div className="absolute right-3 bottom-3 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openDemoModal(activeRole, 'desktop')}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0F2A4A]/90 px-2.5 py-1.5 text-[11px] font-extrabold text-white shadow-md backdrop-blur-md hover:bg-cyan-600"
                >
                  <Monitor className="h-3.5 w-3.5" /> Demo Desktop
                </button>
                <button
                  type="button"
                  onClick={() => openDemoModal(activeRole, 'mobile')}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F97316] px-2.5 py-1.5 text-[11px] font-extrabold text-white shadow-md hover:bg-orange-600"
                >
                  <Smartphone className="h-3.5 w-3.5" /> Demo Mobile
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/80 space-y-3">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Cấu trúc các phần tiêu chuẩn:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeRole.sectionsIncluded.map((sec) => (
                  <span
                    key={sec}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {sec}
                  </span>
                ))}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <strong className="text-slate-800 dark:text-slate-200">Chi phí:</strong>{' '}
                {activeRole.pricingNote}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href="#lien-he"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-orange-600 transition"
                >
                  Đặt làm mẫu #{activeRole.orderNumber} <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => openDemoModal(activeRole, '3d')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Layers className="h-3.5 w-3.5" /> Cấu trúc
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: DOMAIN ADVISOR TƯƠNG TÁC */}
      <section id="tu-van-ten-mien" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#0F2A4A] via-[#13335A] to-slate-900 p-6 text-white shadow-2xl sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-cyan-300">
                <Globe className="h-3.5 w-3.5" /> Trợ lý Gợi ý Tên miền (Domain)
              </span>
              <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                Thử gõ tên bạn hoặc tên cửa hàng để chọn tên miền đẹp
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Chọn đúng đuôi tên miền giúp khách dễ nhớ, tiết kiệm phí duy trì hằng năm và tăng uy tín ngay từ đường link đầu tiên gửi qua Zalo.
              </p>

              <div className="space-y-2 pt-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-cyan-200">
                  Nhập tên cá nhân / thương hiệu / cửa hàng của bạn:
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={brandInput}
                    onChange={(e) => setBrandInput(e.target.value)}
                    placeholder="VD: Nguyễn Văn An, Tiệm Bánh Hoa Mai..."
                    className="min-h-[48px] w-full rounded-2xl border border-white/20 bg-white/10 pr-4 pl-10 text-sm font-semibold text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-300">
                  Tên miền gợi ý được tạo không dấu tự động:{' '}
                  <strong className="text-orange-300">{domainSlug}</strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {generatedDomains.map((dom) => (
                <div
                  key={dom.ext}
                  className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-white/15"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-orange-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-orange-300">
                        {dom.badge}
                      </span>
                      <span className="text-[11px] font-semibold text-cyan-200">{dom.ext}</span>
                    </div>
                    <div className="mt-2 truncate font-display text-lg font-extrabold text-white">
                      {dom.fullDomain}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{dom.summary}</p>
                    <div className="mt-2 text-[11px] font-medium text-cyan-200">
                      Hợp với: {dom.bestFor}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`${privateProfile.zaloUrl}?text=${encodeURIComponent(
                        `Chào Việt Anh, nhờ bạn kiểm tra giúp mình xem tên miền "${dom.fullDomain}" còn đăng ký được không và báo chi phí nhé.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-3 text-xs font-extrabold text-white hover:bg-orange-600 transition"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> Check qua Zalo
                    </a>
                    <a
                      href="#lien-he"
                      onClick={() => setSelectedDomainCandidate(dom.fullDomain)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-white/25 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/20 transition"
                    >
                      Chọn tên này
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: TIÊU CHUẨN THIẾT KẾ CHUYÊN SÂU */}
      <section id="tieu-chuan-thiet-ke" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            Đi sâu vào chất lượng thiết kế &amp; kỹ thuật
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
            4 tiêu chuẩn tạo nên một trang Web &amp; Landing Page thực sự &ldquo;xịn&rdquo;
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WEB_DESIGN_STANDARDS.map((std) => (
            <div
              key={std.code}
              className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-sm transition hover:border-cyan-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/90 space-y-2.5"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F2A4A] to-cyan-700 font-display text-xs font-extrabold text-white">
                {std.code}
              </span>
              <h3 className="font-display text-base font-extrabold text-[#0F2A4A] dark:text-white">
                {std.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {std.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: QUY TRÌNH 4 BƯỚC */}
      <section id="quy-trinh" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900/90 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Làm việc rõ ràng từng bước
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                Quy trình triển khai &amp; bàn giao trọn quyền
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" /> Bàn giao tên miền + mã nguồn + hướng dẫn sử dụng
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WEB_DELIVERY_WORKFLOW.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60 space-y-2"
              >
                <span className="inline-block rounded-lg bg-[#0F2A4A] px-2.5 py-1 text-[11px] font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                  {step.step}
                </span>
                <h3 className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM LIÊN HỆ RIÊNG */}
      <PrivateLeadSection
        sourceLabel="Trang Thiết kế Landing Page & Web (/thiet-ke-web)"
        heading="Trao đổi ý tưởng Web & kiểm tra Tên miền"
        subheading="Gửi mô tả ngắn ngành nghề hoặc tên miền bạn muốn kiểm tra, Việt Anh sẽ phản hồi nhanh qua Zalo kèm gợi ý bố cục và chi phí rõ ràng."
        interestOptions={interestOptions}
        selectedInterest={selectedInterest}
        onSelectInterest={setSelectedInterest}
        defaultRole={activeRole.modelTitle}
        roleInputLabel="Tên cửa hàng / Đơn vị / Nghề nghiệp"
        unitPlaceholder="VD: Giáo viên Toán, Tiệm Bánh Hoa Mai, Trung tâm Anh ngữ..."
        messagePlaceholder="VD: Mình thích mô hình #04 Web Cửa hàng kèm tên miền .com và nút đặt đơn Zalo..."
        prefilledMessage={prefilledFormMessage}
        zaloDirectMessage={`Chào Việt Anh, mình quan tâm mô hình #${activeRole.orderNumber} (${activeRole.modelTitle}), muốn nhờ tư vấn làm website và chọn tên miền.`}
      />

      {/* MODAL CHỌN NHANH "BẠN LÀ AI?" (6 MÔ HÌNH) */}
      {roleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h3 className="font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white">
                  Bạn là ai? Chọn 1 trong 6 mô hình để xem giao diện 3D
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Mỗi mô hình có sẵn phối cảnh 3D, bản Demo Desktop/Mobile tiếng Việt và gợi ý tên miền.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoleModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WEB_ROLE_PROFILES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleSelectRole(role.id)}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                    role.id === selectedRoleId
                      ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/30'
                      : 'border-slate-200 bg-white hover:border-cyan-500/60 dark:border-slate-800 dark:bg-slate-950'
                  }`}
                >
                  <img
                    src={role.image}
                    alt={role.modelTitle}
                    className="h-16 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-[#0F2A4A] px-1.5 py-0.5 text-[10px] font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                        #{role.orderNumber}
                      </span>
                      <span className="text-[11px] font-bold text-orange-600 dark:text-orange-400">
                        {role.badge}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                      {role.modelTitle}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 line-clamp-2 dark:text-slate-400">
                      {role.headline}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL XEM TRƯỚC 3D & DEMO SỐNG (DESKTOP / MOBILE) */}
      {previewModalState && (
        <LiveDemoPreviewModal
          role={previewModalState.role}
          initialMode={previewModalState.mode}
          onClose={() => setPreviewModalState(null)}
          onSelectForOrder={(role) => {
            handleSelectRole(role.id);
            setPreviewModalState(null);
          }}
        />
      )}
    </PrivateServiceShell>
  );
}

export default WebDesignApp;
