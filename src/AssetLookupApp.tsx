import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  FileSpreadsheet,
  KeyRound,
  Lock,
  MessageCircle,
  Moon,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  Users,
} from 'lucide-react';
import { privateProfile } from './data/privateServices';
import {
  ASSET_LOG_CATEGORIES,
  AssetActivityStatus,
  PublicAssetUnit,
  SOFTWARE_CATALOG_META,
} from './types/publicAssets';
import { lookupPublicAssetUnit, LookupResponse } from './utils/assetPortalStorage';
import { GOOGLE_SHEETS_WEBHOOK_URL } from './utils/submitLead';

const GlobalAmbient3D = lazy(() => import('./components/GlobalAmbient3D'));

const STATUS_BADGE_MAP: Record<AssetActivityStatus, string> = {
  'Hoàn thành': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  'Đang xử lý': 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  'Chờ đơn vị ký': 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
};

const UNIT_TYPE_LABEL: Record<PublicAssetUnit['unitType'], string> = {
  'truong-hoc': 'Trường học',
  'xa-phuong': 'Phòng ban Xã / Phường',
  'phong-ban': 'Phòng ban Sở / Ban ngành',
};

interface CredentialRowProps {
  label: string;
  username: string;
  password: string;
  roleTag?: string;
}

function CredentialRow({ label, username, password, roleTag }: CredentialRowProps) {
  const [revealed, setRevealed] = useState(false);
  const [copiedField, setCopiedField] = useState<'user' | 'pass' | null>(null);

  const handleCopy = async (val: string, field: 'user' | 'pass') => {
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/70 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F2A4A] dark:text-cyan-300">
          <UserCheck className="h-3.5 w-3.5 text-cyan-600" /> {label}
        </span>
        {roleTag && (
          <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-extrabold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
            {roleTag}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {/* Username */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Tài khoản
            </div>
            <div className="truncate font-mono text-xs font-bold text-slate-900 dark:text-white">
              {username || 'Chưa cập nhật'}
            </div>
          </div>
          {username && (
            <button
              type="button"
              onClick={() => handleCopy(username, 'user')}
              title="Sao chép tài khoản"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {copiedField === 'user' ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>

        {/* Password */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Mật khẩu
            </div>
            <div className="truncate font-mono text-xs font-bold text-slate-900 dark:text-white">
              {password ? (revealed ? password : '••••••••••') : 'Chưa cập nhật'}
            </div>
          </div>
          {password && (
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setRevealed((prev) => !prev)}
                title={revealed ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                aria-label={revealed ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-600 dark:bg-slate-800 dark:text-slate-300"
              >
                {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => handleCopy(password, 'pass')}
                title="Sao chép mật khẩu"
                aria-label="Sao chép mật khẩu"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {copiedField === 'pass' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function AssetLookupApp() {
  const [darkMode, setDarkMode] = useState(false);

  const [phoneInput, setPhoneInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [activeQuery, setActiveQuery] = useState<{
    unitCode?: string;
    phone?: string;
    pin?: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LookupResponse | null>(null);

  // Filters inside unit dashboard
  const [logCategoryFilter, setLogCategoryFilter] = useState<string>('Tất cả');
  const [logKeyword, setLogKeyword] = useState('');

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

  const executeLookup = async (query: { unitCode?: string; phone?: string; pin?: string }) => {
    setLoading(true);
    setActiveQuery(query);
    try {
      const res = await lookupPublicAssetUnit(GOOGLE_SHEETS_WEBHOOK_URL, query);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const donvi = params.get('donvi') || params.get('unit') || '';
    const sdt = params.get('sdt') || params.get('phone') || '';
    if (donvi.trim()) {
      void executeLookup({ unitCode: donvi.trim() });
    } else if (sdt.trim()) {
      setPhoneInput(sdt.trim());
      void executeLookup({ phone: sdt.trim() });
    }
  }, []);

  const handlePhoneSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    void executeLookup({ phone: phoneInput.trim() });
  };

  const handlePinUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeQuery || !pinInput.trim()) return;
    void executeLookup({ ...activeQuery, pin: pinInput.trim() });
  };

  const handleResetLookup = () => {
    setResult(null);
    setActiveQuery(null);
    setPinInput('');
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const foundUnit = result?.status === 'found' ? result.unit : null;

  const activeSoftwareCards = useMemo(() => {
    if (!foundUnit) return [];
    const list: {
      key: string;
      name: string;
      banner: string;
      bannerAlt: string;
      tag: string;
      assetCount: number;
      ccdcCount: number;
      note?: string;
      portalUrl?: string;
      isDualCsdl?: boolean;
      leader?: { username: string; password: string };
      specialist?: { username: string; password: string };
      singleAccount?: { username: string; password: string };
    }[] = [];

    const sw = foundUnit.softwares;
    if (sw.tongKiemKe.enabled) {
      list.push({
        key: 'tongKiemKe',
        name: SOFTWARE_CATALOG_META.tongKiemKe.name,
        banner: SOFTWARE_CATALOG_META.tongKiemKe.banner,
        bannerAlt: SOFTWARE_CATALOG_META.tongKiemKe.bannerAlt,
        tag: SOFTWARE_CATALOG_META.tongKiemKe.tag,
        assetCount: sw.tongKiemKe.assetCount,
        ccdcCount: sw.tongKiemKe.ccdcCount,
        note: sw.tongKiemKe.note,
        portalUrl: sw.tongKiemKe.portalUrl,
        singleAccount: {
          username: sw.tongKiemKe.username,
          password: sw.tongKiemKe.password,
        },
      });
    }
    if (sw.csdlSo.enabled) {
      list.push({
        key: 'csdlSo',
        name: SOFTWARE_CATALOG_META.csdlSo.name,
        banner: SOFTWARE_CATALOG_META.csdlSo.banner,
        bannerAlt: SOFTWARE_CATALOG_META.csdlSo.bannerAlt,
        tag: SOFTWARE_CATALOG_META.csdlSo.tag,
        assetCount: sw.csdlSo.assetCount,
        ccdcCount: sw.csdlSo.ccdcCount,
        note: sw.csdlSo.note,
        portalUrl: sw.csdlSo.portalUrl,
        isDualCsdl: true,
        leader: sw.csdlSo.leaderAccount,
        specialist: sw.csdlSo.specialistAccount,
      });
    }
    if (sw.gSolution.enabled) {
      list.push({
        key: 'gSolution',
        name: SOFTWARE_CATALOG_META.gSolution.name,
        banner: SOFTWARE_CATALOG_META.gSolution.banner,
        bannerAlt: SOFTWARE_CATALOG_META.gSolution.bannerAlt,
        tag: SOFTWARE_CATALOG_META.gSolution.tag,
        assetCount: sw.gSolution.assetCount,
        ccdcCount: sw.gSolution.ccdcCount,
        note: sw.gSolution.note,
        portalUrl: sw.gSolution.portalUrl,
        singleAccount: {
          username: sw.gSolution.username,
          password: sw.gSolution.password,
        },
      });
    }
    if (sw.misaQlts.enabled) {
      list.push({
        key: 'misaQlts',
        name: SOFTWARE_CATALOG_META.misaQlts.name,
        banner: SOFTWARE_CATALOG_META.misaQlts.banner,
        bannerAlt: SOFTWARE_CATALOG_META.misaQlts.bannerAlt,
        tag: SOFTWARE_CATALOG_META.misaQlts.tag,
        assetCount: sw.misaQlts.assetCount,
        ccdcCount: sw.misaQlts.ccdcCount,
        note: sw.misaQlts.note,
        portalUrl: sw.misaQlts.portalUrl,
        singleAccount: {
          username: sw.misaQlts.username,
          password: sw.misaQlts.password,
        },
      });
    }
    if (sw.otherSoftware?.enabled) {
      list.push({
        key: 'otherSoftware',
        name: sw.otherSoftware.softwareName || 'Phần mềm Quản lý Tài sản khác',
        banner: '/assets/mockup-qlts-ke-toan.webp',
        bannerAlt: sw.otherSoftware.softwareName || 'Phần mềm Quản lý Tài sản',
        tag: 'Phần mềm mở rộng theo đơn vị',
        assetCount: sw.otherSoftware.assetCount,
        ccdcCount: sw.otherSoftware.ccdcCount,
        note: sw.otherSoftware.note,
        portalUrl: sw.otherSoftware.portalUrl,
        singleAccount: {
          username: sw.otherSoftware.username,
          password: sw.otherSoftware.password,
        },
      });
    }
    return list;
  }, [foundUnit]);

  const primaryAssetTotal = useMemo(() => {
    if (activeSoftwareCards.length === 0) return 0;
    return Math.max(...activeSoftwareCards.map((c) => Number(c.assetCount) || 0));
  }, [activeSoftwareCards]);

  const filteredLogs = useMemo(() => {
    if (!foundUnit) return [];
    const q = logKeyword.trim().toLowerCase();
    return foundUnit.logs.filter((log) => {
      if (logCategoryFilter !== 'Tất cả' && log.category !== logCategoryFilter) return false;
      if (!q) return true;
      return `${log.title} ${log.detail} ${log.software} ${log.date}`.toLowerCase().includes(q);
    });
  }, [foundUnit, logCategoryFilter, logKeyword]);

  return (
    <div id="top" className="relative min-h-screen bg-transparent text-slate-900 dark:text-slate-100">
      <Suspense fallback={null}>
        <GlobalAmbient3D darkMode={darkMode} />
      </Suspense>

      {/* Top Bar */}
      <div className="relative z-40 border-b border-cyan-500/25 bg-[#0F2A4A] px-4 py-2 text-center text-xs font-semibold text-white">
        <span>Cổng Tra Cứu Hồ Sơ &amp; Tài Sản Công Dành Riêng Cho Đơn Vị Việt Anh Hỗ Trợ.</span>{' '}
        <a href="/moi-tai-san/" className="ml-1.5 font-bold text-amber-300 underline hover:text-white">
          Đơn vị mới muốn đăng ký hỗ trợ? Bấm tại đây →
        </a>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#02040a]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <a href="/ke-toan-qlts/" className="flex min-w-0 items-center gap-2.5">
            <img
              src={privateProfile.portraitUrl}
              alt={privateProfile.name}
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover object-top ring-2 ring-cyan-500/60"
            />
            <div className="min-w-0">
              <div className="truncate font-display text-sm sm:text-[15px] font-extrabold text-[#0F2A4A] dark:text-white">
                {privateProfile.name}
              </div>
              <div className="truncate text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                Tra cứu Tài sản công &amp; Nhật ký Nghiệp vụ
              </div>
            </div>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            {foundUnit && (
              <button
                type="button"
                onClick={handleResetLookup}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <Search className="h-3.5 w-3.5 text-cyan-600" />
                <span className="hidden sm:inline">Tra đơn vị khác</span>
              </button>
            )}
            <a
              href="/moi-tai-san/"
              className="hidden sm:inline-flex h-10 items-center gap-1 rounded-xl border border-orange-500/35 bg-orange-50 px-3 text-xs font-bold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300"
            >
              Mời dịch vụ trọn gói
            </a>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={privateProfile.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 text-xs font-extrabold text-white shadow-md hover:bg-orange-600"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Zalo {privateProfile.phoneDisplay}</span>
              <span className="sm:hidden">Zalo</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 lg:px-8">
        {/* ===============================================================
            STATE 1: CHƯA MỞ ĐƠN VỊ (CỔNG NHẬP SĐT)
            =============================================================== */}
        {!foundUnit && (
          <div className="mx-auto max-w-2xl space-y-6 pt-4">
            <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-9 space-y-6">
              <div className="space-y-2.5 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-50 px-3.5 py-1 text-xs font-extrabold text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-orange-500" /> Tra cứu nhanh qua Số điện thoại hoặc Link ghim Zalo
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white">
                  Tra Cứu Tài Khoản Phần Mềm &amp; Nhật Ký Tài Sản Công
                </h1>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Nhập <strong>Số điện thoại Kế toán / Hiệu trưởng</strong> đã đăng ký để xem tài khoản các phần mềm đang quản lý, số lượng tài sản và nhật ký nghiệp vụ phát sinh Việt Anh đã xử lý.
                </p>
              </div>

              {result?.status === 'pin_required' || result?.status === 'wrong_pin' ? (
                <form onSubmit={handlePinUnlock} className="space-y-4">
                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900">
                    Đơn vị <strong>{result.status === 'pin_required' ? result.unitName : 'này'}</strong> có bật mã bảo vệ riêng. Vui lòng nhập mã để mở thông tin tài khoản.
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Mã bảo vệ đơn vị
                    </label>
                    <input
                      type="password"
                      required
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="Nhập mã bảo vệ..."
                      className="min-h-[48px] w-full rounded-2xl border border-slate-300 bg-white px-4 text-sm font-bold dark:border-slate-700 dark:bg-slate-950"
                    />
                    {result.status === 'wrong_pin' && (
                      <p className="mt-1.5 text-xs font-bold text-rose-600">{result.message}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-5 text-sm font-extrabold text-white"
                    >
                      <KeyRound className="h-4 w-4" /> Mở hồ sơ đơn vị
                    </button>
                    <button
                      type="button"
                      onClick={handleResetLookup}
                      className="inline-flex min-h-[48px] items-center rounded-2xl border border-slate-300 px-4 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      Quay lại
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handlePhoneSearch} className="space-y-4">
                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="Nhập SĐT đã đăng ký (VD: 0364225665)"
                      className="min-h-[52px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 pr-4 pl-12 text-base font-bold text-slate-900 focus:border-[#0F2A4A] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  {result?.status === 'not_found' && (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300">
                      {result.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-6 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:opacity-60"
                  >
                    <Search className="h-4 w-4" />
                    {loading ? 'Đang tìm hồ sơ đơn vị...' : 'Tra cứu hồ sơ đơn vị ngay'}
                  </button>
                </form>
              )}

              <div className="border-t border-slate-100 pt-4 text-center space-y-2 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Muốn xem trước giao diện Dashboard mẫu?
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPhoneInput('0364225665');
                    void executeLookup({ phone: '0364225665' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-50 px-4 py-2 text-xs font-extrabold text-cyan-800 hover:bg-cyan-100 dark:bg-cyan-500/15 dark:text-cyan-300"
                >
                  <Sparkles className="h-3.5 w-3.5 text-orange-500" /> Mở nhanh hồ sơ mẫu (SĐT: 0364.225.665)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===============================================================
            STATE 2: ĐÃ MỞ ĐÚNG ĐƠN VỊ (DASHBOARD XỊN XÒ)
            =============================================================== */}
        {foundUnit && (
          <div className="space-y-8">
            {foundUnit.isDemo && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                <span>
                  Đây là <strong>Hồ sơ mẫu minh họa</strong> để bạn và đơn vị xem trước cấu trúc. Khi thêm trường thật trong <code>/admin/</code>, link riêng &amp; SĐT thật sẽ hiển thị dữ liệu của trường đó.
                </span>
                <a href="/moi-tai-san/" className="underline text-[#0F2A4A] dark:text-cyan-300">
                  Xem Link mời dịch vụ →
                </a>
              </div>
            )}

            {/* 1. LUXURY UNIT IDENTITY CARD */}
            <section className="overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0F2A4A] via-[#133660] to-slate-900 p-6 text-white shadow-2xl sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Huy hiệu nổi bật: Đơn vị Việt Anh hỗ trợ 2027 */}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 px-3.5 py-1 text-xs font-extrabold text-slate-950 shadow-lg">
                      <Award className="h-3.5 w-3.5" />
                      {foundUnit.supportBadge || 'Đơn vị Việt Anh hỗ trợ 2027'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-xs font-bold text-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {foundUnit.packageStatus}
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                      {UNIT_TYPE_LABEL[foundUnit.unitType]} · {foundUnit.areaLabel}
                    </span>
                  </div>

                  <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                    {foundUnit.unitName}
                  </h1>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                    {foundUnit.overviewNote}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-cyan-300" />
                      Phụ trách: <strong className="text-white">{foundUnit.contactName}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-orange-300" />
                      SĐT tra cứu: <strong className="text-white">{foundUnit.phones.join(' · ')}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-emerald-300" />
                      Cập nhật: <strong className="text-white">{foundUnit.updatedAt}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
                  <a
                    href={`${privateProfile.zaloUrl}?text=${encodeURIComponent(
                      `Chào Việt Anh, mình từ ${foundUnit.unitName} muốn báo phát sinh hoặc nhờ hỗ trợ nghiệp vụ Tài sản công.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 text-xs sm:text-sm font-extrabold text-white shadow-lg hover:bg-orange-600 transition"
                  >
                    <MessageCircle className="h-4 w-4" /> Nhắn Zalo báo phát sinh mới
                  </a>
                  <button
                    type="button"
                    onClick={handleResetLookup}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20 transition"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Tra cứu đơn vị khác
                  </button>
                </div>
              </div>

              {/* 4 KPI Summary Cards */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                  <div className="text-[11px] font-semibold text-cyan-200">
                    Tài sản đang theo dõi
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-white">
                    {primaryAssetTotal.toLocaleString('vi-VN')}
                  </div>
                  <div className="text-[10px] text-slate-300">Tài sản chuẩn hóa đồng bộ</div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                  <div className="text-[11px] font-semibold text-cyan-200">
                    Phần mềm đang vận hành
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-amber-300">
                    {activeSoftwareCards.length}
                  </div>
                  <div className="text-[10px] text-slate-300">Hệ thống đã cấu hình</div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                  <div className="text-[11px] font-semibold text-cyan-200">
                    Nghiệp vụ đã ghi nhận
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-emerald-300">
                    {foundUnit.logs.length}
                  </div>
                  <div className="text-[10px] text-slate-300">Tăng/giảm, TT 141, tờ trình...</div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                  <div className="text-[11px] font-semibold text-cyan-200">
                    Chế độ quy định
                  </div>
                  <div className="mt-1 font-display text-lg font-extrabold text-white">
                    TT 23 → TT 141
                  </div>
                  <div className="text-[10px] text-slate-300">Khớp chuẩn mới nhất</div>
                </div>
              </div>
            </section>

            {/* 2. DYNAMIC SOFTWARE ACCOUNTS GRID */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                    Thông tin phần mềm &amp; số lượng tài sản
                  </span>
                  <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                    Các phần mềm đang hỗ trợ cho {foundUnit.unitName} ({activeSoftwareCards.length})
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <Lock className="h-3.5 w-3.5 text-cyan-600" /> Bấm biểu tượng con mắt để mở xem mật khẩu
                </span>
              </div>

              {activeSoftwareCards.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                  Đơn vị chưa có phần mềm nào được tick kích hoạt trong bảng quản trị.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {activeSoftwareCards.map((card) => (
                    <div
                      key={card.key}
                      className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/95 shadow-xl dark:border-slate-800 dark:bg-slate-900/95"
                    >
                      {/* Banner Header (3 uploaded banners + MISA banner) */}
                      <div className="relative flex h-28 items-center justify-center overflow-hidden border-b border-slate-200 bg-[#0F2A4A]/5 p-2.5 dark:border-slate-800 dark:bg-slate-950">
                        <img
                          src={card.banner}
                          alt={card.bannerAlt}
                          className="max-h-full w-full rounded-xl object-contain"
                        />
                        <span className="absolute top-2.5 right-2.5 rounded-full bg-[#0F2A4A]/90 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                          {card.tag}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="font-display text-lg font-extrabold text-[#0F2A4A] dark:text-white">
                              {card.name}
                            </h3>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <span className="rounded-xl bg-cyan-50 px-3 py-1 text-xs font-extrabold text-cyan-900 dark:bg-cyan-500/20 dark:text-cyan-300">
                                {card.assetCount.toLocaleString('vi-VN')} TSCĐ
                              </span>
                              {card.ccdcCount > 0 && (
                                <span className="rounded-xl bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                                  {card.ccdcCount.toLocaleString('vi-VN')} CCDC
                                </span>
                              )}
                            </div>
                          </div>

                          {card.isDualCsdl && card.leader && card.specialist ? (
                            <div className="space-y-2.5">
                              <CredentialRow
                                label="Tài khoản Lãnh đạo (Phê duyệt / Ký báo cáo)"
                                roleTag="Cấp Lãnh đạo"
                                username={card.leader.username}
                                password={card.leader.password}
                              />
                              <CredentialRow
                                label="Tài khoản Chuyên viên / Kế toán (Nhập liệu)"
                                roleTag="Cấp Chuyên viên"
                                username={card.specialist.username}
                                password={card.specialist.password}
                              />
                            </div>
                          ) : (
                            card.singleAccount && (
                              <CredentialRow
                                label="Thông tin đăng nhập phần mềm"
                                username={card.singleAccount.username}
                                password={card.singleAccount.password}
                              />
                            )
                          )}
                        </div>

                        {(card.note || card.portalUrl) && (
                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                            <span className="text-slate-600 dark:text-slate-300">
                              {card.note && (
                                <>
                                  <strong className="text-[#0F2A4A] dark:text-white">Ghi chú:</strong>{' '}
                                  {card.note}
                                </>
                              )}
                            </span>
                            {card.portalUrl && (
                              <a
                                href={card.portalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-extrabold text-cyan-700 hover:underline dark:text-cyan-400"
                              >
                                Mở phần mềm <ArrowRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 3. NHẬT KÝ NGHIỆP VỤ & PHÁT SINH THEO NGÀY */}
            <section className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900/95 sm:p-7 space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                    <FileSpreadsheet className="h-3.5 w-3.5" /> Sổ theo dõi nghiệp vụ phát sinh
                  </span>
                  <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                    Nhật ký công việc &amp; phát sinh Việt Anh đã xử lý ({foundUnit.logs.length})
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={logKeyword}
                    onChange={(e) => setLogKeyword(e.target.value)}
                    placeholder="Tìm việc làm, tờ trình, ngày..."
                    className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  <select
                    value={logCategoryFilter}
                    onChange={(e) => setLogCategoryFilter(e.target.value)}
                    className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    <option value="Tất cả">Tất cả nghiệp vụ</option>
                    {ASSET_LOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredLogs.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-xs sm:text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950">
                  Không có nhật ký nghiệp vụ khớp bộ lọc hiện tại.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredLogs.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 transition hover:border-cyan-500/50 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#0F2A4A] px-2.5 py-1 text-[11px] font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                            <Calendar className="h-3 w-3" /> {log.date}
                          </span>
                          <span className="rounded-lg bg-cyan-50 px-2.5 py-1 text-[11px] font-bold text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300">
                            {log.category}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            · {log.software}
                          </span>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${
                            STATUS_BADGE_MAP[log.status]
                          }`}
                        >
                          {log.status}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white">
                        {log.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {log.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <footer className="relative z-10 border-t border-slate-200 bg-slate-50 px-4 py-7 pb-24 sm:pb-9 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#040814] dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span className="font-bold text-slate-800 dark:text-slate-200">
              {privateProfile.name} — Cổng Tra cứu Tài sản công Đơn vị
            </span>{' '}
            · Zalo {privateProfile.phoneDisplay}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/ke-toan-qlts/" className="inline-flex items-center gap-1 font-bold text-[#0F2A4A] hover:underline dark:text-cyan-400">
              <ArrowLeft className="h-3.5 w-3.5" /> Dịch vụ Kế toán QLTS
            </a>
            <a href="/moi-tai-san/" className="font-semibold text-orange-600 hover:underline">
              Link Mời dịch vụ trọn gói →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AssetLookupApp;
