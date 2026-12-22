import React, { useMemo, useState } from 'react';
import {
  Award,
  Building2,
  Check,
  CloudUpload,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  ASSET_LOG_CATEGORIES,
  AssetActivityCategory,
  AssetActivityLog,
  AssetActivityStatus,
  PublicAssetUnit,
  SOFTWARE_CATALOG_META,
  UnitCategoryId,
} from '../types/publicAssets';
import {
  APPS_SCRIPT_ASSETS_EXTENSION,
  createEmptyUnit,
  generateUnitCode,
  loadLocalAssetUnits,
  normalizeUnitCode,
  publishAssetUnitsToCloud,
  resetLocalAssetUnits,
  saveLocalAssetUnits,
} from '../utils/assetPortalStorage';

interface AdminAssetsTabProps {
  appsScriptUrl: string;
  adminPin: string;
  onToast: (message: string) => void;
}

const LOG_STATUS_OPTIONS: AssetActivityStatus[] = [
  'Hoàn thành',
  'Đang xử lý',
  'Chờ đơn vị ký',
];

function getTodayFormatted(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function AdminAssetsTab({ appsScriptUrl, adminPin, onToast }: AdminAssetsTabProps) {
  const [units, setUnits] = useState<PublicAssetUnit[]>(() => loadLocalAssetUnits());
  const [selectedUnitId, setSelectedUnitId] = useState<string>(() => {
    const initial = loadLocalAssetUnits();
    return initial[0]?.id || '';
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [cloudPublishing, setCloudPublishing] = useState(false);
  const [showAppsScriptCode, setShowAppsScriptCode] = useState(false);

  // Quick-add log state
  const [logDate, setLogDate] = useState(() => getTodayFormatted());
  const [logSoftware, setLogSoftware] = useState('Cả hệ thống phần mềm đơn vị');
  const [logCategory, setLogCategory] = useState<AssetActivityCategory>('Ghi tăng tài sản');
  const [logStatus, setLogStatus] = useState<AssetActivityStatus>('Hoàn thành');
  const [logTitle, setLogTitle] = useState('');
  const [logDetail, setLogDetail] = useState('');

  const selectedUnit = useMemo(
    () => units.find((u) => u.id === selectedUnitId) || units[0] || null,
    [units, selectedUnitId]
  );

  const filteredUnits = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return units;
    return units.filter(
      (u) =>
        u.unitName.toLowerCase().includes(q) ||
        u.unitCode.toLowerCase().includes(q) ||
        u.phones.some((p) => p.includes(q)) ||
        u.areaLabel.toLowerCase().includes(q)
    );
  }, [units, searchTerm]);

  const originUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://nguyenphamvietanh.io.vn';

  const pinnedUrl = selectedUnit
    ? `${originUrl}/tra-cuu-tai-san/?donvi=${encodeURIComponent(selectedUnit.unitCode)}`
    : '';
  const inviteUrl = `${originUrl}/moi-tai-san/`;

  const persistUnits = (nextUnits: PublicAssetUnit[], toastMessage?: string) => {
    setUnits(nextUnits);
    saveLocalAssetUnits(nextUnits);
    if (toastMessage) onToast(toastMessage);
  };

  const updateSelectedUnit = (updater: (prev: PublicAssetUnit) => PublicAssetUnit) => {
    if (!selectedUnit) return;
    const today = getTodayFormatted();
    const nextUnits = units.map((u) => {
      if (u.id !== selectedUnit.id) return u;
      const updated = updater(u);
      return { ...updated, updatedAt: today };
    });
    setUnits(nextUnits);
  };

  const handleSaveCurrent = () => {
    saveLocalAssetUnits(units);
    onToast('Đã lưu thay đổi đơn vị vào bộ nhớ trình duyệt!');
  };

  const handleAddUnit = () => {
    const fresh = createEmptyUnit();
    fresh.unitName = `Đơn vị mới #${units.length + 1}`;
    fresh.unitCode = generateUnitCode(fresh.unitName);
    const next = [fresh, ...units];
    persistUnits(next, 'Đã thêm đơn vị mới! Hãy điền tên trường, SĐT và bấm Lưu / Đẩy Sheet.');
    setSelectedUnitId(fresh.id);
  };

  const handleDeleteUnit = (id: string) => {
    if (units.length <= 1) {
      onToast('Nên giữ lại ít nhất 1 đơn vị (hoặc bản mẫu) trong danh sách.');
      return;
    }
    if (!window.confirm('Bạn có chắc muốn xóa đơn vị này khỏi danh sách quản trị?')) return;
    const next = units.filter((u) => u.id !== id);
    persistUnits(next, 'Đã xóa đơn vị.');
    if (selectedUnitId === id && next[0]) {
      setSelectedUnitId(next[0].id);
    }
  };

  const handleToggleHidden = (id: string) => {
    const next = units.map((u) => (u.id === id ? { ...u, hidden: !u.hidden } : u));
    persistUnits(next, 'Đã cập nhật trạng thái ẩn/hiện đơn vị.');
  };

  const handleAddActivityLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUnit) return;
    if (!logTitle.trim()) {
      onToast('Vui lòng nhập tiêu đề nghiệp vụ đã làm.');
      return;
    }
    const newLog: AssetActivityLog = {
      id: `log-${Date.now()}`,
      date: logDate.trim() || getTodayFormatted(),
      software: logSoftware.trim() || 'Cả hệ thống phần mềm đơn vị',
      category: logCategory,
      title: logTitle.trim(),
      detail: logDetail.trim() || 'Đã thực hiện chuẩn hóa và lưu hồ sơ trên hệ thống.',
      status: logStatus,
    };
    const nextUnits = units.map((u) =>
      u.id === selectedUnit.id
        ? { ...u, updatedAt: getTodayFormatted(), logs: [newLog, ...u.logs] }
        : u
    );
    persistUnits(nextUnits, 'Đã thêm nhật ký nghiệp vụ mới!');
    setLogTitle('');
    setLogDetail('');
  };

  const handleDeleteLog = (logId: string) => {
    if (!selectedUnit) return;
    const nextUnits = units.map((u) =>
      u.id === selectedUnit.id ? { ...u, logs: u.logs.filter((l) => l.id !== logId) } : u
    );
    persistUnits(nextUnits, 'Đã xóa dòng nhật ký.');
  };

  const handleCopyText = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      onToast(`Đã copy ${label}!`);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      onToast('Không thể copy tự động. Bạn vui lòng bôi đen để copy.');
    }
  };

  const handlePublishCloud = async () => {
    saveLocalAssetUnits(units);
    if (!appsScriptUrl) {
      onToast('Chưa có Apps Script URL. Mở tab "Cài đặt đồng bộ" để dán link Webhook Google Sheet.');
      return;
    }
    setCloudPublishing(true);
    try {
      await publishAssetUnitsToCloud(appsScriptUrl, units, adminPin);
      onToast('Đã gửi toàn bộ danh sách đơn vị Tài sản công lên Google Sheet!');
    } catch {
      onToast('Lỗi khi đẩy dữ liệu lên Google Sheet. Kiểm tra lại Apps Script URL.');
    } finally {
      setCloudPublishing(false);
    }
  };

  const handleResetDemo = () => {
    if (!window.confirm('Khôi phục về dữ liệu mẫu mặc định? Các đơn vị tự thêm chưa lưu JSON sẽ bị ghi đè.')) {
      return;
    }
    const defaults = resetLocalAssetUnits();
    setUnits(defaults);
    if (defaults[0]) setSelectedUnitId(defaults[0].id);
    onToast('Đã khôi phục dữ liệu mẫu Tài sản công.');
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(units, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tai-san-cong-units-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onToast('Đã tải file JSON sao lưu danh sách đơn vị.');
  };

  return (
    <div className="space-y-6">
      {/* Top Action & Universal Invite Bar */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-cyan-800 border border-cyan-200">
              <Building2 className="h-3.5 w-3.5" /> Quản trị Hỗ trợ Tài sản công (4 phần mềm + ...)
            </div>
            <h2 className="mt-2 font-display text-lg font-extrabold text-slate-900">
              Quản lý hồ sơ đơn vị, tài khoản phần mềm &amp; link ghim Zalo riêng
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tick chọn phần mềm nào → màn hình tra cứu của đơn vị chỉ hiện phần mềm đó. Để trống Mã PIN = khách bấm link ghim Zalo là mở xem ngay.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAddUnit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" /> Thêm đơn vị mới
            </button>
            <button
              type="button"
              onClick={handlePublishCloud}
              disabled={cloudPublishing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0F2A4A] to-[#0284C7] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
            >
              <CloudUpload className="h-4 w-4" />
              {cloudPublishing ? 'Đang đẩy Sheet...' : 'Đẩy danh sách lên Google Sheet'}
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4" /> Tải JSON
            </button>
          </div>
        </div>

        {/* Universal Invite Link Strip */}
        <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-orange-200/80 bg-orange-50/70 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-xs">
            <Sparkles className="h-4 w-4 shrink-0 text-orange-600" />
            <div>
              <span className="font-extrabold text-slate-900">Link mời chung mọi đơn vị: </span>
              <code className="rounded bg-white px-2 py-0.5 font-mono text-orange-700 border border-orange-200">
                {inviteUrl}
              </code>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleCopyText('invite-url', inviteUrl, 'link mời chung')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-orange-700 border border-orange-200 hover:bg-orange-100"
            >
              {copiedId === 'invite-url' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              Copy link mời
            </button>
            <a
              href="/moi-tai-san/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-700"
            >
              Mở trang mời <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Unit List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Danh sách đơn vị ({units.length})
              </h3>
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-orange-600"
                title="Khôi phục bản mẫu"
              >
                <RotateCcw className="h-3 w-3" /> Mẫu gốc
              </button>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm tên trường, SĐT, mã..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-medium text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
              />
            </div>

            <div className="max-h-[540px] space-y-2 overflow-y-auto pr-1">
              {filteredUnits.map((unit) => {
                const isSelected = selectedUnit?.id === unit.id;
                const enabledSwCount = [
                  unit.softwares.tongKiemKe.enabled,
                  unit.softwares.csdlSo.enabled,
                  unit.softwares.gSolution.enabled,
                  unit.softwares.misaQlts.enabled,
                  unit.softwares.otherSoftware?.enabled,
                ].filter(Boolean).length;

                return (
                  <div
                    key={unit.id}
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`cursor-pointer rounded-2xl border p-3.5 transition ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-50/70 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-slate-900">
                          {unit.unitName || '(Chưa đặt tên đơn vị)'}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                          SĐT: {unit.phones.filter(Boolean).join(', ') || 'Chưa có'} · {enabledSwCount} PM
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => handleToggleHidden(unit.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-slate-700"
                          title={unit.hidden ? 'Đang ẩn - Bấm để hiện' : 'Đang hiện - Bấm để ẩn'}
                        >
                          {unit.hidden ? <EyeOff className="h-3.5 w-3.5 text-amber-600" /> : <Eye className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteUnit(unit.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          title="Xóa đơn vị"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span className="rounded-md bg-slate-900/5 px-2 py-0.5 font-mono font-semibold text-slate-700">
                        ?donvi={unit.unitCode}
                      </span>
                      {unit.isDemo && (
                        <span className="rounded-md bg-orange-100 px-2 py-0.5 font-bold text-orange-700">
                          Bản mẫu
                        </span>
                      )}
                      {unit.hidden && (
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 font-bold text-amber-700">
                          Đang ẩn
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel: Selected Unit Editor */}
        {selectedUnit && (
          <div className="lg:col-span-8 space-y-5">
            {/* Pinned Zalo Link Box */}
            <div className="rounded-3xl border border-cyan-200 bg-gradient-to-r from-[#0F2A4A] to-[#0E7490] p-5 text-white shadow-md">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-200">
                    <Award className="h-4 w-4 text-amber-300" />
                    Link ghim Zalo riêng cho đơn vị này
                  </div>
                  <p className="mt-1 truncate rounded-xl bg-white/10 px-3 py-2 font-mono text-xs text-white border border-white/15">
                    {pinnedUrl}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyText('pinned-link', pinnedUrl, 'link ghim Zalo riêng')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
                  >
                    {copiedId === 'pinned-link' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    Copy link ghim
                  </button>
                  <a
                    href={`/tra-cuu-tai-san/?donvi=${encodeURIComponent(selectedUnit.unitCode)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2.5 text-xs font-bold text-white border border-white/25 hover:bg-white/25"
                  >
                    Xem thử <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Section 1: Basic Info */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  1. Thông tin định danh &amp; SĐT tra cứu
                </h3>
                <button
                  type="button"
                  onClick={handleSaveCurrent}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-orange-600"
                >
                  <Save className="h-4 w-4" /> Lưu thay đổi đơn vị
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Tên đơn vị / Trường học
                  </label>
                  <input
                    type="text"
                    value={selectedUnit.unitName}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({ ...u, unitName: e.target.value }))
                    }
                    placeholder="VD: Trường THCS Nguyễn Trãi"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-900 outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Mã link ghim riêng (donvi=...)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={selectedUnit.unitCode}
                      onChange={(e) =>
                        updateSelectedUnit((u) => ({
                          ...u,
                          unitCode: normalizeUnitCode(e.target.value),
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-bold text-slate-900 outline-none focus:border-cyan-500 focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateSelectedUnit((u) => ({
                          ...u,
                          unitCode: generateUnitCode(u.unitName || 'don-vi'),
                        }))
                      }
                      className="shrink-0 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-200"
                    >
                      Tạo mã
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    SĐT Kế toán / Tra cứu (cách nhau dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={selectedUnit.phones.join(', ')}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({
                        ...u,
                        phones: e.target.value.split(',').map((s) => s.trim()),
                      }))
                    }
                    placeholder="0912345678, 0987654321"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Nhóm đơn vị
                  </label>
                  <select
                    value={selectedUnit.unitType}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({
                        ...u,
                        unitType: e.target.value as UnitCategoryId,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-cyan-500"
                  >
                    <option value="truong-hoc">Trường học (Mầm non / TH / THCS / THPT)</option>
                    <option value="xa-phuong">Phòng ban Xã / Phường</option>
                    <option value="phong-ban">Phòng ban Sở / Ban ngành</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Địa bàn / Cụm
                  </label>
                  <input
                    type="text"
                    value={selectedUnit.areaLabel}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({ ...u, areaLabel: e.target.value }))
                    }
                    placeholder="VD: Quận Hà Đông, TP Hà Nội"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Người phụ trách / Kế toán
                  </label>
                  <input
                    type="text"
                    value={selectedUnit.contactName}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({ ...u, contactName: e.target.value }))
                    }
                    placeholder="VD: Cô Lan - Kế toán trường"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Huy hiệu nổi bật (hiển thị trên Header khách)
                  </label>
                  <input
                    type="text"
                    value={selectedUnit.supportBadge}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({ ...u, supportBadge: e.target.value }))
                    }
                    className="w-full rounded-xl border border-amber-300 bg-amber-50/70 px-3.5 py-2 text-sm font-extrabold text-amber-900 outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Trạng thái gói
                  </label>
                  <input
                    type="text"
                    value={selectedUnit.packageStatus}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({ ...u, packageStatus: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-bold text-slate-600">
                    <KeyRound className="h-3.5 w-3.5 text-slate-400" />
                    Mã PIN bảo vệ (tùy chọn — để trống = xem luôn)
                  </label>
                  <input
                    type="text"
                    value={selectedUnit.accessPin || ''}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({ ...u, accessPin: e.target.value }))
                    }
                    placeholder="Để trống để khách bấm link ghim mở thẳng"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-mono text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Ghi chú tổng quan hiển thị cho đơn vị
                  </label>
                  <textarea
                    rows={2}
                    value={selectedUnit.overviewNote}
                    onChange={(e) =>
                      updateSelectedUnit((u) => ({ ...u, overviewNote: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: 4 Core Software + Other Software */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  2. Tick chọn Phần mềm đang làm cho đơn vị &amp; Tài khoản / Số lượng
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Chỉ những phần mềm được tick mới xuất hiện trên trang tra cứu của đơn vị này.
                </p>
              </div>

              <div className="space-y-4">
                {(['tongKiemKe', 'csdlSo', 'gSolution', 'misaQlts'] as const).map((swKey) => {
                  const meta = SOFTWARE_CATALOG_META[swKey];
                  const isCsdl = swKey === 'csdlSo';
                  const entry = selectedUnit.softwares[swKey];

                  return (
                    <div
                      key={swKey}
                      className={`rounded-2xl border p-4 transition ${
                        entry.enabled
                          ? 'border-cyan-300 bg-cyan-50/30'
                          : 'border-slate-200 bg-slate-50/60 opacity-75'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <label className="flex cursor-pointer items-center gap-3">
                          <input
                            type="checkbox"
                            checked={entry.enabled}
                            onChange={(e) =>
                              updateSelectedUnit((u) => ({
                                ...u,
                                softwares: {
                                  ...u.softwares,
                                  [swKey]: { ...u.softwares[swKey], enabled: e.target.checked },
                                },
                              }))
                            }
                            className="h-5 w-5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                          />
                          <img
                            src={meta.banner}
                            alt={meta.name}
                            className="h-9 w-20 rounded-lg object-cover border border-slate-200"
                          />
                          <div>
                            <p className="text-sm font-extrabold text-slate-900">{meta.name}</p>
                            <p className="text-[11px] font-semibold text-slate-500">{meta.tag}</p>
                          </div>
                        </label>

                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            entry.enabled
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {entry.enabled ? 'Đang hiển thị' : 'Đang tắt'}
                        </span>
                      </div>

                      {entry.enabled && (
                        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-3 sm:grid-cols-2 lg:grid-cols-4">
                          <div>
                            <label className="mb-1 block text-[11px] font-bold text-slate-600">
                              Số lượng TSCĐ
                            </label>
                            <input
                              type="number"
                              min={0}
                              value={entry.assetCount}
                              onChange={(e) =>
                                updateSelectedUnit((u) => ({
                                  ...u,
                                  softwares: {
                                    ...u.softwares,
                                    [swKey]: {
                                      ...u.softwares[swKey],
                                      assetCount: Math.max(0, Number(e.target.value) || 0),
                                    },
                                  },
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-extrabold text-slate-900"
                            />
                          </div>

                          <div>
                            <label className="mb-1 block text-[11px] font-bold text-slate-600">
                              Số lượng CCDC
                            </label>
                            <input
                              type="number"
                              min={0}
                              value={entry.ccdcCount}
                              onChange={(e) =>
                                updateSelectedUnit((u) => ({
                                  ...u,
                                  softwares: {
                                    ...u.softwares,
                                    [swKey]: {
                                      ...u.softwares[swKey],
                                      ccdcCount: Math.max(0, Number(e.target.value) || 0),
                                    },
                                  },
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-extrabold text-slate-900"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="mb-1 block text-[11px] font-bold text-slate-600">
                              Link đăng nhập phần mềm (tùy chọn)
                            </label>
                            <input
                              type="text"
                              value={entry.portalUrl || ''}
                              onChange={(e) =>
                                updateSelectedUnit((u) => ({
                                  ...u,
                                  softwares: {
                                    ...u.softwares,
                                    [swKey]: { ...u.softwares[swKey], portalUrl: e.target.value },
                                  },
                                }))
                              }
                              placeholder={meta.defaultUrl || 'https://...'}
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800"
                            />
                          </div>

                          {isCsdl ? (
                            <>
                              <div className="sm:col-span-2 rounded-xl border border-cyan-200 bg-white p-3 space-y-2">
                                <p className="text-[11px] font-extrabold uppercase text-cyan-800">
                                  Tài khoản Lãnh đạo (Sở)
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                  <input
                                    type="text"
                                    value={selectedUnit.softwares.csdlSo.leaderAccount.username}
                                    onChange={(e) =>
                                      updateSelectedUnit((u) => ({
                                        ...u,
                                        softwares: {
                                          ...u.softwares,
                                          csdlSo: {
                                            ...u.softwares.csdlSo,
                                            leaderAccount: {
                                              ...u.softwares.csdlSo.leaderAccount,
                                              username: e.target.value,
                                            },
                                          },
                                        },
                                      }))
                                    }
                                    placeholder="Tên đăng nhập LĐ"
                                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs"
                                  />
                                  <input
                                    type="text"
                                    value={selectedUnit.softwares.csdlSo.leaderAccount.password}
                                    onChange={(e) =>
                                      updateSelectedUnit((u) => ({
                                        ...u,
                                        softwares: {
                                          ...u.softwares,
                                          csdlSo: {
                                            ...u.softwares.csdlSo,
                                            leaderAccount: {
                                              ...u.softwares.csdlSo.leaderAccount,
                                              password: e.target.value,
                                            },
                                          },
                                        },
                                      }))
                                    }
                                    placeholder="Mật khẩu LĐ"
                                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs"
                                  />
                                </div>
                              </div>

                              <div className="sm:col-span-2 rounded-xl border border-indigo-200 bg-white p-3 space-y-2">
                                <p className="text-[11px] font-extrabold uppercase text-indigo-800">
                                  Tài khoản Chuyên viên / Kế toán (Sở)
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                  <input
                                    type="text"
                                    value={selectedUnit.softwares.csdlSo.specialistAccount.username}
                                    onChange={(e) =>
                                      updateSelectedUnit((u) => ({
                                        ...u,
                                        softwares: {
                                          ...u.softwares,
                                          csdlSo: {
                                            ...u.softwares.csdlSo,
                                            specialistAccount: {
                                              ...u.softwares.csdlSo.specialistAccount,
                                              username: e.target.value,
                                            },
                                          },
                                        },
                                      }))
                                    }
                                    placeholder="Tên đăng nhập CV"
                                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs"
                                  />
                                  <input
                                    type="text"
                                    value={selectedUnit.softwares.csdlSo.specialistAccount.password}
                                    onChange={(e) =>
                                      updateSelectedUnit((u) => ({
                                        ...u,
                                        softwares: {
                                          ...u.softwares,
                                          csdlSo: {
                                            ...u.softwares.csdlSo,
                                            specialistAccount: {
                                              ...u.softwares.csdlSo.specialistAccount,
                                              password: e.target.value,
                                            },
                                          },
                                        },
                                      }))
                                    }
                                    placeholder="Mật khẩu CV"
                                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs"
                                  />
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="sm:col-span-2">
                                <label className="mb-1 block text-[11px] font-bold text-slate-600">
                                  Tên đăng nhập
                                </label>
                                <input
                                  type="text"
                                  value={selectedUnit.softwares[swKey].username}
                                  onChange={(e) =>
                                    updateSelectedUnit((u) => ({
                                      ...u,
                                      softwares: {
                                        ...u.softwares,
                                        [swKey]: { ...u.softwares[swKey], username: e.target.value },
                                      },
                                    }))
                                  }
                                  placeholder="Tài khoản đăng nhập"
                                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs"
                                />
                              </div>

                              <div className="sm:col-span-2">
                                <label className="mb-1 block text-[11px] font-bold text-slate-600">
                                  Mật khẩu
                                </label>
                                <input
                                  type="text"
                                  value={selectedUnit.softwares[swKey].password}
                                  onChange={(e) =>
                                    updateSelectedUnit((u) => ({
                                      ...u,
                                      softwares: {
                                        ...u.softwares,
                                        [swKey]: { ...u.softwares[swKey], password: e.target.value },
                                      },
                                    }))
                                  }
                                  placeholder="Mật khẩu phần mềm"
                                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs"
                                />
                              </div>
                            </>
                          )}

                          <div className="sm:col-span-2 lg:col-span-4">
                            <input
                              type="text"
                              value={entry.note || ''}
                              onChange={(e) =>
                                updateSelectedUnit((u) => ({
                                  ...u,
                                  softwares: {
                                    ...u.softwares,
                                    [swKey]: { ...u.softwares[swKey], note: e.target.value },
                                  },
                                }))
                              }
                              placeholder="Ghi chú riêng cho phần mềm này (VD: Đã khóa số liệu kiểm kê)..."
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* 5th Open Software Card */}
                {(() => {
                  const other = selectedUnit.softwares.otherSoftware || {
                    enabled: false,
                    softwareName: 'Phần mềm Quản lý Tài sản / Kế toán khác',
                    assetCount: 0,
                    ccdcCount: 0,
                    username: '',
                    password: '',
                    portalUrl: '',
                    note: '',
                  };
                  return (
                    <div
                      className={`rounded-2xl border p-4 transition ${
                        other.enabled
                          ? 'border-indigo-300 bg-indigo-50/30'
                          : 'border-dashed border-slate-300 bg-slate-50/50'
                      }`}
                    >
                      <label className="flex cursor-pointer items-center gap-3">
                        <input
                          type="checkbox"
                          checked={other.enabled}
                          onChange={(e) =>
                            updateSelectedUnit((u) => ({
                              ...u,
                              softwares: {
                                ...u.softwares,
                                otherSoftware: { ...other, enabled: e.target.checked },
                              },
                            }))
                          }
                          className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <div>
                          <p className="text-sm font-extrabold text-slate-900">
                            ... Phần mềm khác (nếu đơn vị có dùng thêm ngoài 4 phần mềm trên)
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Tick vào đây nếu muốn hiển thị thêm thẻ phần mềm thứ 5 trên trang tra cứu của đơn vị.
                          </p>
                        </div>
                      </label>

                      {other.enabled && (
                        <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-200 pt-3 sm:grid-cols-2 lg:grid-cols-4">
                          <div className="sm:col-span-2">
                            <input
                              type="text"
                              value={other.softwareName}
                              onChange={(e) =>
                                updateSelectedUnit((u) => ({
                                  ...u,
                                  softwares: {
                                    ...u.softwares,
                                    otherSoftware: { ...other, softwareName: e.target.value },
                                  },
                                }))
                              }
                              placeholder="Tên phần mềm khác"
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold"
                            />
                          </div>
                          <input
                            type="number"
                            min={0}
                            value={other.assetCount}
                            onChange={(e) =>
                              updateSelectedUnit((u) => ({
                                ...u,
                                softwares: {
                                  ...u.softwares,
                                  otherSoftware: { ...other, assetCount: Number(e.target.value) || 0 },
                                },
                              }))
                            }
                            placeholder="Số TSCĐ"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold"
                          />
                          <input
                            type="number"
                            min={0}
                            value={other.ccdcCount}
                            onChange={(e) =>
                              updateSelectedUnit((u) => ({
                                ...u,
                                softwares: {
                                  ...u.softwares,
                                  otherSoftware: { ...other, ccdcCount: Number(e.target.value) || 0 },
                                },
                              }))
                            }
                            placeholder="Số CCDC"
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold"
                          />
                          <input
                            type="text"
                            value={other.username}
                            onChange={(e) =>
                              updateSelectedUnit((u) => ({
                                ...u,
                                softwares: {
                                  ...u.softwares,
                                  otherSoftware: { ...other, username: e.target.value },
                                },
                              }))
                            }
                            placeholder="Tài khoản"
                            className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs"
                          />
                          <input
                            type="text"
                            value={other.password}
                            onChange={(e) =>
                              updateSelectedUnit((u) => ({
                                ...u,
                                softwares: {
                                  ...u.softwares,
                                  otherSoftware: { ...other, password: e.target.value },
                                },
                              }))
                            }
                            placeholder="Mật khẩu"
                            className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs"
                          />
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Section 3: Daily Activity Logs */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  3. Nhật ký nghiệp vụ &amp; phát sinh hằng ngày ({selectedUnit.logs.length} mục)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Mỗi lần Việt Anh xử lý nghiệp vụ mới, chỉ cần ghi 1 dòng ở đây để trường vào tra cứu nắm được ngay tiến độ.
                </p>
              </div>

              <form
                onSubmit={handleAddActivityLog}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                  <input
                    type="text"
                    value={logDate}
                    onChange={(e) => setLogDate(e.target.value)}
                    placeholder="DD/MM/YYYY"
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900"
                  />
                  <select
                    value={logSoftware}
                    onChange={(e) => setLogSoftware(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="Cả hệ thống phần mềm đơn vị">Cả hệ thống phần mềm</option>
                    <option value={SOFTWARE_CATALOG_META.tongKiemKe.shortName}>
                      {SOFTWARE_CATALOG_META.tongKiemKe.shortName}
                    </option>
                    <option value={SOFTWARE_CATALOG_META.csdlSo.shortName}>
                      {SOFTWARE_CATALOG_META.csdlSo.shortName}
                    </option>
                    <option value={SOFTWARE_CATALOG_META.gSolution.shortName}>
                      {SOFTWARE_CATALOG_META.gSolution.shortName}
                    </option>
                    <option value={SOFTWARE_CATALOG_META.misaQlts.shortName}>
                      {SOFTWARE_CATALOG_META.misaQlts.shortName}
                    </option>
                  </select>
                  <select
                    value={logCategory}
                    onChange={(e) => setLogCategory(e.target.value as AssetActivityCategory)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    {ASSET_LOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <select
                    value={logStatus}
                    onChange={(e) => setLogStatus(e.target.value as AssetActivityStatus)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    {LOG_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <input
                    type="text"
                    value={logTitle}
                    onChange={(e) => setLogTitle(e.target.value)}
                    placeholder="Tiêu đề nghiệp vụ (VD: Ghi tăng 03 máy chiếu phòng bộ môn)"
                    className="sm:col-span-5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-900"
                  />
                  <input
                    type="text"
                    value={logDetail}
                    onChange={(e) => setLogDetail(e.target.value)}
                    placeholder="Chi tiết chứng từ, ghi chú bàn giao..."
                    className="sm:col-span-5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-extrabold text-white hover:bg-slate-800"
                  >
                    <Plus className="h-3.5 w-3.5" /> Thêm dòng
                  </button>
                </div>
              </form>

              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {selectedUnit.logs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-mono font-bold text-slate-800">{log.date}</span>
                        <span className="rounded bg-cyan-50 px-2 py-0.5 font-bold text-cyan-800">
                          {log.software}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
                          {log.category}
                        </span>
                        <span className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">
                          {log.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-slate-900">{log.title}</p>
                      <p className="text-xs text-slate-600">{log.detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLog(log.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 shrink-0"
                      title="Xóa nhật ký"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Google Apps Script Extension Snippet */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <Code2 className="h-4 w-4 text-cyan-700" />
                  <span>Mã Google Apps Script mở rộng (để khách ở thiết bị khác tra cứu qua Google Sheet)</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAppsScriptCode((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {showAppsScriptCode ? 'Thu gọn mã' : 'Xem mã'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        'apps-script-assets',
                        APPS_SCRIPT_ASSETS_EXTENSION,
                        'mã Apps Script Tài sản công'
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    {copiedId === 'apps-script-assets' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    Copy Apps Script
                  </button>
                </div>
              </div>

              {showAppsScriptCode && (
                <pre className="mt-3 max-h-64 overflow-auto rounded-2xl bg-slate-950 p-4 text-[11px] leading-relaxed text-cyan-100">
                  {APPS_SCRIPT_ASSETS_EXTENSION}
                </pre>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
