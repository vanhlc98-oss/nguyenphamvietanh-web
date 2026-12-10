import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  Send,
  ShieldCheck,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { privateProfile } from '../data/privateServices';
import { submitLead } from '../utils/submitLead';

const GlobalAmbient3D = lazy(() => import('./GlobalAmbient3D'));

export type ServiceRouteKey =
  | 'thiet-ke-web'
  | 'bai-giang-dien-tu'
  | 'ke-toan-qlts'
  | 'tu-van-ai';

export const SERVICE_SWITCH_LINKS: {
  key: ServiceRouteKey;
  href: string;
  shortLabel: string;
}[] = [
  { key: 'thiet-ke-web', href: '/thiet-ke-web/', shortLabel: 'Web & Tên miền' },
  { key: 'bai-giang-dien-tu', href: '/bai-giang-dien-tu/', shortLabel: 'Bài giảng E-Learning' },
  { key: 'ke-toan-qlts', href: '/ke-toan-qlts/', shortLabel: 'Kế toán QLTS' },
  { key: 'tu-van-ai', href: '/tu-van-ai/', shortLabel: 'Tư vấn gói AI' },
];

export interface ServiceNavAnchor {
  href: string;
  label: string;
}

interface PrivateServiceShellProps {
  currentKey: ServiceRouteKey;
  headerSubtitle: string;
  navAnchors: ServiceNavAnchor[];
  roleButtonLabel?: string;
  onRoleButtonClick?: () => void;
  stickyCtaLabel?: string;
  stickyCtaHref?: string;
  children: React.ReactNode;
}

