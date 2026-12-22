import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import {
  MessageCircle,
  Download,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Send,
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  BookOpen,
  Sparkles,
  Calendar,
  MapPin,
  Wand2,
  FileText,
  BarChart3,
  Layers,
  Award,
  Cpu,
  PlayCircle,
} from 'lucide-react';
import {
  expertProfile,
  heroStats,
  heroStatsFootnote,
  heroLogos,
  whyOnlineSection,
  lecturerSection,
  practicalOutcomesSection,
  productSummaries,
  productDrawers,
  companyResourceShowcase,
  aiUtilityItems,
  trainingProgramCards,
  optionalProgramBanners,
  programDrawers,
  journeyStages,
  milestonePosts,
  faqItems,
  formRoleOptions,
  formInterestOptions,
  FieldEventItem,
} from './data/content';
import DetailDrawer from './components/DetailDrawer';
import { MobileSnapRow } from './components/MobileSnapRow';
import { submitLead } from './utils/submitLead';
import {
  AdminFieldEventItem,
  NewsSectionConfig,
  loadLocalNewsState,
  fetchPublishedNewsFromCloud,
} from './utils/newsStorage';

const GlobalAmbient3D = lazy(() => import('./components/GlobalAmbient3D'));

type ActiveDrawerState =
  | { kind: 'product'; id: 'avina' | 'intestai' | 'cls' }
  | { kind: 'program'; id: 'goi-cds' | 'lanh-dao' | 'ai-ccvc' }
  | { kind: 'event'; item: FieldEventItem }
  | null;

type ProgramAnchorId = 'cong-chuc' | 'giao-vien' | 'lanh-dao';

const PROGRAM_ANCHOR_TO_INTEREST: Record<ProgramAnchorId, string> = {
  'cong-chuc': 'Kỹ năng AI cho Công chức, Viên chức',
  'giao-vien': 'Gói Chuyển đổi số Trường học',
  'lanh-dao': 'Lãnh đạo & Cốt cán trường học',
};

const PROGRAM_ANCHOR_TO_ROLE: Record<ProgramAnchorId, string> = {
  'cong-chuc': 'Công chức, viên chức',
  'giao-vien': 'Giáo viên/Tổ trưởng',
  'lanh-dao': 'Ban Giám hiệu',
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_GA_ID?.trim() || '';

function trackGaEvent(eventName: string, params?: Record<string, string>) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn hoặc chưa tải xong gtag
  }
}

const floatingCardClass =
  'flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 shadow-[0_14px_34px_-10px_rgba(15,42,74,0.14)] ring-1 ring-slate-200/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-12px_rgba(15,42,74,0.22)] dark:border-slate-800 dark:bg-slate-900/90 dark:ring-white/10 dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)]';

