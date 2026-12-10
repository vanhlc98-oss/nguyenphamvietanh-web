import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Sparkles,
  Search,
  Copy,
  Check,
  Bookmark,
  ShieldAlert,
  ArrowLeft,
  ArrowRight,
  SlidersHorizontal,
  X,
  Sun,
  Moon,
  MessageCircle,
  ExternalLink,
  RotateCcw,
  Users,
  CheckCircle2,
  Lightbulb,
  Clock,
  Wand2,
} from 'lucide-react';
import {
  PROMPT_HUB_BRAND,
  ROLE_DEFINITIONS,
  PROMPTS_BY_ROLE,
  REFERENCE_HANDBOOKS,
  FOUR_GOLDEN_RULES,
  RoleId,
  RoleDefinition,
  PromptItem,
} from './data/promptLibrary';

const SEARCH_PLACEHOLDER_BY_ROLE: Record<RoleId, string> = {
  'ke-toan': 'Tìm Prompt: Thông tư 141, TT 24, Excel, hóa đơn, thuyết minh, hoàn ứng...',
  'giao-vien': 'Tìm Prompt: giáo án, slide, ma trận đề, Rubric, học bạ, phụ huynh, đảo ngược...',
  'van-phong': 'Tìm Prompt: công văn NĐ 30, biên bản họp, báo cáo tháng, thư mời, FAQ...',
  'lanh-dao': 'Tìm Prompt: trước khi ký, phản biện, kế hoạch, dự giờ, bài phát biểu, slide...',
};

const STORAGE_BOOKMARKS_KEY = 'va_kho_prompt_bookmarks_v1';

const AI_QUICK_LINKS = [
  { name: 'ChatGPT', url: 'https://chatgpt.com/' },
  { name: 'Gemini', url: 'https://gemini.google.com/' },
  { name: 'Claude', url: 'https://claude.ai/' },
  { name: 'NotebookLM', url: 'https://notebooklm.google.com/' },
];