export function PrivateServiceShell({
  currentKey,
  headerSubtitle,
  navAnchors,
  roleButtonLabel,
  onRoleButtonClick,
  stickyCtaLabel = 'Nhận tư vấn',
  stickyCtaHref = '#lien-he',
  children,
}: PrivateServiceShellProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  return (
    <div id="top" className="relative min-h-screen bg-transparent text-slate-900 dark:text-slate-100">
      <Suspense fallback={null}>
        <GlobalAmbient3D darkMode={darkMode} />
      </Suspense>

      {/* Top Disclaimer Bar */}
      <div className="relative z-40 border-b border-amber-500/30 bg-amber-50/95 px-4 py-2 text-center text-xs font-semibold text-amber-900 backdrop-blur-md dark:bg-amber-950/60 dark:text-amber-200">
        <span>{privateProfile.disclaimerBanner}</span>{' '}
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 ml-1">
          <a
            href="/dich-vu-rieng/"
            className="inline-flex items-center gap-1 font-bold text-[#0F2A4A] underline dark:text-cyan-300"
          >
            ← Cổng 4 Dịch vụ Riêng
          </a>
          <span className="text-amber-700/50 dark:text-amber-300/40">|</span>
          <a
            href="/"
            className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:underline dark:text-slate-300"
          >
            Trang chính Hương Việt
          </a>
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#02040a]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex min-w-0 flex-1 items-center gap-2.5 lg:flex-initial lg:shrink-0">
            <img
              src={privateProfile.portraitUrl}
              alt={privateProfile.name}
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover object-top ring-2 ring-orange-500/70"
            />
            <div className="min-w-0">
              <div className="truncate font-display text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white">
                {privateProfile.name}
              </div>
              <div className="truncate text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                {headerSubtitle}
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
            {navAnchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
            {roleButtonLabel && onRoleButtonClick && (
              <button
                type="button"
                onClick={onRoleButtonClick}
                className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-orange-500/35 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700 transition hover:bg-[#F97316] hover:text-white dark:border-orange-500/40 dark:bg-orange-500/15 dark:text-orange-300 dark:hover:bg-[#F97316] dark:hover:text-white"
              >
                <Users className="h-3.5 w-3.5 shrink-0" />
                <span>{roleButtonLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={privateProfile.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 text-xs font-extrabold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" /> Zalo {privateProfile.phoneDisplay}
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

        {/* Sub-bar chuyển nhanh giữa 4 màn hình dịch vụ riêng */}
        <div className="border-t border-slate-200/70 bg-slate-50/80 dark:border-slate-800/70 dark:bg-slate-900/60">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto no-scrollbar px-4 py-1.5 sm:px-6 lg:px-8">
            <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Dịch vụ riêng:
            </span>
            {SERVICE_SWITCH_LINKS.map((item) => {
              const active = item.key === currentKey;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-[#0F2A4A] text-white shadow-xs dark:bg-cyan-500 dark:text-slate-950'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:border-cyan-500/50 hover:text-[#0F2A4A] dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {item.shortLabel}
                </a>
              );
            })}
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2.5 dark:border-slate-800 dark:bg-[#0B1222]">
            {navAnchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[42px] items-center text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {item.label}
              </a>
            ))}
            {roleButtonLabel && onRoleButtonClick && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRoleButtonClick();
                }}
                className="flex min-h-[42px] w-full items-center gap-2 text-sm font-bold text-orange-600 dark:text-orange-400"
              >
                <Users className="h-4 w-4" />
                {roleButtonLabel}
              </button>
            )}
            <a
              href="/dich-vu-rieng/"
              className="flex min-h-[42px] items-center gap-1.5 border-t border-slate-100 pt-2 text-sm font-bold text-cyan-700 dark:border-slate-800 dark:text-cyan-400"
            >
              <ArrowLeft className="h-4 w-4" /> Quay về Cổng 4 Dịch vụ Cá nhân
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-slate-50 px-4 py-8 pb-24 sm:pb-10 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#040814] dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {privateProfile.name} — Dịch vụ Cá nhân Độc lập ({headerSubtitle})
            </div>
            <div>
              Zalo {privateProfile.phoneDisplay} · Email {privateProfile.email} · Không thuộc phạm vi hợp đồng Hương Việt Group.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/dich-vu-rieng/" className="font-bold text-[#0F2A4A] hover:underline dark:text-cyan-400">
              Cổng 4 Dịch vụ riêng
            </a>
            <a href="/" className="font-semibold text-cyan-700 hover:underline dark:text-cyan-400">
              Trang chính Hệ sinh thái →
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom CTA Bar on Mobile */}
      <div className="fixed bottom-3 right-3 left-3 z-40 flex items-center justify-end gap-2 sm:left-auto sm:bottom-5 sm:right-5 pointer-events-none">
        <a
          href={stickyCtaHref}
          className="pointer-events-auto inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border border-slate-200 bg-white/95 px-3.5 text-[11px] sm:px-4 sm:text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md transition hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-white"
        >
          {stickyCtaLabel}
        </a>
        <a
          href={privateProfile.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#F97316] px-3.5 text-[11px] sm:px-4 sm:text-xs font-extrabold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-600"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          Zalo {privateProfile.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

interface PrivateLeadSectionProps {
  sourceLabel: string;
  heading: string;
  subheading: string;
  interestOptions: string[];
  selectedInterest: string;
  onSelectInterest: (val: string) => void;
  defaultRole?: string;
  roleInputLabel?: string;
  unitPlaceholder?: string;
  messagePlaceholder: string;
  prefilledMessage?: string;
  zaloDirectMessage: string;
}

export function PrivateLeadSection({
  sourceLabel,
  heading,
  subheading,
  interestOptions,
  selectedInterest,
  onSelectInterest,
  defaultRole = 'Khách hàng cá nhân',
  roleInputLabel = 'Đơn vị / Lĩnh vực (hoặc Tên cửa hàng)',
  unitPlaceholder = 'VD: Trường THPT A, UBND Xã B hoặc Shop Hoa Mai...',
  messagePlaceholder,
  prefilledMessage = '',
  zaloDirectMessage,
}: PrivateLeadSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [unit, setUnit] = useState('');
  const [message, setMessage] = useState(prefilledMessage);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    setError(false);
    try {
      await submitLead({
        name,
        phone,
        organization: unit,
        role: defaultRole,
        interest: selectedInterest,
        message,
        source: sourceLabel,
      });
      setSuccess(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${privateProfile.email}?subject=${encodeURIComponent(
    `[Dịch vụ Cá nhân] ${name} - ${phone}`
  )}&body=${encodeURIComponent(
    `Chào Việt Anh,\n\nMình cần trao đổi về: ${selectedInterest}\n- Họ tên: ${name}\n- SĐT/Zalo: ${phone}\n- Đơn vị/Lĩnh vực: ${unit || 'Chưa ghi rõ'}\n- Chi tiết: ${message || 'Không có'}`
  )}`;

  return (
    <section id="lien-he" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Báo rõ đầu việc &amp; chi phí trước khi làm
          </span>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            {heading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{subheading}</p>

          <div className="flex flex-col gap-3">
            <a
              href={`${privateProfile.zaloUrl}?text=${encodeURIComponent(zaloDirectMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
            >
              <MessageCircle className="h-4 w-4" /> Nhắn Zalo trực tiếp ({privateProfile.phoneDisplay})
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${privateProfile.email}`}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
            >
              <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" /> Gửi email: {privateProfile.email}
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/60 sm:p-6 lg:col-span-7">
          {success ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <CheckCircle2 className="mb-3 h-12 w-12 text-emerald-500" />
              <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                Đã tiếp nhận yêu cầu của bạn!
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                Thông tin đã được lưu. Việt Anh sẽ nhắn lại qua Zalo <strong>{phone}</strong> sớm nhất để trao đổi chi tiết.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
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
                    Họ và tên *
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

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {roleInputLabel}
                </label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder={unitPlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Hạng mục quan tâm
                </label>
                <select
                  value={selectedInterest}
                  onChange={(e) => onSelectInterest(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {interestOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Mô tả ngắn nhu cầu của bạn
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={messagePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-amber-400/50 bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                  Không gửi tự động được, vui lòng bấm{' '}
                  <a href={mailtoHref} className="font-bold underline">
                    gửi email trực tiếp tại đây
                  </a>{' '}
                  hoặc nhắn Zalo {privateProfile.phoneDisplay}.
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 disabled:opacity-60 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Đang gửi thông tin...' : 'Gửi yêu cầu để Việt Anh liên hệ Zalo'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