export function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawerState>(null);
  const [activeJourneyTab, setActiveJourneyTab] = useState<'cong-chuc' | 'giao-vien' | 'lanh-dao'>(
    'cong-chuc'
  );

  const initialNews = loadLocalNewsState();
  const [newsEvents, setNewsEvents] = useState<AdminFieldEventItem[]>(initialNews.events);
  const [newsConfig, setNewsConfig] = useState<NewsSectionConfig>(initialNews.config);

  useEffect(() => {
    if (!newsConfig.enableCloudSync || !newsConfig.appsScriptUrl) return;
    let active = true;
    fetchPublishedNewsFromCloud(newsConfig.appsScriptUrl).then((cloud) => {
      if (!active || !cloud) return;
      if (cloud.events.length > 0) setNewsEvents(cloud.events);
      if (cloud.config) {
        setNewsConfig((prev) => ({ ...prev, ...cloud.config }));
      }
    });
    return () => {
      active = false;
    };
  }, [newsConfig.enableCloudSync, newsConfig.appsScriptUrl]);

  const visibleNewsEvents = newsEvents
    .filter((ev) => !ev.hidden)
    .slice(0, newsConfig.maxVisible > 0 ? newsConfig.maxVisible : undefined);

  const headerRef = useRef<HTMLElement | null>(null);
  const [highlightedProgramAnchor, setHighlightedProgramAnchor] = useState<ProgramAnchorId | null>(null);
  const [pulseKey, setPulseKey] = useState(0);
  const entryHashRef = useRef<string>(typeof window !== 'undefined' ? window.location.hash || '' : '');

  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    organization: '',
    role: formRoleOptions[0],
    interest: formInterestOptions[0],
    note: '',
  });
  const [submittedPhone, setSubmittedPhone] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Khởi tạo GA4 nếu có VITE_GA_ID
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;
    if (typeof window.gtag === 'function') return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Đồng bộ biến CSS --header-height theo chiều cao thực của header cố định
  useEffect(() => {
    const updateHeaderHeight = () => {
      const h = headerRef.current?.getBoundingClientRect().height;
      if (h && h > 0) {
        document.documentElement.style.setProperty('--header-height', `${Math.ceil(h)}px`);
      }
    };
    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    return () => window.removeEventListener('resize', updateHeaderHeight);
  }, [mobileMenuOpen]);

  // Hàm cuộn mượt tới phần tử theo id (trừ chiều cao header)
  const scrollToElementById = useCallback((targetId: string) => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const performScroll = (el: HTMLElement, behavior: ScrollBehavior) => {
      const headerHeight = headerRef.current?.getBoundingClientRect().height || 72;
      const rect = el.getBoundingClientRect();
      const top = Math.max(0, rect.top + window.scrollY - headerHeight - 12);
      window.scrollTo({ top, behavior });
    };

    const existing = document.getElementById(targetId);
    if (existing) {
      requestAnimationFrame(() => {
        performScroll(existing, prefersReducedMotion ? 'auto' : 'smooth');
        // Hiệu chỉnh nhẹ sau 220ms nếu font/layout vừa ổn định xong
        window.setTimeout(() => {
          const currentEl = document.getElementById(targetId);
          if (!currentEl) return;
          const headerHeight = headerRef.current?.getBoundingClientRect().height || 72;
          const diff = Math.abs(currentEl.getBoundingClientRect().top - (headerHeight + 12));
          if (diff > 28) {
            performScroll(currentEl, prefersReducedMotion ? 'auto' : 'smooth');
          }
        }, 220);
      });
      return () => undefined;
    }

    // Chờ phần tử xuất hiện trong DOM (tối đa 3 giây)
    let cancelled = false;
    const observer = new MutationObserver(() => {
      if (cancelled) return;
      const found = document.getElementById(targetId);
      if (found) {
        observer.disconnect();
        cancelled = true;
        requestAnimationFrame(() => {
          performScroll(found, prefersReducedMotion ? 'auto' : 'smooth');
        });
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    const timeoutId = window.setTimeout(() => {
      if (!cancelled) {
        observer.disconnect();
        cancelled = true;
        // Hash lạ không tìm thấy phần tử -> về đầu trang, không lỗi
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 3000);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, []);

  // Hook xử lý hash khi tải trang và khi hashchange
  useEffect(() => {
    let cleanupScroll: (() => void) | undefined;

    const handleHashNavigation = () => {
      const rawHash = window.location.hash || '';
      if (rawHash && !entryHashRef.current) {
        entryHashRef.current = rawHash;
      }

      const cleanId = decodeURIComponent(rawHash.replace(/^#/, '').trim());
      if (!cleanId) {
        setHighlightedProgramAnchor(null);
        return;
      }

      if (cleanId === 'cong-chuc' || cleanId === 'giao-vien' || cleanId === 'lanh-dao') {
        setHighlightedProgramAnchor(cleanId);
        setPulseKey((prev) => prev + 1);
        setFormState((prev) => ({
          ...prev,
          interest: PROGRAM_ANCHOR_TO_INTEREST[cleanId],
          role: PROGRAM_ANCHOR_TO_ROLE[cleanId],
        }));
        trackGaEvent('xem_chuong_trinh', { hash: `#${cleanId}` });
      } else if (cleanId === 'chuong-trinh') {
        trackGaEvent('xem_chuong_trinh', { hash: '#chuong-trinh' });
      }

      if (cleanupScroll) cleanupScroll();
      cleanupScroll = scrollToElementById(cleanId);
    };

    // Chạy ngay khi tải trang
    if (window.location.hash && window.location.hash !== '#') {
      handleHashNavigation();
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    window.addEventListener('hashchange', handleHashNavigation);
    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
      if (cleanupScroll) cleanupScroll();
    };
  }, [scrollToElementById]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    const cleanId = href.replace(/^#/, '').trim();
    if (!cleanId) {
      e.preventDefault();
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    e.preventDefault();
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }
    if (cleanId === 'cong-chuc' || cleanId === 'giao-vien' || cleanId === 'lanh-dao') {
      setHighlightedProgramAnchor(cleanId);
      setPulseKey((prev) => prev + 1);
      setFormState((prev) => ({
        ...prev,
        interest: PROGRAM_ANCHOR_TO_INTEREST[cleanId],
        role: PROGRAM_ANCHOR_TO_ROLE[cleanId],
      }));
      trackGaEvent('xem_chuong_trinh', { hash: `#${cleanId}` });
    } else if (cleanId === 'chuong-trinh') {
      trackGaEvent('xem_chuong_trinh', { hash: '#chuong-trinh' });
    }
    scrollToElementById(cleanId);
  };

  const handleRequestQuote = (interestValue: string, zaloViTri?: string) => {
    if (zaloViTri) {
      trackGaEvent('click_zalo', { vi_tri: zaloViTri });
    }
    setFormState((prev) => ({ ...prev, interest: interestValue }));
    setActiveDrawer(null);
    if (window.location.hash !== '#lien-he') {
      window.history.pushState(null, '', '#lien-he');
    }
    scrollToElementById('lien-he');
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    const currentPhone = formState.phone.trim();

    const searchParams = new URLSearchParams(window.location.search);
    const utmSource = searchParams.get('utm_source') || '';
    const utmContent = searchParams.get('utm_content') || '';
    const enteredHash = window.location.hash || entryHashRef.current || '';
    const referrer = document.referrer || '';

    const sourceParts = [
      `hash=${enteredHash || 'none'}`,
      utmSource ? `utm_source=${utmSource}` : '',
      utmContent ? `utm_content=${utmContent}` : '',
      referrer ? `ref=${referrer}` : '',
    ].filter(Boolean);

    const sourceSuffix = `[nguồn: ${sourceParts.join(', ')}]`;
    const combinedMessage = formState.note.trim()
      ? `${formState.note.trim()} ${sourceSuffix}`
      : sourceSuffix;

    try {
      await submitLead({
        name: formState.name,
        phone: formState.phone,
        organization: formState.organization,
        role: formState.role,
        interest: formState.interest,
        message: combinedMessage,
        source: 'main',
        hash: enteredHash,
        utm_source: utmSource,
        utm_content: utmContent,
        referrer,
      });

      trackGaEvent('gui_form', { quan_tam: formState.interest });
      setSubmittedPhone(currentPhone || expertProfile.phoneDisplay);
      setFormStatus('success');
      setFormState((prev) => ({
        ...prev,
        name: '',
        phone: '',
        organization: '',
        note: '',
      }));
    } catch {
      setFormStatus('error');
    }
  };

  // Menu mới: Chương trình · Vì sao học online · Hành trình · Tiện ích AI · Sản phẩm · Kho tài nguyên · FAQ · Liên hệ
  const navItems = [
    { href: '#chuong-trinh', label: 'Chương trình' },
    { href: '#hoc-online', label: 'Vì sao học online' },
    { href: '#hanh-trinh', label: 'Hành trình' },
    { href: '#tien-ich-ai', label: 'Tiện ích AI' },
    { href: '#san-pham', label: 'Sản phẩm' },
    { href: '#bai-giang-mau', label: 'Kho tài nguyên' },
    { href: '#faq', label: 'FAQ' },
    { href: '#lien-he', label: 'Liên hệ' },
  ];

  const activeProductDetail =
    activeDrawer?.kind === 'product' ? productDrawers[activeDrawer.id] : null;
  const activeProgramDetail =
    activeDrawer?.kind === 'program' ? programDrawers[activeDrawer.id] : null;
  const activeEventDetail = activeDrawer?.kind === 'event' ? activeDrawer.item : null;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-slate-900 dark:bg-[#02040a] dark:text-slate-100">
      {/* Hiệu ứng nền 3D (chạy liên tục trên >=768px, tắt trên <768px) */}
      <Suspense fallback={null}>
        <GlobalAmbient3D darkMode={darkMode} />
      </Suspense>

      {/* =================================================================
          HEADER CỐ ĐỊNH
          ================================================================= */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#02040a]/95"
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-5 lg:px-6 2xl:px-8">
          <a
            href="#"
            onClick={(e) => handleAnchorClick(e, '#')}
            className="flex shrink-0 items-center gap-2.5 group"
          >
            <img
              src={expertProfile.portraitUrl}
              alt={expertProfile.portraitAlt}
              width={40}
              height={40}
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover ring-2 ring-brand-teal/20"
            />
            <div className="leading-tight">
              <div className="whitespace-nowrap text-sm sm:text-[15px] font-extrabold text-[#0F2A4A] dark:text-white group-hover:text-brand-teal transition-colors">
                {expertProfile.name}
              </div>
              <div className="whitespace-nowrap text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-400">
                Trưởng phòng Chuyển đổi số
                <span className="hidden 2xl:inline"> · Hương Việt Group</span>
              </div>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-2.5 2xl:gap-4 text-[13px] font-semibold text-slate-700 dark:text-slate-300">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="whitespace-nowrap transition-colors hover:text-brand-teal dark:hover:text-sky-400"
              >
                {item.label}
              </a>
            ))}
            <a
              href={expertProfile.privatePageUrl}
              className="whitespace-nowrap text-xs font-medium text-slate-400 transition-colors hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300"
            >
              Dịch vụ cá nhân
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 sm:p-2.5 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#lien-he"
              onClick={(e) => handleAnchorClick(e, '#lien-he')}
              className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl bg-brand-orange px-3.5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
            >
              Nhận tư vấn
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Mở menu điều hướng"
              className="xl:hidden rounded-xl border border-slate-200 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-3.5 space-y-1.5 dark:border-slate-800 dark:bg-slate-950">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleAnchorClick(e, item.href);
                }}
                className="block rounded-xl px-3 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                {item.label}
              </a>
            ))}
            <a
              href={expertProfile.privatePageUrl}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3 py-1.5 text-sm font-medium text-slate-400 hover:bg-slate-50 dark:text-slate-500 dark:hover:bg-slate-900"
            >
              Dịch vụ cá nhân
            </a>
            <div className="pt-1.5">
              <a
                href="#lien-he"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleAnchorClick(e, '#lien-he');
                }}
                className="flex w-full items-center justify-center rounded-xl bg-brand-orange px-4 py-2.5 text-base font-bold text-white"
              >
                Nhận tư vấn
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =================================================================
          MỤC 1. HERO (Trên điện thoại <= 85% màn hình để thấy hàng đầu #chuong-trinh)
          ================================================================= */}
      <section className="relative z-10 pt-3.5 pb-5 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Cột trái */}
            <div className="lg:col-span-6 space-y-3 sm:space-y-5">
              <div className="inline-flex items-center rounded-full border border-brand-teal/25 bg-brand-teal/5 px-3 py-1 text-xs sm:text-sm font-bold text-brand-teal dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                {expertProfile.heroEyebrow}
              </div>

              <h1 className="text-[22px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.22] text-[#0F2A4A] dark:text-white">
                {expertProfile.heroH1}
              </h1>

              <p className="max-w-prose text-[15px] sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                {expertProfile.heroSub}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#chuong-trinh"
                  onClick={(e) => handleAnchorClick(e, '#chuong-trinh')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 sm:px-6 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  Chọn chương trình
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={expertProfile.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGaEvent('click_zalo', { vi_tri: 'hero' })}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 sm:px-6 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition hover:bg-orange-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  Nhắn Zalo tư vấn
                </a>
              </div>

              {/* Bảng 4 số liệu */}
              <div className="pt-1 space-y-1.5">
                <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl sm:rounded-2xl border border-slate-200/90 bg-white/95 px-1.5 py-2 sm:px-3 sm:py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900/90"
                    >
                      <div className="text-[12px] sm:text-[18px] xl:text-[19px] font-extrabold tracking-tight text-[#0F2A4A] dark:text-white font-display">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-[10px] sm:text-xs font-medium leading-tight text-slate-600 dark:text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] sm:text-xs italic text-slate-500 dark:text-slate-400 max-w-prose">
                  {heroStatsFootnote}
                </p>
              </div>
            </div>

            {/* Cột phải: ca-nhan.webp + Dải logo hệ sinh thái (thu gọn chiều cao trên điện thoại) */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-xl rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white/95 p-2.5 sm:p-4 shadow-[0_16px_40px_-12px_rgba(15,42,74,0.16)] ring-1 ring-slate-200/60 dark:border-slate-800 dark:bg-slate-900/90 dark:ring-white/10">
                <div className="overflow-hidden rounded-xl sm:rounded-2xl bg-slate-100 dark:bg-slate-950">
                  <img
                    src={expertProfile.portraitUrl}
                    alt={expertProfile.portraitAlt}
                    width={960}
                    height={720}
                    className="h-36 sm:h-auto w-full object-cover object-top sm:aspect-[4/3]"
                  />
                </div>

                {/* Dải logo hệ sinh thái phần mềm công ty */}
                <div className="mt-2 sm:mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
                  {heroLogos.map((logo) => (
                    <div
                      key={logo.name}
                      className="flex h-9 sm:h-12 items-center justify-center rounded-lg sm:rounded-xl border border-slate-200/80 bg-white px-1.5 py-1 shadow-2xs dark:border-slate-700"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        width={100}
                        height={32}
                        className="max-h-6 sm:max-h-8 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 1.5. NỔI BẬT HƯƠNG VIỆT – CLS: BỘ 12 TIẾT CỐT LÕI & TỦ SÁCH AI (QĐ 2422)
          Nằm ngay dưới Hero Banner và ngay trên 3 chương trình chính
          ================================================================= */}
      <section
        id="hoc-lieu-ai-2422"
        className="relative z-10 border-t border-slate-200/70 bg-white/85 py-7 sm:py-10 dark:border-slate-800/70 dark:bg-[#040915]/85"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-[#0F2A4A] via-[#133863] to-cyan-900 p-5 sm:p-7 text-white shadow-xl">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F97316] px-3 py-0.5 text-[11px] font-extrabold text-white">
                    Mới · Hương Việt – CLS
                  </span>
                  <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold text-cyan-200">
                    QĐ 2422/QĐ-BGDĐT &amp; CV 5588 · GS.TS Lê Anh Vinh
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold leading-snug text-white">
                  Bộ Học Liệu 12 Tiết Cốt Lõi &amp; Tủ Sách Tương Tác Giáo Dục AI (Lớp 1–12)
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  Gỡ rối khâu soạn bài AI cho thầy cô: trọn bộ <strong>144 tài liệu</strong> (Slide, Kế hoạch bài dạy 45 phút, Phiếu học tập A4, Thẻ tình huống, Bao thư, Thuyết minh &amp; Phụ lục) tải về dùng ngay + tra cứu nhanh <strong>34 cổng Sở GD&amp;ĐT</strong> theo địa phương.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="/giao-duc-ai-12-tiet/"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition"
                  >
                    <span>Xem chi tiết Bộ 12 tiết &amp; Tủ sách</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="/giao-duc-ai-12-tiet/#cong-dia-phuong"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition"
                  >
                    Tra cứu 34 Cổng Tỉnh/Thành
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <a
                  href="/giao-duc-ai-12-tiet/"
                  className="group block overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-1.5 shadow-lg"
                >
                  <img
                    src="/assets/giao-duc-ai/kho-hoc-lieu-144.jpg"
                    alt="Kho học liệu 12 tiết cốt lõi Giáo dục AI do GS.TS Lê Anh Vinh biên soạn trên CLS"
                    loading="lazy"
                    className="aspect-video w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 2. #chuong-trinh (3 card chính: #cong-chuc, #giao-vien, #lanh-dao + hàng phụ Tỉnh/Thành)
          ================================================================= */}
      <section
        id="chuong-trinh"
        className="relative z-10 border-t border-slate-200/70 bg-slate-50/75 py-10 sm:py-16 dark:border-slate-800/70 dark:bg-slate-950/55"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-1.5 mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white">
              Ba chương trình, mỗi nhóm một lộ trình riêng
            </h2>
            <p className="max-w-prose text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Học trực tuyến trên CLS LMS, có kiểm tra và chứng nhận số.
            </p>
          </div>

          <div
            className="grid gap-6 items-stretch"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))' }}
          >
            {trainingProgramCards.map((prog) => {
              const isHighlighted = highlightedProgramAnchor === prog.anchorId;
              return (
                <div
                  key={`${prog.id}-${isHighlighted ? pulseKey : 0}`}
                  id={prog.anchorId}
                  className={`${floatingCardClass} overflow-hidden ${
                    isHighlighted
                      ? 'border-2 border-brand-orange ring-4 ring-brand-orange/25 dark:border-brand-orange animate-target-once'
                      : ''
                  }`}
                >
                  <div className="flex flex-1 flex-col">
                    {isHighlighted && (
                      <div className="bg-brand-orange px-4 py-1.5 text-center text-xs font-extrabold uppercase tracking-wider text-white">
                        Bạn đang xem chương trình này
                      </div>
                    )}

                    <div className="relative">
                      <img
                        src={prog.image}
                        alt={prog.imageAlt}
                        width={prog.imageWidth}
                        height={prog.imageHeight}
                        className="aspect-[16/9] w-full object-cover border-b border-slate-100 dark:border-slate-800"
                      />
                      {prog.badge && (
                        <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-brand-orange px-3 py-1 text-xs font-extrabold text-white shadow-md">
                          {prog.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      {/* Chip "Dành cho" chuyển từ mục Giải pháp sang */}
                      <div className="mb-2.5 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full border border-brand-teal/30 bg-brand-teal/10 px-3 py-1 text-xs font-bold text-brand-teal dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300">
                          {prog.audience}
                        </span>
                      </div>

                      <h3 className="text-xl font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                        {prog.title}
                      </h3>

                      <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300">
                        <span className="font-bold text-[#0F2A4A] dark:text-sky-300">
                          Mục đích &amp; Ý nghĩa:{' '}
                        </span>
                        {prog.purposeMeaning}
                      </div>

                      <ul className="mt-4 space-y-2 flex-1">
                        {prog.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {prog.sourceNote}
                      </div>
                    </div>
                  </div>

                  {/* Khối nút lưới 2x2: Xem chi tiết · Tải PDF · Nhắn Zalo · Vào học (chạm >= 44px) */}
                  <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 px-4 py-4 sm:px-6 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveDrawer({ kind: 'program', id: prog.id })}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 whitespace-nowrap"
                    >
                      Xem chi tiết
                    </button>
                    <a
                      href={prog.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackGaEvent('tai_pdf', { chuong_trinh: prog.title })}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5 shrink-0" /> Tải PDF
                    </a>
                    <a
                      href="#lien-he"
                      onClick={(e) => {
                        e.preventDefault();
                        handleRequestQuote(prog.title, `card_${prog.anchorId}`);
                      }}
                      className={`${
                        prog.portalUrl ? 'col-span-1' : 'col-span-2'
                      } inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-3 text-sm font-bold text-white hover:bg-orange-600 whitespace-nowrap`}
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" /> Nhắn Zalo
                    </a>
                    {prog.portalUrl && (
                      <a
                        href={prog.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackGaEvent('click_vao_hoc', { chuong_trinh: prog.title })}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border border-brand-teal/40 bg-brand-teal/5 px-3 text-sm font-bold text-brand-teal hover:bg-brand-teal/10 dark:text-sky-400 whitespace-nowrap"
                      >
                        Vào học <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-sm italic text-slate-600 dark:text-slate-400 max-w-prose">
            *Giá báo riêng theo từng đơn vị. Liên hệ để nhận báo giá cụ thể.
          </p>

          {/* Hàng phụ bên dưới: Chương trình theo kế hoạch từng Tỉnh/Thành */}
          <div className="mt-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F2A4A] dark:text-white">
                Chương trình theo kế hoạch từng Tỉnh/Thành
              </h3>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Nguồn: Chương trình bồi dưỡng địa phương trên hệ thống CLS LMS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {optionalProgramBanners.map((banner) => (
                <div
                  key={banner.caption}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <img
                    src={banner.src}
                    alt={banner.alt}
                    width={banner.width}
                    height={banner.height}
                    loading="lazy"
                    className="h-28 w-full sm:h-24 sm:w-36 shrink-0 rounded-xl border border-slate-200 object-cover dark:border-slate-700"
                  />
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <span className="inline-flex items-center rounded-full border border-orange-500/30 bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-orange-700 dark:border-orange-500/40 dark:bg-orange-950/50 dark:text-orange-300">
                      {banner.badge}
                    </span>
                    <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                      {banner.caption}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {banner.note}
                    </p>
                    <div className="pt-1">
                      <a
                        href="#lien-he"
                        onClick={(e) => {
                          e.preventDefault();
                          handleRequestQuote(
                            'Khóa Khung năng lực số / AI theo Tỉnh/Thành',
                            'card_tinh_thanh'
                          );
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2 text-sm font-bold text-white hover:bg-orange-600"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Nhắn Zalo tư vấn
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 3. #hoc-online — Hành trình học online + Chọn đối tượng + UI Mockup
          ================================================================= */}
      <section
        id="hoc-online"
        className="relative z-10 border-t border-slate-200/70 py-10 sm:py-14 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
              {whyOnlineSection.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {whyOnlineSection.sourceNote}
            </p>
          </div>

          {/* Khung chọn đối tượng / hành trình học kèm UI Mockup Video + Trắc nghiệm + Chứng nhận */}
          {(() => {
            const currentTab =
              whyOnlineSection.journeyTabs.find((t) => t.id === activeJourneyTab) ||
              whyOnlineSection.journeyTabs[0];
            return (
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-4 sm:p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-900/90">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
                  {/* Cột trái: Tab chọn đối tượng + 3 bước hành trình */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-brand-teal dark:text-sky-400">
                      Chọn đối tượng để xem hành trình học
                    </div>

                    <div
                      className="flex flex-wrap gap-2.5"
                      role="tablist"
                      aria-label="Chọn đối tượng học online"
                    >
                      {whyOnlineSection.journeyTabs.map((tab) => {
                        const isSelected = tab.id === activeJourneyTab;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveJourneyTab(tab.id)}
                            className={`inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2 text-sm font-bold transition ${
                              isSelected
                                ? 'bg-[#0F172A] text-white shadow-md dark:bg-sky-500 dark:text-slate-950'
                                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-teal/50 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-slate-200 leading-relaxed">
                      {currentTab.summary}
                    </p>

                    <ul className="space-y-2.5">
                      {currentTab.steps.map((step, sIdx) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-extrabold text-brand-teal dark:text-sky-300">
                            {sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1">
                      <a
                        href={currentTab.targetAnchor}
                        onClick={(e) => handleAnchorClick(e, currentTab.targetAnchor)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-600 transition"
                      >
                        Xem lộ trình {currentTab.label}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  {/* Cột phải: UI Mockup Video + Trắc nghiệm + Mẫu Chứng nhận hoàn thành */}
                  <div className="lg:col-span-6">
                    <div className="relative mx-auto overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-cyan-50/70 to-white p-2.5 sm:p-3 shadow-inner dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
                      <div className="aspect-video max-h-[220px] sm:max-h-[300px] w-full overflow-hidden rounded-xl bg-white/60 dark:bg-slate-950/60 flex items-center justify-center">
                        <img
                          src={whyOnlineSection.mockupImage}
                          alt={whyOnlineSection.mockupAlt}
                          width={1200}
                          height={669}
                          loading="lazy"
                          className="h-full w-full max-w-full object-contain"
                        />
                      </div>
                      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-[#0F172A] dark:text-slate-200">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                          <PlayCircle className="h-3.5 w-3.5 text-brand-teal" /> Bài giảng Video
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Trắc nghiệm online
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                          <Award className="h-3.5 w-3.5 text-[#F97316]" /> Chứng nhận số
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {whyOnlineSection.items.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 sm:p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90"
              >
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-teal/10 text-xs font-extrabold text-brand-teal dark:bg-sky-500/15 dark:text-sky-300">
                  0{idx + 1}
                </div>
                <h3 className="mt-2.5 text-base font-extrabold text-[#0F172A] dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 4. #giang-vien — Giảng viên đầu ngành (Ảnh nhỏ vừa phải lấy từ Web CLS + chữ gọn trong <= 1 màn hình điện thoại)
          ================================================================= */}
      <section
        id="giang-vien"
        className="relative z-10 border-t border-slate-200/70 bg-slate-50/75 py-8 sm:py-12 dark:border-slate-800/70 dark:bg-slate-950/55"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                {lecturerSection.title}
              </h2>
              <span className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                {lecturerSection.sourceNote}
              </span>
            </div>

            {/* Danh sách 5 PGS/TS khối AI - CNTT (ảnh tròn nhỏ 36px-40px vừa phải cạnh họ tên · đơn vị) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {lecturerSection.aiLecturers.map((lec) => (
                <div
                  key={lec.name}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-2.5 py-1.5 sm:px-3 sm:py-2 dark:border-slate-700/80 dark:bg-slate-800/70"
                >
                  <img
                    src={lec.avatar}
                    alt={lec.name}
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover object-top ring-1 ring-slate-200 bg-white dark:ring-slate-700"
                  />
                  <div className="min-w-0 leading-snug">
                    <span className="text-sm font-bold text-[#0F2A4A] dark:text-white">
                      {lec.name}
                    </span>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {' '}· {lec.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hội đồng 10 PGS/TS của chương trình Lãnh đạo & Cốt cán */}
            <div className="border-t border-slate-200/80 pt-3 dark:border-slate-800 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0F2A4A] dark:text-slate-200">
                {lecturerSection.councilNote}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-1.5 sm:gap-2">
                {lecturerSection.financeLecturers.map((fin) => (
                  <div
                    key={fin.name}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                  >
                    <img
                      src={fin.avatar}
                      alt={fin.name}
                      width={28}
                      height={28}
                      loading="lazy"
                      className="h-6 w-6 shrink-0 rounded-full object-cover object-top ring-1 ring-slate-200"
                    />
                    <div className="min-w-0 truncate">
                      <span className="font-bold text-[#0F2A4A] dark:text-white">{fin.name}</span>
                      <span className="text-slate-500 dark:text-slate-400"> · {fin.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 5. #lam-duoc-gi — Học xong, sáng mai đi làm đã dùng được
          ================================================================= */}
      <section
        id="lam-duoc-gi"
        className="relative z-10 border-t border-slate-200/70 py-10 sm:py-14 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white">
              {practicalOutcomesSection.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {practicalOutcomesSection.sourceNote}
            </p>
          </div>

          {/* 3 thẻ giá trị đầu ra: Icon 48x48px bo góc + trượt ngang mượt trên Mobile */}
          <MobileSnapRow
            itemCount={practicalOutcomesSection.columns.length}
            desktopGridClass="md:grid-cols-3 md:gap-5"
            ariaLabel="Ba giá trị thực hành sau khóa học"
          >
            {practicalOutcomesSection.columns.map((col, idx) => (
              <div
                key={col}
                className="w-[82%] shrink-0 snap-start md:w-auto flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-4 sm:p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
                      idx === 0
                        ? 'bg-gradient-to-br from-cyan-500 to-sky-600 text-white'
                        : idx === 1
                          ? 'bg-gradient-to-br from-[#F97316] to-amber-500 text-white'
                          : 'bg-gradient-to-br from-[#0F172A] to-sky-700 text-white'
                    }`}
                  >
                    {idx === 0 ? (
                      <Wand2 className="h-6 w-6" />
                    ) : idx === 1 ? (
                      <FileText className="h-6 w-6" />
                    ) : (
                      <BarChart3 className="h-6 w-6" />
                    )}
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    0{idx + 1}
                  </span>
                </div>
                <div className="text-[15px] sm:text-base font-extrabold text-[#0F172A] dark:text-white leading-relaxed">
                  {col}
                </div>
              </div>
            ))}
          </MobileSnapRow>

          {/* Khung 2 cột Thủ công vs Có AI hỗ trợ */}
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-extrabold uppercase tracking-wider text-[#0F2A4A] dark:text-sky-300">
                So sánh quy trình xử lý công việc
              </span>
              <span className="inline-flex items-center rounded-full border border-slate-300 bg-white px-3 py-0.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {practicalOutcomesSection.comparisonNote}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {practicalOutcomesSection.manualLabel}
                </div>
                <p className="mt-1.5 text-base font-semibold text-slate-700 dark:text-slate-300">
                  {practicalOutcomesSection.manualFlow}
                </p>
              </div>

              <div className="rounded-xl border border-brand-teal/40 bg-brand-teal/5 p-4 dark:border-sky-500/40 dark:bg-sky-500/10">
                <div className="text-xs font-extrabold uppercase tracking-wider text-brand-teal dark:text-sky-300">
                  {practicalOutcomesSection.aiLabel}
                </div>
                <p className="mt-1.5 text-base font-bold text-[#0F2A4A] dark:text-white">
                  {practicalOutcomesSection.aiFlow}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
              <p className="text-base font-extrabold text-[#0F2A4A] dark:text-amber-300">
                “{practicalOutcomesSection.closingQuote}”
              </p>
              <a
                href={practicalOutcomesSection.ctaHref}
                onClick={(e) => handleAnchorClick(e, practicalOutcomesSection.ctaHref)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950"
              >
                <BookOpen className="h-4 w-4" />
                {practicalOutcomesSection.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 6. #hanh-trinh — Hành trình và tập huấn thực tế (nằm trước #tien-ich-ai và #san-pham)
          ================================================================= */}
      <section
        id="hanh-trinh"
        className="relative z-10 border-t border-slate-200/70 bg-slate-50/75 py-12 sm:py-16 dark:border-slate-800/70 dark:bg-slate-950/55"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white">
              5+ năm triển khai thực tế
            </h2>
          </div>

          <MobileSnapRow
            itemCount={journeyStages.length}
            desktopGridClass="md:grid-cols-3 md:gap-6"
            ariaLabel="Ba giai đoạn triển khai thực tế"
          >
            {journeyStages.map((item, idx) => (
              <div
                key={item.stage}
                className={`${floatingCardClass} w-[82%] shrink-0 snap-start md:w-auto p-4 sm:p-6`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md ${
                        idx === 0
                          ? 'bg-gradient-to-br from-cyan-500 to-sky-600 text-white'
                          : idx === 1
                            ? 'bg-gradient-to-br from-[#F97316] to-amber-500 text-white'
                            : 'bg-gradient-to-br from-[#0F172A] to-cyan-700 text-white'
                      }`}
                    >
                      {idx === 0 ? (
                        <Layers className="h-6 w-6" />
                      ) : idx === 1 ? (
                        <Award className="h-6 w-6" />
                      ) : (
                        <Cpu className="h-6 w-6" />
                      )}
                    </div>
                    <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-extrabold text-[#F97316]">
                      {item.stage}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-prose text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </MobileSnapRow>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                {newsConfig.sectionTitle}
              </h3>
              <p className="max-w-prose text-base text-slate-600 dark:text-slate-400">
                {newsConfig.sectionSubtitle}
              </p>
            </div>

            <MobileSnapRow
              itemCount={visibleNewsEvents.length}
              desktopGridClass="md:grid-cols-2 md:gap-6 md:items-stretch"
              ariaLabel="Hoạt động tập huấn thực tế tại cơ sở"
            >
              {visibleNewsEvents.map((ev) => (
                <div
                  key={ev.id}
                  className={`${floatingCardClass} w-[82%] shrink-0 snap-start md:w-auto overflow-hidden`}
                >
                  <div className="flex flex-1 flex-col">
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
                      <img
                        src={ev.images[0].src}
                        alt={ev.images[0].alt}
                        width={ev.images[0].width}
                        height={ev.images[0].height}
                        loading="lazy"
                        className={`h-full w-full object-cover ${ev.images[0].objectPosition ?? 'object-center'}`}
                      />
                      {ev.images.length > 1 && (
                        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                          +{ev.images.length - 1} ảnh
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-teal/10 px-2.5 py-1 text-brand-teal dark:bg-sky-500/15 dark:text-sky-300">
                          <Calendar className="h-3.5 w-3.5" />
                          {ev.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-brand-orange shrink-0" />
                          {ev.location}
                        </span>
                      </div>

                      <h4 className="text-lg font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                        {ev.title}
                      </h4>

                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {ev.summary}
                      </p>

                      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 flex-1 leading-relaxed">
                        {ev.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Nguồn: Bài đăng thực tế tại {ev.location} (Facebook cá nhân)
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 px-4 py-4 sm:px-6 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveDrawer({ kind: 'event', item: ev })}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-[#0F2A4A] hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                    >
                      Xem chi tiết
                    </button>
                    <a
                      href={ev.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F2A4A] px-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 whitespace-nowrap"
                    >
                      Bài Facebook <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              ))}
            </MobileSnapRow>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_12px_30px_-10px_rgba(15,42,74,0.12)] dark:border-slate-800 dark:bg-slate-900/90 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F2A4A] dark:text-white">
                Dấu ấn tập huấn &amp; hoạt động tiêu biểu (2023–2026)
              </h3>
              <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                Tổng hợp bài viết ghi nhận tại các địa phương và đơn vị
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {milestonePosts.map((post) => (
                <a
                  key={post.url}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 transition hover:-translate-y-0.5 hover:border-brand-teal/50 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-500/50 dark:hover:bg-slate-900"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="rounded-full bg-brand-orange/15 px-2.5 py-0.5 text-brand-orange">
                        {post.year}
                      </span>
                      <span className="text-brand-teal dark:text-sky-400">{post.location}</span>
                    </div>
                    <div className="text-base font-bold text-[#0F2A4A] group-hover:text-brand-teal dark:text-white dark:group-hover:text-sky-400">
                      {post.title}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {post.detail}
                    </p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2A4A] dark:text-sky-400">
                    {post.sourceLabel} <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 7. #tien-ich-ai — Tiện ích AI (Sổ tay hướng dẫn, Sổ tay Prompt)
          ================================================================= */}
      <section
        id="tien-ich-ai"
        className="relative z-10 border-t border-slate-200/70 py-12 sm:py-16 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-brand-teal/5 px-3.5 py-1 text-xs sm:text-sm font-bold text-brand-teal dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
              <BookOpen className="h-4 w-4" />
              Tiện ích &amp; Học liệu mở miễn phí
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white">
              Tiện ích Sổ tay AI &amp; Kho câu lệnh (Prompt) cho Nhà giáo
            </h2>
            <p className="max-w-3xl text-base text-slate-600 dark:text-slate-400">
              Tổng hợp sổ tay hướng dẫn chính thức và tài liệu gợi ý câu lệnh AI thực chiến giúp quý thầy/cô ứng dụng ngay vào giảng dạy, kiểm tra đánh giá và quản lý giáo dục.
            </p>
          </div>

          {/* Banner nổi bật dẫn sang Kho Prompt AI theo từng vai trò (/kho-prompt/) */}
          <div className="mb-7 overflow-hidden rounded-3xl border border-brand-orange/30 bg-gradient-to-br from-[#0F2A4A] via-[#133863] to-cyan-900 p-5 sm:p-7 text-white shadow-[0_18px_42px_-12px_rgba(15,42,74,0.32)]">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-extrabold text-amber-300 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Mới · 50 Prompt thực chiến có ô điền nhanh [...] &amp; chép 1 chạm
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold leading-snug text-white">
                  Kho Prompt AI theo Vai trò — Chọn đúng nghề, chép dùng ngay
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Vào trang chọn vai trò <strong className="text-white">“Bạn là ai?”</strong> hoặc bấm thẳng nhóm công việc bên dưới để mở bộ câu lệnh chuẩn CRAFT/RACE:
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href="/kho-prompt/#ke-toan"
                    className="inline-flex items-center gap-1 rounded-full border border-orange-300/40 bg-orange-500/20 px-3 py-1.5 text-xs sm:text-sm font-bold text-orange-100 transition hover:bg-brand-orange hover:text-white"
                  >
                    Kế toán viên (18)
                  </a>
                  <a
                    href="/kho-prompt/#giao-vien"
                    className="inline-flex items-center gap-1 rounded-full border border-cyan-300/40 bg-cyan-500/20 px-3 py-1.5 text-xs sm:text-sm font-bold text-cyan-100 transition hover:bg-cyan-500 hover:text-slate-950"
                  >
                    Giáo viên (12)
                  </a>
                  <a
                    href="/kho-prompt/#van-phong"
                    className="inline-flex items-center gap-1 rounded-full border border-indigo-300/40 bg-indigo-500/20 px-3 py-1.5 text-xs sm:text-sm font-bold text-indigo-100 transition hover:bg-indigo-500 hover:text-white"
                  >
                    Văn phòng / Công chức (10)
                  </a>
                  <a
                    href="/kho-prompt/#lanh-dao"
                    className="inline-flex items-center gap-1 rounded-full border border-emerald-300/40 bg-emerald-500/20 px-3 py-1.5 text-xs sm:text-sm font-bold text-emerald-100 transition hover:bg-emerald-500 hover:text-slate-950"
                  >
                    Lãnh đạo / Quản lý (10)
                  </a>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <a
                  href="/kho-prompt/"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-orange px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 whitespace-nowrap"
                >
                  <span>Mở Kho Prompt AI</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {aiUtilityItems.map((item) => (
              <div key={item.id} className={`${floatingCardClass} overflow-hidden`}>
                <div className="flex flex-1 flex-col">
                  <a
                    href={item.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-950 block"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                      Xem trực tuyến <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>

                  <div className="flex flex-1 flex-col p-6 space-y-4">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-bold text-brand-teal dark:bg-sky-500/15 dark:text-sky-300">
                        {item.badge}
                      </span>
                      <h3 className="mt-3 text-xl font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>

                    <ul className="space-y-2 flex-1">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 text-sm leading-relaxed text-slate-700 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-slate-200 space-y-1.5">
                      <p>{item.description}</p>
                      <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {item.sourceLabel}
                      </div>
                      <div className="pt-0.5 text-xs font-bold text-[#0F2A4A] dark:text-sky-300 break-all">
                        Link truy cập:{' '}
                        <a
                          href={item.primaryCta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-brand-orange"
                        >
                          {item.displayUrl}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`grid gap-2.5 border-t border-slate-100 px-6 py-4 dark:border-slate-800 ${
                    item.secondaryCta ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  <a
                    href={item.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-4 text-sm font-bold text-white shadow-sm hover:bg-orange-600 whitespace-nowrap"
                  >
                    <span>{item.primaryCta.label}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                  {item.secondaryCta && (
                    <a
                      href={item.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackGaEvent('tai_pdf', { chuong_trinh: item.title })}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-[#0F2A4A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{item.secondaryCta.label}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 8. #san-pham — Sản phẩm (Avina, InTestAI + LANTest, CLS)
          ================================================================= */}
      <section
        id="san-pham"
        className="relative z-10 border-t border-slate-200/70 bg-slate-50/75 py-12 sm:py-16 dark:border-slate-800/70 dark:bg-slate-950/55"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white">
              Bộ công cụ cho học liệu số và khảo thí
            </h2>
            <p className="max-w-prose text-base text-slate-600 dark:text-slate-400">
              Phần mềm bản quyền, kèm tập huấn và hỗ trợ kỹ thuật.
            </p>
          </div>

          <MobileSnapRow
            itemCount={productSummaries.length}
            desktopGridClass="md:grid-cols-3 md:gap-6 md:items-stretch"
            ariaLabel="Ba bộ công cụ phần mềm học liệu số và khảo thí"
          >
            {productSummaries.map((product, pIdx) => (
              <div
                key={product.id}
                className={`${floatingCardClass} w-[82%] shrink-0 snap-start md:w-auto overflow-hidden`}
              >
                <div className="flex flex-1 flex-col">
                  <div
                    className={`aspect-video w-full overflow-hidden border-b border-slate-100 dark:border-slate-800 ${
                      pIdx === 0
                        ? 'bg-gradient-to-br from-sky-50 via-cyan-50/80 to-white p-1.5 dark:from-slate-800 dark:to-slate-900'
                        : 'bg-white dark:bg-slate-900'
                    }`}
                  >
                    <img
                      src={product.screenshot}
                      alt={product.screenshotAlt}
                      width={1024}
                      height={549}
                      loading="lazy"
                      className={`h-full w-full max-w-full object-contain ${
                        pIdx === 0 ? 'rounded-lg shadow-sm' : ''
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <div className="flex h-9 flex-wrap items-center gap-2 mb-3 sm:mb-4">
                      {product.logos.map((logo) => (
                        <img
                          key={logo.alt}
                          src={logo.src}
                          alt={logo.alt}
                          width={120}
                          height={36}
                          loading="lazy"
                          className="h-7 w-auto object-contain rounded bg-white px-1.5 py-0.5"
                        />
                      ))}
                    </div>

                    <div className="md:min-h-[88px]">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white leading-snug">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 max-w-prose text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {product.summary}
                      </p>
                    </div>

                    <ul className="mt-3.5 space-y-2 flex-1">
                      {product.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-teal dark:text-sky-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {product.sourceNote && (
                      <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {product.sourceNote}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-slate-100 px-4 py-4 sm:px-6 dark:border-slate-800">
                  {product.primaryCta.external ? (
                    <a
                      href={product.primaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 whitespace-nowrap"
                    >
                      {product.primaryCta.label} <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <a
                      href={product.primaryCta.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleRequestQuote(
                          product.id === 'avina' ? 'Phần mềm Avina' : product.name
                        );
                      }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 whitespace-nowrap"
                    >
                      {product.primaryCta.label}
                    </a>
                  )}

                  {product.secondaryCta &&
                    (product.secondaryCta.external ? (
                      <a
                        href={product.secondaryCta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-3 text-sm font-bold text-white hover:bg-orange-600 whitespace-nowrap"
                      >
                        {product.secondaryCta.label} <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <a
                        href={product.secondaryCta.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleRequestQuote(
                            product.id === 'avina' ? 'Phần mềm Avina' : product.name
                          );
                        }}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-3 text-sm font-bold text-white hover:bg-orange-600 whitespace-nowrap"
                      >
                        {product.secondaryCta.label}
                      </a>
                    ))}

                  <button
                    type="button"
                    onClick={() => setActiveDrawer({ kind: 'product', id: product.id })}
                    className="sm:col-span-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            ))}
          </MobileSnapRow>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
            <span>Cổng thông tin chính thức:</span>
            {expertProfile.ecosystemLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-teal hover:underline dark:text-sky-400"
              >
                {link.label} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 9. #bai-giang-mau — Kho tài nguyên Avina Template
          ================================================================= */}
      <section
        id="bai-giang-mau"
        className="relative z-10 border-t border-slate-200/70 py-12 sm:py-16 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-[0_20px_50px_-14px_rgba(15,42,74,0.16)] ring-1 ring-slate-200/60 dark:border-slate-800 dark:bg-slate-900/90 dark:ring-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-brand-teal/5 px-3.5 py-1 text-sm font-bold text-brand-teal dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                  <Sparkles className="h-4 w-4" />
                  Kho tài nguyên chính thức của công ty
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white leading-tight">
                  {companyResourceShowcase.title}
                </h2>

                <p className="max-w-prose text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {companyResourceShowcase.subtitle}
                </p>

                <ul className="space-y-3">
                  {companyResourceShowcase.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-base text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={companyResourceShowcase.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-orange-600"
                  >
                    Mở kho Avina Template <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href="/dich-vu-rieng/#bai-giang-mau"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-base font-bold text-[#0F2A4A] hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Xem bài giảng mẫu dịch vụ A–Z <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-6 sm:p-8">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700">
                  <img
                    src={companyResourceShowcase.previewImage}
                    alt={companyResourceShowcase.previewAlt}
                    width={1280}
                    height={689}
                    loading="lazy"
                    className="w-full h-auto object-contain"
                  />
                  <div className="border-t border-slate-100 px-4 py-3 text-xs sm:text-sm font-semibold text-[#0F2A4A] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                    Nguồn: template.avinasolutions.com • Bộ sách KNTT, Cánh Diều, Chân Trời Sáng Tạo
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 10. #faq — Câu hỏi thường gặp
          ================================================================= */}
      <section
        id="faq"
        className="relative z-10 border-t border-slate-200/70 bg-slate-50/75 py-12 sm:py-16 dark:border-slate-800/70 dark:bg-slate-950/55"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white mb-6">
            Câu hỏi thường gặp
          </h2>

          <div className="space-y-3">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-base font-bold text-[#0F2A4A] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180 text-brand-teal' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 dark:border-slate-800">
                      <p className="max-w-prose text-base text-slate-600 dark:text-slate-300">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          MỤC 11. #lien-he — Liên hệ & Form /api/lead
          ================================================================= */}
      <section
        id="lien-he"
        className="relative z-10 border-t border-slate-200/70 py-12 sm:py-18 dark:border-slate-800/70"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 items-start">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white">
                  Nhận tư vấn và báo giá
                </h2>
                <p className="max-w-prose text-base text-slate-600 dark:text-slate-400">
                  Để lại thông tin, tôi sẽ liên hệ lại sớm qua Zalo.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={expertProfile.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGaEvent('click_zalo', { vi_tri: 'lien_he' })}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-base font-bold text-white shadow-sm hover:bg-orange-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  Nhắn Zalo {expertProfile.phoneDisplay}
                </a>
                <a
                  href={`mailto:${expertProfile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-base font-bold text-[#0F2A4A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <Mail className="h-4 w-4" />
                  Gửi email
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 space-y-2 text-base text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                <div className="font-bold text-[#0F2A4A] dark:text-white">
                  {expertProfile.name}
                </div>
                <div>{expertProfile.navRole}</div>
                <div>Email công tác: {expertProfile.email}</div>
              </div>
            </div>

            <form
              onSubmit={handleSubmitForm}
              className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 sm:p-7 shadow-[0_14px_34px_-10px_rgba(15,42,74,0.14)] space-y-4 dark:border-slate-800 dark:bg-slate-900/90"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-teal focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Số điện thoại / Zalo *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-teal focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Đơn vị (trường, UBND, sở)
                </label>
                <input
                  type="text"
                  value={formState.organization}
                  onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-teal focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Vai trò
                  </label>
                  <select
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-teal focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    {formRoleOptions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Bạn quan tâm
                  </label>
                  <select
                    value={formState.interest}
                    onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-teal focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    {formInterestOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Ghi chú
                </label>
                <textarea
                  rows={3}
                  value={formState.note}
                  onChange={(e) => setFormState({ ...formState, note: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-teal focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3.5 text-base font-bold text-white shadow-sm hover:bg-orange-600 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {formStatus === 'submitting' ? 'Đang gửi...' : 'Gửi yêu cầu'}
              </button>

              {formStatus === 'success' && (
                <p className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Đã nhận yêu cầu. Tôi sẽ liên hệ lại qua số {submittedPhone} sớm nhất.
                </p>
              )}

              {formStatus === 'error' && (
                <p className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                  Chưa gửi được. Bạn nhắn Zalo giúp tôi nhé.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* =================================================================
          FOOTER
          ================================================================= */}
      <footer className="relative z-10 border-t border-slate-200 bg-white/95 pt-10 pb-24 xl:pb-12 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#02040a]/95 dark:text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <div className="text-base font-bold text-[#0F2A4A] dark:text-white">
                Nguyễn Phạm Việt Anh – Trưởng phòng Chuyển đổi số, Hương Việt Group
              </div>
              <div>
                Zalo {expertProfile.phoneDisplay} · {expertProfile.email}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                {expertProfile.footerLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-teal dark:hover:text-sky-400"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {expertProfile.footerLogos.map((logo) => (
                <img
                  key={logo.name}
                  src={logo.src}
                  alt={logo.alt}
                  width={110}
                  height={36}
                  loading="lazy"
                  className="h-8 w-auto rounded border border-slate-200 bg-white px-2 py-1 object-contain dark:border-slate-700"
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div>© 2026 Nguyễn Phạm Việt Anh</div>
            <div>
              <a
                href={expertProfile.privatePageUrl}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-teal/50 hover:text-brand-teal dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-sky-400"
              >
                Dịch vụ cá nhân <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* =================================================================
          CỤM NÚT NỔI DUY NHẤT Ở ĐÁY MÀN HÌNH ("Chọn chương trình" cạnh nút Zalo)
          ================================================================= */}
      <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 flex items-center gap-2.5">
        <a
          href="#chuong-trinh"
          onClick={(e) => handleAnchorClick(e, '#chuong-trinh')}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0F172A] shadow-lg backdrop-blur-md transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-white"
        >
          Chọn chương trình
        </a>
        <a
          href={expertProfile.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGaEvent('click_zalo', { vi_tri: 'floating_bottom' })}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#F97316] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg transition hover:bg-orange-600"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>Zalo {expertProfile.phoneDisplay}</span>
        </a>
      </div>

      {/* =================================================================
          DRAWER CHI TIẾT (9.1–9.3, 10.1–10.3 & Sự kiện)
          ================================================================= */}
      <DetailDrawer
        open={Boolean(activeProductDetail || activeProgramDetail || activeEventDetail)}
        onClose={() => setActiveDrawer(null)}
        eyebrow={
          activeProductDetail?.eyebrow ||
          activeProgramDetail?.eyebrow ||
          (activeEventDetail ? `${activeEventDetail.dateLabel} • ${activeEventDetail.location}` : undefined)
        }
        title={
          activeProductDetail?.title ||
          activeProgramDetail?.title ||
          activeEventDetail?.title ||
          ''
        }
        subtitle={
          activeProductDetail?.subtitle ||
          activeProgramDetail?.summary ||
          activeEventDetail?.summary
        }
      >
        {activeProductDetail && (
          <div className="space-y-5">
            <img
              src={activeProductDetail.screenshot}
              alt={activeProductDetail.screenshotAlt}
              width={1280}
              height={688}
              loading="lazy"
              className="aspect-[16/9] w-full rounded-xl border border-slate-200 bg-white object-contain dark:border-slate-700 dark:bg-slate-950"
            />
            <p className="max-w-prose">{activeProductDetail.description}</p>

            <div>
              <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-2">
                Tính năng chính
              </h4>
              <ul className="space-y-2">
                {activeProductDetail.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-teal dark:text-sky-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeProductDetail.workflow && (
              <div>
                <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-2">
                  Quy trình thực hiện
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProductDetail.workflow.map((step, i) => (
                    <span
                      key={step}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold dark:border-slate-700 dark:bg-slate-800"
                    >
                      {i + 1}. {step}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeProductDetail.pricingNote && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                {activeProductDetail.pricingNote}
              </div>
            )}

            {activeProductDetail.standardNote && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-800">
                {activeProductDetail.standardNote}
              </div>
            )}

            <p className="text-sm text-slate-600 dark:text-slate-400">
              {activeProductDetail.supportNote}
            </p>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              {activeProductDetail.primaryCta.external ? (
                <a
                  href={activeProductDetail.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A4A] px-5 py-2.5 text-sm font-bold text-white dark:bg-sky-500 dark:text-slate-950"
                >
                  {activeProductDetail.primaryCta.label} <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    handleRequestQuote(
                      activeProductDetail.id === 'avina'
                        ? 'Phần mềm Avina'
                        : activeProductDetail.title
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A4A] px-5 py-2.5 text-sm font-bold text-white dark:bg-sky-500 dark:text-slate-950"
                >
                  {activeProductDetail.primaryCta.label}
                </button>
              )}

              <a
                href={activeProductDetail.secondaryCta.href}
                target={activeProductDetail.secondaryCta.external ? '_blank' : undefined}
                rel={activeProductDetail.secondaryCta.external ? 'noopener noreferrer' : undefined}
                onClick={() => {
                  if (activeProductDetail.secondaryCta.href.includes('zalo.me')) {
                    trackGaEvent('click_zalo', { vi_tri: `drawer_${activeProductDetail.id}` });
                  }
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-2.5 text-sm font-bold text-white"
              >
                {activeProductDetail.secondaryCta.label}
              </a>
            </div>
          </div>
        )}

        {activeProgramDetail && (
          <div className="space-y-5">
            <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-sm leading-relaxed text-slate-800 dark:border-orange-800/60 dark:bg-orange-950/30 dark:text-slate-200">
              <div className="font-extrabold text-[#0F2A4A] dark:text-orange-300 mb-1">
                Mục đích &amp; Ý nghĩa chương trình
              </div>
              <p>{activeProgramDetail.purposeMeaning}</p>
            </div>

            {activeProgramDetail.scale && (
              <div className="rounded-xl border border-brand-teal/25 bg-brand-teal/5 p-3.5 text-sm font-semibold text-[#0F2A4A] dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200">
                Quy mô: {activeProgramDetail.scale}
              </div>
            )}

            <div>
              <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-1">
                Đối tượng tham gia
              </h4>
              <p className="max-w-prose text-base">{activeProgramDetail.audience}</p>
            </div>

            {activeProgramDetail.roles && (
              <div>
                <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-2">
                  Vai trò triển khai trong nhà trường
                </h4>
                <ul className="space-y-1.5">
                  {activeProgramDetail.roles.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-teal" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeProgramDetail.pillars && (
              <div className="space-y-3">
                <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white">
                  3 Trụ cột nội dung
                </h4>
                {activeProgramDetail.pillars.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <div className="font-bold text-[#0F2A4A] dark:text-white">{p.title}</div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-prose">
                      {p.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeProgramDetail.components && (
              <div className="space-y-4">
                {activeProgramDetail.components.map((comp) => (
                  <div
                    key={comp.title}
                    className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <h4 className="font-bold text-[#0F2A4A] dark:text-white mb-2">{comp.title}</h4>
                    <ul className="space-y-1.5 text-sm">
                      {comp.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeProgramDetail.images && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProgramDetail.images.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className="rounded-xl border border-slate-200 w-full h-auto object-cover dark:border-slate-700"
                  />
                ))}
              </div>
            )}

            {activeProgramDetail.deploymentSteps && (
              <div>
                <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-2">
                  Quy trình triển khai
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProgramDetail.deploymentSteps.map((s, idx) => (
                    <span
                      key={s}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold dark:border-slate-700 dark:bg-slate-800"
                    >
                      {idx + 1}. {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeProgramDetail.outcomes && (
              <div>
                <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-2">
                  Chuẩn đầu ra
                </h4>
                <ul className="space-y-1.5 text-sm">
                  {activeProgramDetail.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeProgramDetail.commitments && (
              <div>
                <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-2">
                  Cam kết triển khai
                </h4>
                <ul className="space-y-1.5 text-sm">
                  {activeProgramDetail.commitments.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeProgramDetail.efficiencyNote && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                {activeProgramDetail.efficiencyNote}
              </div>
            )}

            {activeProgramDetail.experts && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-800">
                <strong>Đội ngũ giảng viên / chuyên gia:</strong> {activeProgramDetail.experts}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              {activeProgramDetail.portalUrl && (
                <a
                  href={activeProgramDetail.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackGaEvent('click_vao_hoc', { chuong_trinh: activeProgramDetail.title })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-teal px-5 py-2.5 text-sm font-bold text-white"
                >
                  Vào học <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <a
                href={activeProgramDetail.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackGaEvent('tai_pdf', { chuong_trinh: activeProgramDetail.title })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800 dark:border-slate-700 dark:text-white"
              >
                <Download className="h-4 w-4" /> Tải PDF
              </a>
              <a
                href={expertProfile.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackGaEvent('click_zalo', { vi_tri: `drawer_${activeProgramDetail.id}` })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-2.5 text-sm font-bold text-white"
              >
                Báo giá qua Zalo
              </a>
            </div>
          </div>
        )}

        {activeEventDetail && (
          <div className="space-y-5">
            <div
              className={`grid gap-3 ${
                activeEventDetail.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {activeEventDetail.images.map((img) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  className="w-full max-h-[460px] rounded-xl border border-slate-200 object-contain bg-slate-100 dark:border-slate-700 dark:bg-slate-950"
                />
              ))}
            </div>

            <div>
              <h4 className="text-base font-extrabold text-[#0F2A4A] dark:text-white mb-2">
                Nội dung chia sẻ &amp; trải nghiệm thực tế
              </h4>
              <ul className="space-y-2 text-sm">
                {activeEventDetail.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeEventDetail.closingNote && (
              <div className="rounded-xl border border-brand-teal/25 bg-brand-teal/5 p-4 text-sm italic text-[#0F2A4A] dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200">
                “{activeEventDetail.closingNote}”
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <a
                href={activeEventDetail.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A4A] px-5 py-2.5 text-sm font-bold text-white dark:bg-sky-500 dark:text-slate-950"
              >
                {activeEventDetail.postLabel} <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={expertProfile.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackGaEvent('click_zalo', { vi_tri: `drawer_event_${activeEventDetail.id}` })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-2.5 text-sm font-bold text-white"
              >
                Liên hệ mời chia sẻ / tập huấn
              </a>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

export default App;