function getRoleFromUrl(): RoleId | null {
  if (typeof window === 'undefined') return null;
  const validIds: RoleId[] = ['ke-toan', 'giao-vien', 'van-phong', 'lanh-dao'];
  const hashClean = window.location.hash.replace(/^#/, '').trim() as RoleId;
  if (validIds.includes(hashClean)) return hashClean;
  const queryRole = new URLSearchParams(window.location.search).get('role') as RoleId | null;
  if (queryRole && validIds.includes(queryRole)) return queryRole;
  return null;
}

function compilePromptText(prompt: PromptItem, values: Record<string, string>): string {
  let result = prompt.promptTemplate;
  for (const v of prompt.variables) {
    const val = (values[v.key] ?? '').trim();
    if (val) {
      result = result.split(`[${v.key}]`).join(val);
    }
  }
  return result;
}

function renderHighlightedPrompt(text: string) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="inline-block rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-200"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function getAccentClasses(accent: RoleDefinition['accentColor'], active: boolean) {
  switch (accent) {
    case 'orange':
      return {
        ring: active
          ? 'border-brand-orange ring-4 ring-brand-orange/20 dark:border-brand-orange'
          : 'border-slate-200/90 hover:border-brand-orange/60 dark:border-slate-800 dark:hover:border-brand-orange/60',
        badge:
          'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30',
        cta: 'bg-brand-orange text-white group-hover:bg-orange-600',
      };
    case 'cyan':
      return {
        ring: active
          ? 'border-cyan-500 ring-4 ring-cyan-500/20 dark:border-cyan-400'
          : 'border-slate-200/90 hover:border-cyan-400/70 dark:border-slate-800 dark:hover:border-cyan-500/60',
        badge:
          'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
        cta: 'bg-cyan-600 text-white group-hover:bg-cyan-700',
      };
    case 'indigo':
      return {
        ring: active
          ? 'border-indigo-500 ring-4 ring-indigo-500/20 dark:border-indigo-400'
          : 'border-slate-200/90 hover:border-indigo-400/70 dark:border-slate-800 dark:hover:border-indigo-500/60',
        badge:
          'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
        cta: 'bg-indigo-600 text-white group-hover:bg-indigo-700',
      };
    case 'emerald':
      return {
        ring: active
          ? 'border-emerald-500 ring-4 ring-emerald-500/20 dark:border-emerald-400'
          : 'border-slate-200/90 hover:border-emerald-400/70 dark:border-slate-800 dark:hover:border-emerald-500/60',
        badge:
          'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
        cta: 'bg-emerald-600 text-white group-hover:bg-emerald-700',
      };
  }
}

export function KhoPromptApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState<RoleId | null>(() => getRoleFromUrl());
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePrompt, setActivePrompt] = useState<PromptItem | null>(null);
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const roleGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore storage errors
    }
  }, [bookmarks]);

  // Lắng nghe hashchange để hỗ trợ nút Back/Forward và đổi link trực tiếp
  useEffect(() => {
    const onHashChange = () => {
      const nextRole = getRoleFromUrl();
      setSelectedRoleId(nextRole);
      setActiveCategory('all');
      setSearchQuery('');
      setShowSavedOnly(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Khóa cuộn body khi mở Drawer hoặc Modal chọn vai trò
  useEffect(() => {
    if (!activePrompt && !roleModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePrompt(null);
        setRoleModalOpen(false);
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePrompt, roleModalOpen]);

  const activeRole = useMemo(
    () => ROLE_DEFINITIONS.find((r) => r.id === selectedRoleId) || null,
    [selectedRoleId]
  );

  const rolePrompts = useMemo(() => {
    if (!selectedRoleId) return [];
    return PROMPTS_BY_ROLE[selectedRoleId] || [];
  }, [selectedRoleId]);

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rolePrompts.filter((item) => {
      if (showSavedOnly && !bookmarks.includes(item.id)) return false;
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.summary,
        item.promptTemplate,
        ...item.tags,
        ...item.recommendedAI,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [rolePrompts, showSavedOnly, bookmarks, activeCategory, searchQuery]);

  const handleSelectRole = (roleId: RoleId) => {
    setSelectedRoleId(roleId);
    setActiveCategory('all');
    setSearchQuery('');
    setShowSavedOnly(false);
    setRoleModalOpen(false);
    const nextHash = `#${roleId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPicker = () => {
    setSelectedRoleId(null);
    setActivePrompt(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPromptDrawer = (item: PromptItem) => {
    const initial: Record<string, string> = {};
    for (const v of item.variables) {
      initial[v.key] = v.defaultValue || '';
    }
    setVariableValues(initial);
    setActivePrompt(item);
  };

  const handleResetVariables = () => {
    if (!activePrompt) return;
    const initial: Record<string, string> = {};
    for (const v of activePrompt.variables) {
      initial[v.key] = v.defaultValue || '';
    }
    setVariableValues(initial);
  };

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const compiledActivePrompt = useMemo(() => {
    if (!activePrompt) return '';
    return compilePromptText(activePrompt, variableValues);
  }, [activePrompt, variableValues]);

  const savedCountInRole = useMemo(
    () => rolePrompts.filter((p) => bookmarks.includes(p.id)).length,
    [rolePrompts, bookmarks]
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#02040a] dark:text-slate-100">
      {/* Nền trang trí gradient tinh tế */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400/15 via-sky-300/10 to-orange-400/15 blur-3xl dark:from-cyan-500/10 dark:via-blue-600/10 dark:to-orange-500/10" />
        <div className="absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-sky-500/5" />
      </div>

      {/* =================================================================
          HEADER CỐ ĐỊNH
          ================================================================= */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#02040a]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <a
              href={PROMPT_HUB_BRAND.mainPageUrl}
              title="Quay về Trang chính"
              className="flex items-center gap-2.5 min-w-0 group"
            >
              <img
                src={PROMPT_HUB_BRAND.portraitUrl}
                alt={PROMPT_HUB_BRAND.ownerName}
                width={38}
                height={38}
                className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-cyan-500/30"
              />
              <div className="min-w-0 leading-tight">
                <div className="truncate text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white group-hover:text-cyan-600 dark:group-hover:text-sky-400 transition-colors">
                  Kho Prompt AI
                </div>
                <div className="truncate text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                  {PROMPT_HUB_BRAND.ownerName}
                </div>
              </div>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Nút "Bạn là ai?" luôn xuất hiện nổi bật trên Header */}
            <button
              type="button"
              onClick={() => setRoleModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-orange/40 bg-orange-50 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-orange-700 shadow-2xs transition hover:bg-brand-orange hover:text-white dark:border-orange-500/40 dark:bg-orange-500/15 dark:text-orange-300 dark:hover:bg-brand-orange dark:hover:text-white"
            >
              <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>{activeRole ? `Vai trò: ${activeRole.shortName}` : 'Bạn là ai?'}</span>
            </button>

            <a
              href={PROMPT_HUB_BRAND.mainPageUrl}
              className="hidden md:inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-cyan-500/50 hover:text-[#0F2A4A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Trang chính
            </a>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Chuyển giao diện Sáng' : 'Chuyển giao diện Tối'}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* =================================================================
          TRẠNG THÁI 1: MÀN HÌNH CHÀO & CỔNG CHỌN VAI TRÒ "BẠN LÀ AI?"
          ================================================================= */}
      {!activeRole && (
        <main className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/90 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#0F2A4A] shadow-xs backdrop-blur-sm dark:border-sky-500/30 dark:bg-slate-900/90 dark:text-sky-300">
              <Sparkles className="h-4 w-4 text-brand-orange" />
              <span>Thư viện câu lệnh làm việc với AI theo từng nghề nghiệp</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2A4A] dark:text-white leading-[1.18]">
              Chọn đúng vai trò,{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-brand-orange bg-clip-text text-transparent dark:from-cyan-400 dark:via-sky-300 dark:to-orange-400">
                chép Prompt dùng ngay
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Mỗi câu lệnh được thiết kế chuẩn khung <strong>CRAFT / RACE</strong>, có sẵn ô điền
              nhanh thông tin công việc để bạn chỉ cần điền vài chữ và sao chép dán vào ChatGPT,
              Gemini, Claude hoặc NotebookLM.
            </p>

            {/* Nút "Bạn là ai?" nổi bật ngay giữa màn hình */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setRoleModalOpen(true);
                }}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#0F2A4A] via-[#133A66] to-cyan-700 px-7 py-3.5 text-base sm:text-lg font-extrabold text-white shadow-xl shadow-cyan-900/20 transition hover:scale-[1.02] hover:shadow-2xl dark:from-cyan-500 dark:to-blue-600 dark:text-slate-950"
              >
                <Users className="h-5 w-5" />
                <span>Bạn là ai?</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => handleSelectRole('ke-toan')}
                className="inline-flex items-center gap-2 rounded-2xl bg-brand-orange px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
              >
                <Wand2 className="h-4 w-4" />
                <span>Mở nhanh bộ Kế toán viên</span>
              </button>
            </div>
          </div>

          {/* Lưới 4 thẻ vai trò có hình minh họa riêng + tên + trạng thái */}
          <div ref={roleGridRef} className="mt-10 sm:mt-14">
            <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0F2A4A] dark:text-white">
                  Chọn lĩnh vực công việc của bạn
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Cả <strong className="text-[#0F2A4A] dark:text-white">4 vai trò (50 câu lệnh cơ bản &amp; thực chiến)</strong> đã sẵn sàng — chạm vào thẻ tương ứng để mở kho Prompt.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                4 lĩnh vực · 50 Prompt chọn lọc
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ROLE_DEFINITIONS.map((role) => {
                const accent = getAccentClasses(role.accentColor, false);
                const isReady = role.status === 'ready';
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleSelectRole(role.id)}
                    className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white/95 text-left shadow-[0_14px_34px_-12px_rgba(15,42,74,0.14)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(15,42,74,0.22)] dark:bg-slate-900/90 ${accent.ring}`}
                  >
                    <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/80 p-3 dark:from-slate-800/70 dark:to-slate-900">
                      <img
                        src={role.image}
                        alt={role.imageAlt}
                        width={512}
                        height={512}
                        className="h-full w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span
                        className={`absolute top-4 left-4 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-extrabold shadow-xs backdrop-blur-md ${accent.badge}`}
                      >
                        {isReady ? (
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                        ) : (
                          <Clock className="h-3 w-3 shrink-0" />
                        )}
                        {role.badgeText}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                      <div className="space-y-1.5">
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#0F2A4A] dark:text-white group-hover:text-cyan-700 dark:group-hover:text-sky-400 transition-colors">
                          {role.name}
                        </h3>
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 leading-snug">
                          {role.tagline}
                        </p>
                        <p className="pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                          {role.description}
                        </p>
                      </div>

                      <div
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${accent.cta}`}
                      >
                        <span>{isReady ? 'Mở kho Prompt ngay' : 'Xem lộ trình cập nhật'}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 bước dùng nhanh */}
          <div className="mt-12 rounded-3xl border border-slate-200/80 bg-white/90 p-5 sm:p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Chọn đúng vai trò của bạn',
                  desc: 'Mỗi vai trò gom đúng các bài toán thực tế hằng ngày, không phải đọc prompt chung chung.',
                },
                {
                  step: '02',
                  title: 'Điền nhanh vài từ vào chỗ trống [...]',
                  desc: 'Bấm "Tùy biến & Xem đủ" để điền loại đơn vị, số liệu ẩn danh — hệ thống tự ghép thành câu lệnh hoàn chỉnh.',
                },
                {
                  step: '03',
                  title: 'Chép 1 chạm → Dán vào AI → Soát lại',
                  desc: 'Dán thẳng vào ChatGPT, Gemini, Claude hoặc NotebookLM. AI làm bản nháp, người làm chuyên môn kiểm chứng và quyết định.',
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0F2A4A] font-display text-sm font-extrabold text-white dark:bg-sky-500 dark:text-slate-950">
                    {item.step}
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white">
                      {item.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* 4 nguyên tắc vàng & Tài liệu tham khảo gốc */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 space-y-3">
              <div className="text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white">
                4 nguyên tắc vàng khi làm việc với Prompt AI
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {FOUR_GOLDEN_RULES.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 space-y-3">
              <div className="text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white">
                Tài liệu tham khảo &amp; Chắt lọc
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Các câu lệnh cơ bản trên trang được chọn lọc, tinh gọn và ghi rõ nguồn từ các tài liệu uy tín:
              </p>
              <div className="space-y-2.5">
                {REFERENCE_HANDBOOKS.map((book) => (
                  <a
                    key={book.url}
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 transition hover:border-cyan-500/50 hover:bg-white dark:border-slate-700/80 dark:bg-slate-950/60"
                  >
                    <div className="flex items-start justify-between gap-2 text-xs sm:text-sm font-bold text-[#0F2A4A] dark:text-white">
                      <span>{book.title}</span>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-sky-400" />
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Nguồn: {book.source}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* =================================================================
          TRẠNG THÁI 2: KHÔNG GIAN KHO PROMPT CỦA VAI TRÒ ĐÃ CHỌN
          ================================================================= */}
      {activeRole && (
        <main className="relative z-10 mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6 sm:pt-8 lg:px-8 space-y-6">
          {/* Banner thông tin vai trò đang xem */}
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-[0_14px_34px_-12px_rgba(15,42,74,0.12)] dark:border-slate-800 dark:bg-slate-900/90">
            <div className="flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4 sm:gap-5">
                <img
                  src={activeRole.image}
                  alt={activeRole.imageAlt}
                  width={112}
                  height={112}
                  className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl border border-slate-200/80 object-cover shadow-sm dark:border-slate-700"
                />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange/15 px-3 py-0.5 text-xs font-extrabold text-brand-orange">
                      <Sparkles className="h-3.5 w-3.5" />
                      {activeRole.badgeText}
                    </span>
                    <button
                      type="button"
                      onClick={handleBackToPicker}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F2A4A] dark:text-slate-400 dark:hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Màn hình chọn vai trò
                    </button>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A] dark:text-white leading-tight">
                    Kho Prompt AI cho {activeRole.name}
                  </h1>
                  <p className="max-w-2xl text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeRole.description}
                  </p>
                  {activeRole.referenceSources && activeRole.referenceSources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <span>Nguồn tham khảo:</span>
                      {activeRole.referenceSources.map((src, idx) =>
                        src.url ? (
                          <a
                            key={src.label}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-semibold text-cyan-700 underline decoration-cyan-500/40 hover:text-brand-orange dark:text-sky-400"
                          >
                            {src.label}
                            <ExternalLink className="h-2.5 w-2.5" />
                            {idx < (activeRole.referenceSources?.length || 0) - 1 ? ',' : ''}
                          </a>
                        ) : (
                          <span key={src.label}>
                            {src.label}
                            {idx < (activeRole.referenceSources?.length || 0) - 1 ? ' · ' : ''}
                          </span>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setRoleModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0F2A4A] transition hover:border-brand-orange/50 hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <Users className="h-4 w-4 text-brand-orange" />
                  <span>Bạn là ai? (Đổi vai trò)</span>
                </button>
                <a
                  href={PROMPT_HUB_BRAND.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-orange px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Nhờ gợi ý Prompt</span>
                </a>
              </div>
            </div>

            {activeRole.securityBanner && (
              <div className="flex items-start gap-2.5 border-t border-amber-200/80 bg-amber-50/80 px-5 py-3 text-xs sm:text-sm text-amber-950 dark:border-amber-800/40 dark:bg-amber-950/35 dark:text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <p className="leading-relaxed">{activeRole.securityBanner}</p>
              </div>
            )}
          </div>

          {/* NẾU VAI TRÒ ĐÃ MỞ KHÓA (KẾ TOÁN VIÊN) */}
          {activeRole.status === 'ready' ? (
            <>
              {/* Thanh tìm kiếm & lọc danh mục */}
              <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xs space-y-3.5 dark:border-slate-800 dark:bg-slate-900/90">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={SEARCH_PLACEHOLDER_BY_ROLE[activeRole.id]}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Xóa từ khóa tìm kiếm"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowSavedOnly((prev) => !prev)}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-bold transition ${
                      showSavedOnly
                        ? 'border-brand-orange bg-brand-orange text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${showSavedOnly ? 'fill-current' : ''}`} />
                    <span>Đã lưu ({savedCountInRole})</span>
                  </button>
                </div>

                {/* Chip lọc 6 nhóm nghiệp vụ */}
                <div className="flex flex-wrap items-center gap-2">
                  {activeRole.categories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold transition ${
                          isActive
                            ? 'bg-[#0F2A4A] text-white shadow-xs dark:bg-sky-500 dark:text-slate-950'
                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-400 hover:text-[#0F2A4A] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Số lượng kết quả */}
              <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 px-1">
                <span>
                  Đang hiển thị <strong className="text-[#0F2A4A] dark:text-white">{filteredPrompts.length}</strong> câu lệnh
                </span>
                <span>Bấm “Tùy biến &amp; Xem đủ” để điền nhanh ô [...] trước khi sao chép</span>
              </div>

              {/* Lưới các thẻ Prompt */}
              {filteredPrompts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center space-y-3 dark:border-slate-700 dark:bg-slate-900/60">
                  <p className="text-base font-bold text-[#0F2A4A] dark:text-white">
                    Không tìm thấy câu lệnh nào khớp bộ lọc hiện tại.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                      setShowSavedOnly(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2A4A] px-4 py-2 text-sm font-bold text-white dark:bg-sky-500 dark:text-slate-950"
                  >
                    <RotateCcw className="h-4 w-4" /> Xem lại toàn bộ {rolePrompts.length} Prompt
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredPrompts.map((item) => {
                    const isSaved = bookmarks.includes(item.id);
                    const isCopied = copiedId === item.id;
                    const catLabel =
                      activeRole.categories.find((c) => c.id === item.categoryId)?.shortLabel ||
                      item.categoryId;

                    return (
                      <article
                        key={item.id}
                        className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 shadow-[0_12px_30px_-12px_rgba(15,42,74,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-[0_20px_40px_-14px_rgba(15,42,74,0.18)] dark:border-slate-800 dark:bg-slate-900/90"
                      >
                        <div className="flex flex-1 flex-col p-5 space-y-3.5">
                          {/* Nhãn đầu thẻ */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] font-bold text-cyan-800 dark:bg-sky-500/15 dark:text-sky-300">
                                {catLabel}
                              </span>
                              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                {item.framework}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                  item.difficulty === 'Cơ bản'
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                                    : item.difficulty === 'Thực chiến'
                                      ? 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300'
                                      : 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                                }`}
                              >
                                {item.difficulty}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleBookmark(item.id)}
                              aria-label={isSaved ? 'Bỏ lưu Prompt' : 'Lưu Prompt yêu thích'}
                              className={`shrink-0 rounded-lg p-1.5 transition ${
                                isSaved
                                  ? 'bg-orange-50 text-brand-orange dark:bg-orange-500/20'
                                  : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800'
                              }`}
                            >
                              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                            </button>
                          </div>

                          {/* Tiêu đề & tóm tắt */}
                          <div className="space-y-1.5">
                            <h2 className="text-base sm:text-lg font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                              {item.title}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {item.summary}
                            </p>
                          </div>

                          {/* Khung xem trước nội dung Prompt */}
                          <div className="flex-1 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-300">
                            <div className="line-clamp-4 whitespace-pre-line font-mono text-[11.5px]">
                              {renderHighlightedPrompt(item.promptTemplate)}
                            </div>
                          </div>

                          {/* AI khuyên dùng & số ô điền nhanh */}
                          <div className="space-y-1.5 pt-0.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              <div className="flex flex-wrap items-center gap-1">
                                <span>Dùng tốt:</span>
                                {item.recommendedAI.map((ai) => (
                                  <span
                                    key={ai}
                                    className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                  >
                                    {ai}
                                  </span>
                                ))}
                              </div>
                              <span>{item.variables.length} ô điền nhanh</span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                              {item.sourceNote}
                            </div>
                          </div>
                        </div>

                        {/* Nút hành động */}
                        <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 px-5 py-3.5 dark:border-slate-800">
                          <button
                            type="button"
                            onClick={() => handleOpenPromptDrawer(item)}
                            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0F2A4A] px-3 text-xs sm:text-sm font-bold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap"
                          >
                            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                            <span>Tùy biến &amp; Xem</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyText(item.promptTemplate, item.id)}
                            className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-xs sm:text-sm font-bold transition whitespace-nowrap ${
                              isCopied
                                ? 'bg-emerald-600 text-white'
                                : 'bg-brand-orange text-white hover:bg-orange-600'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-4 w-4 shrink-0" />
                                <span>Đã sao chép!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 shrink-0" />
                                <span>Sao chép nhanh</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            /* TRẠNG THÁI VAI TRÒ SẮP RA MẮT (Giáo viên / Văn phòng / Lãnh đạo) */
            <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 sm:p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
              <div className="mx-auto max-w-2xl text-center space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-50 px-3.5 py-1 text-xs font-extrabold text-cyan-800 dark:bg-sky-500/15 dark:text-sky-300">
                  <Clock className="h-3.5 w-3.5" /> Đang hoàn thiện bộ câu lệnh cho {activeRole.name}
                </span>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white">
                  Nội dung sắp được bổ sung trong bộ {activeRole.name}
                </h2>

                {activeRole.comingSoonPreview && (
                  <ul className="mx-auto max-w-lg space-y-2.5 text-left">
                    {activeRole.comingSoonPreview.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectRole('ke-toan')}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-600"
                  >
                    <Wand2 className="h-4 w-4" />
                    <span>Trải nghiệm trước bộ Kế toán viên (18 Prompt)</span>
                  </button>
                  <a
                    href={PROMPT_HUB_BRAND.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#0F2A4A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-brand-orange" />
                    <span>Nhắn Zalo đặt ưu tiên bộ này</span>
                  </a>
                </div>
              </div>
            </div>
          )}
          {/* 4 nguyên tắc vàng & Tài liệu tham khảo gốc */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 space-y-3">
              <div className="text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white">
                4 nguyên tắc vàng khi làm việc với Prompt AI
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {FOUR_GOLDEN_RULES.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 space-y-3">
              <div className="text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white">
                Tài liệu tham khảo &amp; Chắt lọc
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Các câu lệnh cơ bản trên trang được chọn lọc, tinh gọn và ghi rõ nguồn từ các tài liệu uy tín:
              </p>
              <div className="space-y-2.5">
                {REFERENCE_HANDBOOKS.map((book) => (
                  <a
                    key={book.url}
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 transition hover:border-cyan-500/50 hover:bg-white dark:border-slate-700/80 dark:bg-slate-950/60"
                  >
                    <div className="flex items-start justify-between gap-2 text-xs sm:text-sm font-bold text-[#0F2A4A] dark:text-white">
                      <span>{book.title}</span>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-sky-400" />
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Nguồn: {book.source}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* =================================================================
          FOOTER GỌN
          ================================================================= */}
      <footer className="relative z-10 border-t border-slate-200/80 bg-white/90 py-8 pb-24 sm:pb-10 text-xs sm:text-sm text-slate-500 dark:border-slate-800 dark:bg-[#02040a]/90 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <strong className="text-[#0F2A4A] dark:text-white">{PROMPT_HUB_BRAND.ownerName}</strong> ·{' '}
            Kho Prompt AI thực chiến · Zalo {PROMPT_HUB_BRAND.phoneDisplay}
          </div>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <a href={PROMPT_HUB_BRAND.mainPageUrl} className="hover:text-cyan-600 dark:hover:text-sky-400">
              Trang chính
            </a>
            <a href={PROMPT_HUB_BRAND.privatePageUrl} className="hover:text-cyan-600 dark:hover:text-sky-400">
              Dịch vụ cá nhân
            </a>
            <button
              type="button"
              onClick={() => setRoleModalOpen(true)}
              className="text-brand-orange hover:underline"
            >
              Đổi vai trò (Bạn là ai?)
            </button>
          </div>
        </div>
      </footer>

      {/* CỤM NÚT NỔI ĐÁY MÀN HÌNH */}
      <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRoleModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#0F2A4A] shadow-lg backdrop-blur-md transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-white"
        >
          <Users className="h-4 w-4 text-brand-orange" />
          <span>Bạn là ai?</span>
        </button>
        <a
          href={PROMPT_HUB_BRAND.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg transition hover:bg-orange-600"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>Zalo {PROMPT_HUB_BRAND.phoneDisplay}</span>
        </a>
      </div>

      {/* =================================================================
          MODAL "BẠN LÀ AI?" — CHỌN VAI TRÒ CÓ HÌNH MINH HỌA + TÊN
          ================================================================= */}
      {roleModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 sm:p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-picker-modal-title"
          onClick={() => setRoleModalOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-7 sm:py-5 dark:border-slate-800">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-brand-orange">
                  <Users className="h-3.5 w-3.5" /> Chọn vai trò làm việc
                </span>
                <h2
                  id="role-picker-modal-title"
                  className="mt-0.5 text-xl sm:text-2xl font-extrabold text-[#0F2A4A] dark:text-white"
                >
                  Bạn là ai?
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Chọn nhóm công việc để mở ngay bộ câu lệnh AI phù hợp nhất với bạn.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoleModalOpen(false)}
                aria-label="Đóng cửa sổ chọn vai trò"
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                {ROLE_DEFINITIONS.map((role) => {
                  const isCurrent = selectedRoleId === role.id;
                  const accent = getAccentClasses(role.accentColor, isCurrent);
                  const isReady = role.status === 'ready';
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleSelectRole(role.id)}
                      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:bg-slate-950 ${accent.ring}`}
                    >
                      <div className="relative aspect-square w-full bg-slate-50 p-2 dark:bg-slate-900">
                        <img
                          src={role.image}
                          alt={role.imageAlt}
                          width={320}
                          height={320}
                          className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <span
                          className={`absolute top-2.5 left-2.5 rounded-full border px-2 py-0.5 text-[10px] font-extrabold backdrop-blur-md ${accent.badge}`}
                        >
                          {isReady ? `${PROMPTS_BY_ROLE[role.id].length} Prompt` : 'Sắp ra mắt'}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4 space-y-1">
                        <div>
                          <div className="text-sm sm:text-base font-extrabold text-[#0F2A4A] dark:text-white leading-snug">
                            {role.name}
                          </div>
                          <div className="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                            {role.tagline}
                          </div>
                        </div>
                        {isCurrent && (
                          <div className="pt-1.5 text-[11px] font-extrabold text-brand-orange">
                            ● Đang chọn
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          DRAWER TÙY BIẾN BIẾN [...] & SAO CHÉP PROMPT HOÀN CHỈNH
          ================================================================= */}
      {activePrompt && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prompt-drawer-title"
          onClick={() => setActivePrompt(null)}
        >
          <div
            className="relative flex h-full w-full max-w-2xl flex-col overflow-hidden bg-white shadow-2xl dark:border-l dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Drawer */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-7 sm:py-5 dark:border-slate-800">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-brand-orange/15 px-2.5 py-0.5 text-brand-orange">
                    Khung {activePrompt.framework}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {activePrompt.recommendedAI.join(' · ')}
                  </span>
                </div>
                <h2
                  id="prompt-drawer-title"
                  className="text-lg sm:text-xl font-extrabold text-[#0F2A4A] dark:text-white leading-snug"
                >
                  {activePrompt.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActivePrompt(null)}
                aria-label="Đóng trình tùy biến Prompt"
                className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body Drawer */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6">
              {/* Khối điền nhanh các biến [...] */}
              {activePrompt.variables.length > 0 && (
                <div className="rounded-2xl border border-cyan-500/25 bg-cyan-50/40 p-4 sm:p-5 space-y-3.5 dark:border-sky-500/25 dark:bg-sky-500/5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F2A4A] dark:text-sky-300">
                      <SlidersHorizontal className="h-4 w-4 text-cyan-600 dark:text-sky-400" />
                      <span>Điền nhanh thông tin của bạn (tự ghép vào Prompt)</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetVariables}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F2A4A] dark:text-slate-400 dark:hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Mặc định
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activePrompt.variables.map((v) => (
                      <div
                        key={v.key}
                        className={activePrompt.variables.length === 1 || v.key.length > 26 ? 'sm:col-span-2' : ''}
                      >
                        <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                          {v.label}
                        </label>
                        <input
                          type="text"
                          value={variableValues[v.key] ?? ''}
                          onChange={(e) =>
                            setVariableValues((prev) => ({ ...prev, [v.key]: e.target.value }))
                          }
                          placeholder={v.placeholder}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Nội dung câu lệnh hoàn chỉnh */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                    Nội dung câu lệnh hoàn chỉnh
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Ô màu vàng là phần chưa điền
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-slate-800 whitespace-pre-wrap font-mono dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                  {renderHighlightedPrompt(compiledActivePrompt)}
                </div>
              </div>

              {/* Mẹo dùng hiệu quả & Nhắc bảo mật */}
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 text-xs sm:text-sm text-emerald-950 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-200">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <strong>Mẹo dùng hiệu quả:</strong> {activePrompt.usageTip}
                  </div>
                </div>

                {activePrompt.securityNote && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/80 p-3.5 text-xs sm:text-sm text-amber-950 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-200">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div>
                      <strong>Bảo mật dữ liệu:</strong> {activePrompt.securityNote}
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-3.5 py-2.5 text-xs font-medium text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300">
                  <strong>Nguồn tham khảo:</strong> {activePrompt.sourceNote}
                </div>
              </div>

              {/* Mở nhanh công cụ AI */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Chép xong dán trực tiếp vào:
                </div>
                <div className="flex flex-wrap gap-2">
                  {AI_QUICK_LINKS.map((tool) => (
                    <a
                      key={tool.name}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#0F2A4A] transition hover:border-cyan-500 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <span>{tool.name}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Drawer cố định nút Sao chép */}
            <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-200 bg-white px-5 py-4 sm:px-7 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => handleCopyText(compiledActivePrompt, `drawer-${activePrompt.id}`)}
                className={`flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm sm:text-base font-extrabold text-white shadow-md transition ${
                  copiedId === `drawer-${activePrompt.id}`
                    ? 'bg-emerald-600'
                    : 'bg-brand-orange hover:bg-orange-600'
                }`}
              >
                {copiedId === `drawer-${activePrompt.id}` ? (
                  <>
                    <Check className="h-5 w-5" />
                    <span>Đã sao chép Prompt hoàn chỉnh!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Sao chép Prompt hoàn chỉnh</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleBookmark(activePrompt.id)}
                className={`inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border px-4 text-sm font-bold transition ${
                  bookmarks.includes(activePrompt.id)
                    ? 'border-brand-orange bg-orange-50 text-brand-orange dark:bg-orange-500/15'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${bookmarks.includes(activePrompt.id) ? 'fill-current' : ''}`}
                />
                <span className="hidden sm:inline">
                  {bookmarks.includes(activePrompt.id) ? 'Đã lưu' : 'Lưu'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default KhoPromptApp;
