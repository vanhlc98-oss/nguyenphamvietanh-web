import React, { useState } from 'react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Eye,
  Lock,
  MessageCircle,
  Monitor,
  RotateCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { privateProfile } from '../data/privateServices';
import { WebRoleProfile } from '../data/webDesignService';

interface InteractiveHero3DStageProps {
  role: WebRoleProfile;
  domainSlug: string;
  onOpenLiveDemo: (role: WebRoleProfile, initialMode: '3d' | 'desktop' | 'mobile') => void;
}

export function InteractiveHero3DStage({
  role,
  domainSlug,
  onOpenLiveDemo,
}: InteractiveHero3DStageProps) {
  const [tilt, setTilt] = useState({ rx: 6, ry: -8 });
  const [is3DActive, setIs3DActive] = useState(true);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!is3DActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 16).toFixed(2)),
      ry: Number((px * 20).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt(is3DActive ? { rx: 6, ry: -8 } : { rx: 0, ry: 0 });
  };

  const previewUrl = `https://${domainSlug}${role.suggestedExtensions[0]?.ext || '.io.vn'}`;

  return (
    <div className="space-y-3">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative py-2 [perspective:1200px]"
      >
        <div
          style={{
            transform: is3DActive
              ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
              : 'rotateX(0deg) rotateY(0deg)',
            transformStyle: 'preserve-3d',
          }}
          className="relative rounded-3xl border border-slate-200/90 bg-white/95 p-3 shadow-[0_28px_60px_-20px_rgba(15,42,74,0.28)] transition-transform duration-300 ease-out dark:border-slate-700/80 dark:bg-slate-900/95"
        >
          {/* Browser chrome bar */}
          <div className="mb-2.5 flex items-center justify-between gap-2 px-1.5">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Lock className="h-3 w-3 shrink-0 text-emerald-500" />
              <span className="truncate">{previewUrl}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !is3DActive;
                setIs3DActive(next);
                setTilt(next ? { rx: 6, ry: -8 } : { rx: 0, ry: 0 });
              }}
              title="Bật/tắt góc nghiêng 3D"
              className="inline-flex h-7 items-center gap-1 rounded-full bg-cyan-50 px-2.5 text-[10px] font-extrabold text-cyan-800 hover:bg-cyan-100 dark:bg-cyan-500/20 dark:text-cyan-300"
            >
              <Box className="h-3 w-3" /> {is3DActive ? '3D ON' : '2D'}
            </button>
          </div>

          {/* Main 3D visual screen */}
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
            <img
              src={role.image}
              alt={role.imageAlt}
              className="h-full w-full object-cover transition-all duration-500"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2A4A]/55 via-transparent to-transparent" />

            {/* Top Left model pill */}
            <div
              style={{ transform: 'translateZ(36px)' }}
              className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0F2A4A] px-3 py-1 text-[11px] font-extrabold text-white shadow-lg ring-1 ring-white/20"
            >
              <span className="text-orange-400">#{role.orderNumber}</span>
              <span>{role.modelTitle}</span>
            </div>

            {/* Bottom floating 3D tags */}
            <div
              style={{ transform: 'translateZ(42px)' }}
              className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="flex flex-wrap gap-1.5">
                {role.liveDemo.floatingBadges.slice(0, 2).map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0F2A4A] shadow-md backdrop-blur-md"
                  >
                    <ShieldCheck className="h-3 w-3 text-emerald-600" /> {b}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenLiveDemo(role, 'desktop')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-lg hover:bg-orange-600 transition"
              >
                <Eye className="h-3.5 w-3.5" /> Mở Demo sống
              </button>
            </div>
          </div>

          {/* Interactive footer bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <RotateCw className="h-3 w-3 text-cyan-600" /> Rê chuột trên ảnh để xoay góc 3D
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenLiveDemo(role, 'desktop')}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#0F2A4A] hover:bg-cyan-50 dark:bg-slate-800 dark:text-slate-200"
              >
                <Monitor className="h-3 w-3 text-cyan-600" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => onOpenLiveDemo(role, 'mobile')}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#0F2A4A] hover:bg-orange-50 dark:bg-slate-800 dark:text-slate-200"
              >
                <Smartphone className="h-3 w-3 text-orange-500" /> Mobile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LiveMiniWebsitePreviewProps {
  role: WebRoleProfile;
  viewport: 'desktop' | 'mobile';
}

function LiveMiniWebsitePreview({ role, viewport }: LiveMiniWebsitePreviewProps) {
  const demo = role.liveDemo;
  const isMobile = viewport === 'mobile';

  return (
    <div className="flex justify-center rounded-2xl border border-slate-200 bg-slate-100/90 p-3 sm:p-5 dark:border-slate-800 dark:bg-slate-950/80">
      <div
        style={isMobile ? { maxWidth: '340px' } : undefined}
        className={`w-full overflow-hidden bg-white shadow-2xl transition-all duration-300 ${
          isMobile
            ? 'rounded-[28px] border-4 border-slate-900'
            : 'rounded-2xl border border-slate-300 dark:border-slate-700'
        }`}
      >
        {/* Mock Browser / Phone Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
          <div className="flex items-center gap-1.5">
            {!isMobile ? (
              <>
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </>
            ) : (
              <span className="font-bold text-slate-800">09:41</span>
            )}
          </div>
          <div className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-slate-600 shadow-2xs border border-slate-200">
            <Lock className="h-2.5 w-2.5 text-emerald-500" />
            <span>{demo.demoDomain}</span>
          </div>
          <span className="text-[10px] font-extrabold text-cyan-700">
            {isMobile ? 'Zalo Web' : '100% Live UI'}
          </span>
        </div>

        {/* Scrollable Miniature Live Website */}
        <div className="max-h-[470px] overflow-y-auto bg-white text-slate-900">
          {/* Mini Navbar */}
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
            <div className="min-w-0">
              <div className="truncate text-xs font-extrabold text-[#0F2A4A]">{demo.siteBrand}</div>
              <div className="truncate text-[10px] text-slate-500">{demo.siteSubBrand}</div>
            </div>
            <span className="shrink-0 rounded-lg bg-[#F97316] px-2.5 py-1 text-[10px] font-extrabold text-white">
              Nhắn Zalo
            </span>
          </div>

          {/* Mini Hero */}
          <div className={`bg-gradient-to-br ${demo.gradientHeader} px-4 py-6 text-white sm:px-6`}>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-200">
              <Sparkles className="h-3 w-3" /> {demo.heroBadge}
            </span>
            <h4
              className={`mt-2.5 font-display font-extrabold leading-snug ${
                isMobile ? 'text-base' : 'text-xl sm:text-2xl'
              }`}
            >
              {demo.heroTitle}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">{demo.heroDesc}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#F97316] px-3.5 py-2 text-[11px] font-extrabold text-white shadow-md">
                {demo.primaryCta} →
              </span>
              <span className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-[11px] font-bold text-white">
                {demo.secondaryCta}
              </span>
            </div>

            <div className={`mt-5 grid gap-2 ${isMobile ? 'grid-cols-3' : 'grid-cols-3 max-w-md'}`}>
              {demo.stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-xl border border-white/15 bg-white/10 p-2 text-center backdrop-blur-xs"
                >
                  <div className="text-xs font-extrabold text-white">{st.value}</div>
                  <div className="text-[9px] text-slate-200">{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mini Feature / Catalog Grid */}
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-extrabold text-[#0F2A4A]">{demo.sectionHeading}</div>
              <span className="text-[10px] font-bold text-cyan-700">Xem tất cả →</span>
            </div>

            <div className={`grid gap-2.5 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
              {demo.cards.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2"
                >
                  <div>
                    <span className="inline-block rounded-md bg-cyan-100 px-2 py-0.5 text-[9px] font-extrabold text-cyan-900">
                      {card.tag}
                    </span>
                    <div className="mt-1.5 text-xs font-extrabold text-[#0F2A4A] leading-snug">
                      {card.title}
                    </div>
                    <div className="mt-1 text-[10px] text-slate-500 leading-relaxed">
                      {card.meta}
                    </div>
                  </div>
                  {card.priceOrMetric && (
                    <div className="flex items-center justify-between border-t border-slate-200/80 pt-2">
                      <span className="text-[11px] font-extrabold text-orange-600">
                        {card.priceOrMetric}
                      </span>
                      <span className="rounded-md bg-[#0F2A4A] px-2 py-0.5 text-[9px] font-bold text-white">
                        Chọn
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mini Lead Capture Bar */}
            <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-bold text-[#0F2A4A]">
                Khách bấm gửi → Lưu ngay về Google Sheet &amp; báo qua Zalo của bạn
              </div>
              <span className="rounded-lg bg-[#F97316] px-3 py-1 text-[10px] font-extrabold text-white">
                Gửi yêu cầu ngay
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LiveDemoPreviewModalProps {
  role: WebRoleProfile;
  initialMode: '3d' | 'desktop' | 'mobile';
  onClose: () => void;
  onSelectForOrder: (role: WebRoleProfile) => void;
}

export function LiveDemoPreviewModal({
  role,
  initialMode,
  onClose,
  onSelectForOrder,
}: LiveDemoPreviewModalProps) {
  const [mode, setMode] = useState<'3d' | 'desktop' | 'mobile'>(initialMode);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-5 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-5">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="rounded-lg bg-[#0F2A4A] px-2.5 py-0.5 text-xs font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                MÔ HÌNH #{role.orderNumber}
              </span>
              <span className="text-xs font-bold text-orange-600 dark:text-orange-400">
                {role.badge}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
              {role.modelTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại xem mẫu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switch Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('3d')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold transition ${
                mode === '3d'
                  ? 'bg-[#0F2A4A] text-white shadow-sm dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-700 hover:bg-white/80 dark:text-slate-300'
              }`}
            >
              <Box className="h-3.5 w-3.5" /> Phối cảnh 3D &amp; Cấu trúc
            </button>
            <button
              type="button"
              onClick={() => setMode('desktop')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold transition ${
                mode === 'desktop'
                  ? 'bg-[#0F2A4A] text-white shadow-sm dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-700 hover:bg-white/80 dark:text-slate-300'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" /> Demo Desktop
            </button>
            <button
              type="button"
              onClick={() => setMode('mobile')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold transition ${
                mode === 'mobile'
                  ? 'bg-[#0F2A4A] text-white shadow-sm dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-700 hover:bg-white/80 dark:text-slate-300'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" /> Demo Mobile (Zalo)
            </button>
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {mode === '3d'
              ? 'Phối cảnh 3D sản phẩm & danh mục bàn giao'
              : 'Cuộn lên/xuống trực tiếp trong khung để xem bố cục mẫu tiếng Việt'}
          </span>
        </div>

        {/* Content Area */}
        {mode === '3d' ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-lg dark:border-slate-700">
                <img
                  src={role.image}
                  alt={role.imageAlt}
                  className="aspect-video w-full object-cover"
                />
              </div>

              <div className="rounded-2xl border border-cyan-500/20 bg-cyan-50/70 p-4 dark:bg-cyan-950/30 space-y-2">
                <div className="text-xs font-extrabold text-[#0F2A4A] dark:text-cyan-300">
                  Chiều sâu thiết kế riêng cho mô hình này:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                  {role.designDepthNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Các khối trang được thiết kế &amp; bàn giao:
              </div>
              <ol className="space-y-2">
                {role.sectionsIncluded.map((sec, idx) => (
                  <li
                    key={sec}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F2A4A] text-[10px] font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                      {idx + 1}
                    </span>
                    <span>{sec}</span>
                  </li>
                ))}
              </ol>

              <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 text-xs text-slate-700 dark:border-orange-500/30 dark:bg-orange-950/30 dark:text-slate-200">
                <strong>Tiến độ:</strong> {role.turnaround}
                <br />
                <strong>Chi phí:</strong> {role.pricingNote}
              </div>
            </div>
          </div>
        ) : (
          <LiveMiniWebsitePreview role={role} viewport={mode} />
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {role.liveDemo.floatingBadges.map((b) => (
              <span
                key={b}
                className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                ✓ {b}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`${privateProfile.zaloUrl}?text=${encodeURIComponent(
                `Chào Việt Anh, mình vừa xem demo mẫu #${role.orderNumber} (${role.modelTitle}) và muốn trao đổi thiết kế theo yêu cầu.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
            >
              <MessageCircle className="h-4 w-4 text-orange-500" /> Hỏi trực tiếp Zalo
            </a>
            <a
              href="#lien-he"
              onClick={() => onSelectForOrder(role)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 text-xs font-extrabold text-white shadow-md hover:bg-orange-600 transition"
            >
              Đặt thiết kế mẫu #{role.orderNumber} này <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
