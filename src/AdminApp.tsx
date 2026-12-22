import React, { useState, useEffect } from 'react';
import {
  Lock,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Save,
  Copy,
  Check,
  Download,
  RotateCcw,
  Settings,
  Newspaper,
  Upload,
  ExternalLink,
  Calendar,
  MapPin,
  CheckCircle2,
  CloudUpload,
  LogOut,
  Building2,
} from 'lucide-react';
import { AdminAssetsTab } from './components/AdminAssetsTab';
import {
  AdminFieldEventItem,
  NewsSectionConfig,
  loadLocalNewsState,
  saveLocalNewsState,
  resetLocalNewsDraft,
  publishNewsToCloud,
  compressImageFileToDataUrl,
  generateContentTsSnippet,
  APPS_SCRIPT_NEWS_EXTENSION,
} from './utils/newsStorage';

const SESSION_UNLOCK_KEY = 'va_admin_unlocked_v1';

const createEmptyArticle = (): AdminFieldEventItem => {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return {
    id: `su-kien-${Date.now()}`,
    dateLabel: `${dd}/${mm}/${yyyy}`,
    location: 'UBND Xã / Phường · Phòng Văn hóa – Xã hội',
    title: '',
    summary: '',
    highlights: [
      'Nội dung trọng tâm thứ nhất của buổi tập huấn / chia sẻ.',
      'Hoạt động thực hành trực tiếp trên công cụ số hóa & AI.',
    ],
    closingNote:
      'Ứng dụng công nghệ sát thực tế giảng dạy và điều hành tại cơ sở.',
    images: [
      {
        src: '/assets/su-kien-hong-van-2026.webp',
        width: 1024,
        height: 551,
        alt: 'Hoạt động tập huấn chuyển đổi số giáo dục',
        objectPosition: 'object-center',
      },
    ],
    postUrl: 'https://www.facebook.com/',
    postLabel: 'Xem bài viết trên Facebook',
    hidden: false,
  };
};

export function AdminApp() {
  const initialState = loadLocalNewsState();
  const [events, setEvents] = useState<AdminFieldEventItem[]>(initialState.events);
  const [config, setConfig] = useState<NewsSectionConfig>(initialState.config);

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1';
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<'editor' | 'assets' | 'settings'>('editor');
  const [selectedId, setSelectedId] = useState<string>(initialState.events[0]?.id || '');
  const [draft, setDraft] = useState<AdminFieldEventItem>(
    initialState.events[0] || createEmptyArticle()
  );

  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string>('');
  const [cloudPublishing, setCloudPublishing] = useState(false);

  useEffect(() => {
    const found = events.find((e) => e.id === selectedId);
    if (found) {
      setDraft({ ...found, images: [...found.images], highlights: [...found.highlights] });
    }
  }, [selectedId, events]);

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 4000);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === config.adminPin) {
      window.sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Mã PIN chưa chính xác. Vui lòng thử lại.');
    }
  };

  const handleLock = () => {
    window.sessionStorage.removeItem(SESSION_UNLOCK_KEY);
    setUnlocked(false);
    setPinInput('');
  };

  const handleNewArticle = () => {
    const fresh = createEmptyArticle();
    const updated = [fresh, ...events];
    setEvents(updated);
    setSelectedId(fresh.id);
    setDraft(fresh);
    saveLocalNewsState(updated, config);
    showToast('Đã tạo bài viết mới ở đầu danh sách. Hãy điền thông tin rồi bấm Lưu.');
  };

  const handleSaveCurrent = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!draft.title.trim()) {
      showToast('Vui lòng nhập Tiêu đề bài viết trước khi lưu.');
      return;
    }
    const cleanedHighlights = draft.highlights.map((h) => h.trim()).filter(Boolean);
    const updatedDraft: AdminFieldEventItem = {
      ...draft,
      highlights: cleanedHighlights.length > 0 ? cleanedHighlights : ['Cập nhật thông tin thực tế'],
    };

    const exists = events.some((item) => item.id === updatedDraft.id);
    const updatedList = exists
      ? events.map((item) => (item.id === updatedDraft.id ? updatedDraft : item))
      : [updatedDraft, ...events];

    setEvents(updatedList);
    saveLocalNewsState(updatedList, config);
    showToast('Đã lưu bài viết & cập nhật bản xem trước trên trang chủ (/).');
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= events.length) return;
    const copy = [...events];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    setEvents(copy);
    saveLocalNewsState(copy, config);
    showToast('Đã cập nhật thứ tự hiển thị.');
  };

  const handleToggleHidden = (id: string) => {
    const updated = events.map((ev) => (ev.id === id ? { ...ev, hidden: !ev.hidden } : ev));
    setEvents(updated);
    saveLocalNewsState(updated, config);
  };

  const handleDelete = (id: string) => {
    if (events.length <= 1) {
      showToast('Cần giữ lại ít nhất 1 bài viết trong danh sách.');
      return;
    }
    const updated = events.filter((ev) => ev.id !== id);
    setEvents(updated);
    saveLocalNewsState(updated, config);
    if (selectedId === id && updated[0]) {
      setSelectedId(updated[0].id);
    }
    showToast('Đã xóa bài viết khỏi bản nháp.');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, width, height } = await compressImageFileToDataUrl(file, 1024);
      setDraft((prev) => ({
        ...prev,
        images: [
          {
            src: dataUrl,
            width,
            height,
            alt: prev.title || file.name,
            objectPosition: prev.images[0]?.objectPosition || 'object-center',
          },
          ...prev.images.slice(1),
        ],
      }));
      showToast(`Đã nén ảnh sang ${width}x${height} và gắn vào bài viết.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Lỗi xử lý ảnh.');
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveLocalNewsState(events, config);
    showToast('Đã lưu thiết lập hiển thị & cấu hình /admin.');
  };

  const handlePublishCloud = async () => {
    if (!config.appsScriptUrl.trim()) {
      showToast('Chưa có đường dẫn Google Apps Script.');
      return;
    }
    setCloudPublishing(true);
    try {
      saveLocalNewsState(events, config);
      await publishNewsToCloud(config.appsScriptUrl, events, config);
      showToast('Đã gửi dữ liệu tin tức sang Google Sheet! Nhớ bật "Đồng bộ Cloud" & thêm hàm doGet vào Apps Script.');
    } catch {
      showToast('Không kết nối được tới Google Apps Script.');
    } finally {
      setCloudPublishing(false);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 2500);
    } catch {
      showToast('Trình duyệt không cho phép copy tự động, hãy bôi đen và Ctrl+C.');
    }
  };

  const handleDownloadJson = () => {
    const clean = events.filter((e) => !e.hidden).map(({ hidden: _h, ...rest }) => rest);
    const blob = new Blob(
      [JSON.stringify({ config, fieldEvents: clean }, null, 2)],
      { type: 'application/json;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tin-tuc-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetDefault = () => {
    resetLocalNewsDraft();
    const fresh = loadLocalNewsState();
    setEvents(fresh.events);
    setConfig(fresh.config);
    if (fresh.events[0]) setSelectedId(fresh.events[0].id);
    showToast('Đã khôi phục danh sách tin tức gốc của trang web.');
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F172A] text-white">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#0F172A]">Khu vực Quản trị Ẩn (/admin)</h1>
              <p className="text-xs text-slate-500">
                Quản lý &amp; thiết lập tin tức hoạt động thực tế
              </p>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-700">
              Nhập mã PIN truy cập
            </label>
            <input
              type="password"
              required
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Nhập mã PIN"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base focus:border-cyan-600 focus:outline-none"
            />
            {pinError && <p className="mt-2 text-xs font-semibold text-rose-600">{pinError}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#F97316] px-5 py-3 text-sm font-extrabold text-white shadow-md hover:bg-orange-600 transition"
          >
            Mở bảng quản trị tin tức
          </button>

          <div className="text-center">
            <a href="/" className="text-xs font-semibold text-slate-500 hover:text-cyan-700">
              ← Quay về trang chủ
            </a>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Thanh công cụ trên cùng */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-white">
              <Newspaper className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-extrabold text-[#0F172A]">
                Trình Quản Lý &amp; Đăng Tin Tức (/admin)
              </div>
              <div className="text-xs text-slate-500">
                Trang ẩn (noindex) • Chỉnh sửa, thiết lập hiển thị &amp; xuất bản
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('editor')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                activeTab === 'editor'
                  ? 'bg-[#0F172A] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Newspaper className="h-4 w-4" /> Bài viết ({events.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('assets')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                activeTab === 'assets'
                  ? 'bg-[#0F172A] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Building2 className="h-4 w-4" /> Tài sản công
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                activeTab === 'settings'
                  ? 'bg-[#0F172A] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Settings className="h-4 w-4" /> Thiết lập &amp; Xuất bản
            </button>
            <a
              href="/#hanh-trinh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 py-2 text-sm font-bold text-white hover:bg-orange-600"
            >
              Xem trang chủ <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={handleLock}
              title="Khóa trang quản trị"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" /> Khóa
            </button>
          </div>
        </div>
      </header>

      {statusMessage && (
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
            {statusMessage}
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'editor' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Cột 1: Danh sách bài tin tức */}
            <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                  Danh sách tin ({events.filter((e) => !e.hidden).length} hiện)
                </h2>
                <button
                  type="button"
                  onClick={handleNewArticle}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F97316] px-3 py-1.5 text-xs font-extrabold text-white hover:bg-orange-600"
                >
                  <Plus className="h-3.5 w-3.5" /> Đăng bài mới
                </button>
              </div>

              <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
                {events.map((ev, idx) => {
                  const isActive = ev.id === selectedId;
                  return (
                    <div
                      key={ev.id}
                      onClick={() => setSelectedId(ev.id)}
                      className={`cursor-pointer rounded-xl border p-3 transition ${
                        isActive
                          ? 'border-cyan-600 bg-cyan-50/70'
                          : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50'
                      } ${ev.hidden ? 'opacity-60' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[11px] font-bold">
                            <span className="text-[#F97316]">{ev.dateLabel}</span>
                            {ev.hidden && (
                              <span className="rounded bg-slate-200 px-1.5 py-0.5 text-slate-600">
                                Đang ẩn
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 line-clamp-2 text-sm font-bold text-[#0F172A]">
                            {ev.title || '(Chưa đặt tiêu đề)'}
                          </div>
                          <div className="mt-0.5 truncate text-xs text-slate-500">{ev.location}</div>
                        </div>

                        <div
                          className="flex shrink-0 flex-col gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => handleMove(idx, -1)}
                              disabled={idx === 0}
                              className="rounded border border-slate-200 bg-white p-1 text-slate-600 disabled:opacity-30"
                              title="Đưa lên"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMove(idx, 1)}
                              disabled={idx === events.length - 1}
                              className="rounded border border-slate-200 bg-white p-1 text-slate-600 disabled:opacity-30"
                              title="Đưa xuống"
                            >
                              <ArrowDown className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => handleToggleHidden(ev.id)}
                              className="rounded border border-slate-200 bg-white p-1 text-slate-600"
                              title={ev.hidden ? 'Hiện lại bài' : 'Ẩn tạm bài'}
                            >
                              {ev.hidden ? (
                                <EyeOff className="h-3 w-3" />
                              ) : (
                                <Eye className="h-3 w-3" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(ev.id)}
                              className="rounded border border-rose-200 bg-white p-1 text-rose-600"
                              title="Xóa bài"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cột 2: Trình soạn thảo + Xem trước */}
            <div className="lg:col-span-8 space-y-6">
              <form
                onSubmit={handleSaveCurrent}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h2 className="text-lg font-extrabold text-[#0F172A]">
                    Soạn / Chỉnh sửa bài tin tức
                  </h2>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    <Save className="h-4 w-4" /> Lưu bài viết
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-600">
                      Ngày / Thời gian hiển thị
                    </label>
                    <input
                      type="text"
                      value={draft.dateLabel}
                      onChange={(e) => setDraft({ ...draft, dateLabel: e.target.value })}
                      placeholder="VD: 28/11/2026"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-cyan-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-600">
                      Địa điểm / Đơn vị tổ chức
                    </label>
                    <input
                      type="text"
                      value={draft.location}
                      onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      placeholder="VD: UBND Xã Hồng Vân · Phòng Văn hóa – Xã hội"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-cyan-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Tiêu đề bài tin tức *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    placeholder="Nhập tiêu đề sự kiện hoặc tin tức..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold focus:border-cyan-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Tóm tắt nội dung chính
                  </label>
                  <textarea
                    rows={3}
                    value={draft.summary}
                    onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-cyan-600 focus:outline-none"
                  />
                </div>

                {/* Các điểm nổi bật */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-600">
                      Các điểm nổi bật (gạch đầu dòng)
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          highlights: [...prev.highlights, ''],
                        }))
                      }
                      className="text-xs font-bold text-cyan-700 hover:underline"
                    >
                      + Thêm dòng
                    </button>
                  </div>
                  {draft.highlights.map((hl, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        type="text"
                        value={hl}
                        onChange={(e) => {
                          const next = [...draft.highlights];
                          next[i] = e.target.value;
                          setDraft({ ...draft, highlights: next });
                        }}
                        className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-cyan-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            highlights: prev.highlights.filter((_, idx) => idx !== i),
                          }))
                        }
                        className="rounded-xl border border-rose-200 px-2.5 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Ảnh minh họa */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <div className="sm:col-span-7 space-y-2">
                    <label className="block text-xs font-bold text-slate-600">
                      Đường dẫn ảnh hoặc tải ảnh mới từ máy
                    </label>
                    <input
                      type="text"
                      value={draft.images[0]?.src || ''}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          images: [
                            {
                              ...(prev.images[0] || {
                                width: 1024,
                                height: 576,
                                alt: prev.title,
                              }),
                              src: e.target.value,
                            },
                            ...prev.images.slice(1),
                          ],
                        }))
                      }
                      placeholder="/assets/su-kien-....webp"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-cyan-600/40 bg-cyan-50 px-3 py-2 text-xs font-bold text-cyan-800 hover:bg-cyan-100">
                      <Upload className="h-4 w-4" /> Chọn ảnh từ máy (Tự nén WebP)
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-600">
                      Link bài viết gốc (Facebook / Cổng TT)
                    </label>
                    <input
                      type="url"
                      value={draft.postUrl}
                      onChange={(e) => setDraft({ ...draft, postUrl: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-cyan-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-600">
                      Nhãn nút liên kết
                    </label>
                    <input
                      type="text"
                      value={draft.postLabel}
                      onChange={(e) => setDraft({ ...draft, postLabel: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-cyan-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Lời kết / Thông điệp (hiện trong Drawer Xem chi tiết)
                  </label>
                  <input
                    type="text"
                    value={draft.closingNote || ''}
                    onChange={(e) => setDraft({ ...draft, closingNote: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-cyan-600 focus:outline-none"
                  />
                </div>
              </form>

              {/* Xem trước thẻ thực tế */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Xem trước thẻ hiển thị trên Trang chủ
                </div>
                <div className="max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={draft.images[0]?.src || '/assets/su-kien-hong-van-2026.webp'}
                      alt={draft.images[0]?.alt || draft.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-1 text-cyan-800">
                        <Calendar className="h-3.5 w-3.5" /> {draft.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-[#F97316]" /> {draft.location}
                      </span>
                    </div>
                    <div className="text-base font-extrabold text-[#0F172A]">
                      {draft.title || 'Tiêu đề bài viết mới'}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{draft.summary}</p>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {draft.highlights.filter(Boolean).map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'assets' ? (
          <AdminAssetsTab
            appsScriptUrl={config.appsScriptUrl}
            adminPin={config.adminPin}
            onToast={showToast}
          />
        ) : (
          /* TAB 2: THIẾT LẬP & XUẤT BẢN */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleSaveSettings}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
            >
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                Thiết lập hiển thị mục Tin tức &amp; Bảo mật /admin
              </h2>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Tiêu đề khu vực Tin tức trên trang chủ
                </label>
                <input
                  type="text"
                  value={config.sectionTitle}
                  onChange={(e) => setConfig({ ...config, sectionTitle: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Mô tả ngắn dưới tiêu đề
                </label>
                <textarea
                  rows={2}
                  value={config.sectionSubtitle}
                  onChange={(e) => setConfig({ ...config, sectionSubtitle: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Số bài tối đa hiện trên trang chủ
                  </label>
                  <select
                    value={config.maxVisible}
                    onChange={(e) =>
                      setConfig({ ...config, maxVisible: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value={0}>Hiện tất cả bài đang bật</option>
                    <option value={2}>2 bài mới nhất</option>
                    <option value={4}>4 bài mới nhất</option>
                    <option value={6}>6 bài mới nhất</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Đổi mã PIN vào /admin
                  </label>
                  <input
                    type="text"
                    value={config.adminPin}
                    onChange={(e) => setConfig({ ...config, adminPin: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                >
                  <Save className="h-4 w-4" /> Lưu thiết lập
                </button>
                <button
                  type="button"
                  onClick={handleResetDefault}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" /> Khôi phục bản gốc
                </button>
              </div>
            </form>

            {/* Khối xuất bản lên web cho mọi người xem */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div>
                <h2 className="text-lg font-extrabold text-[#0F172A]">
                  Xuất bản cho khách toàn trang web xem
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Mọi thay đổi hiện tại tự động lưu vào trình duyệt để bạn xem trước ngay trên{' '}
                  <a href="/#hanh-trinh" className="font-bold text-cyan-700 underline">
                    /#hanh-trinh
                  </a>
                  . Để khách truy cập từ máy khác thấy bài mới, chọn 1 trong 2 cách:
                </p>
              </div>

              {/* Cách 1: Xuất code cập nhật GitHub / dist */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="text-sm font-extrabold text-[#0F172A]">
                  Cách 1 (Khuyên dùng với GitHub / dist): Xuất mã cập nhật file content.ts
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopy('ts', generateContentTsSnippet(events))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-orange-600"
                  >
                    {copiedKey === 'ts' ? (
                      <>
                        <Check className="h-4 w-4" /> Đã copy fieldEvents
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" /> Copy code src/data/content.ts
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <Download className="h-4 w-4" /> Tải file JSON sao lưu
                  </button>
                </div>
              </div>

              {/* Cách 2: Đồng bộ Cloud qua Google Apps Script */}
              <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 p-4 space-y-3">
                <div className="text-sm font-extrabold text-[#0F172A]">
                  Cách 2 (Không cần build lại code): Lưu &amp; đọc trực tiếp qua Google Sheet
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    URL Google Apps Script Web App
                  </label>
                  <input
                    type="url"
                    value={config.appsScriptUrl}
                    onChange={(e) => setConfig({ ...config, appsScriptUrl: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={config.enableCloudSync}
                    onChange={(e) => {
                      const next = { ...config, enableCloudSync: e.target.checked };
                      setConfig(next);
                      saveLocalNewsState(events, next);
                    }}
                    className="h-4 w-4 rounded border-slate-300 text-cyan-600"
                  />
                  Cho phép trang chủ tự động đọc tin mới từ Google Sheet (nếu đã thêm hàm doGet)
                </label>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    disabled={cloudPublishing}
                    onClick={handlePublishCloud}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-700 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-cyan-800 disabled:opacity-60"
                  >
                    <CloudUpload className="h-4 w-4" />
                    {cloudPublishing ? 'Đang đẩy lên Sheet...' : 'Đẩy tin lên Google Sheet'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy('gas', APPS_SCRIPT_NEWS_EXTENSION)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100"
                  >
                    {copiedKey === 'gas' ? (
                      <>
                        <Check className="h-4 w-4" /> Đã copy mã Apps Script
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" /> Copy mã bổ sung Apps Script
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminApp;
