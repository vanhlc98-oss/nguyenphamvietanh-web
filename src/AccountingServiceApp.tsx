import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Calculator,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  MessageCircle,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { PrivateLeadSection, PrivateServiceShell } from './components/PrivateServiceShell';
import {
  ACCOUNTING_MODE_PROFILES,
  ACCOUNTING_TASK_CHECKLIST,
  ACCOUNTING_WORKFLOW_STEPS,
  AccountingModeId,
} from './data/accountingService';
import { privateProfile } from './data/privateServices';

export function AccountingServiceApp() {
  const [selectedId, setSelectedId] = useState<AccountingModeId>('truong-hoc');
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [checkedTasks, setCheckedTasks] = useState<string[]>([
    'Ghi tăng tài sản mới',
    'Tính hao mòn chuẩn Thông tư 141',
    'Kết xuất trọn bộ Báo cáo nộp kỳ',
  ]);

  const activeMode = useMemo(
    () =>
      ACCOUNTING_MODE_PROFILES.find((item) => item.id === selectedId) ||
      ACCOUNTING_MODE_PROFILES[0],
    [selectedId]
  );

  const [selectedInterest, setSelectedInterest] = useState(activeMode.defaultInterest);

  const handleSelectMode = (id: AccountingModeId) => {
    setSelectedId(id);
    const found = ACCOUNTING_MODE_PROFILES.find((item) => item.id === id);
    if (found) setSelectedInterest(found.defaultInterest);
    setRoleModalOpen(false);
  };

  const toggleTask = (title: string) => {
    setCheckedTasks((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const customChecklistText = useMemo(() => {
    if (checkedTasks.length === 0) return '';
    return `Nhóm: ${activeMode.name}. Phần việc cần hỗ trợ trên phần mềm QLTS: ${checkedTasks.join(', ')}.`;
  }, [activeMode.name, checkedTasks]);

  const interestOptions = useMemo(
    () => [
      ...ACCOUNTING_MODE_PROFILES.map((m) => m.defaultInterest),
      'Hỗ trợ kiểm tra riêng qua UltraViewer / Zalo theo buổi',
    ],
    []
  );

  return (
    <PrivateServiceShell
      currentKey="ke-toan-qlts"
      headerSubtitle="Kế toán Tài sản công & TT 141"
      navAnchors={[
        { href: '#chon-mo-hinh', label: 'Đơn vị & Phần mềm' },
        { href: '#viec-lam-thay', label: '6 Nhóm việc xử lý' },
        { href: '#quy-trinh', label: 'Quy trình & Bảo mật' },
        { href: '#lien-he', label: 'Gửi yêu cầu' },
      ]}
      roleButtonLabel={`Đơn vị: ${activeMode.shortName}`}
      onRoleButtonClick={() => setRoleModalOpen(true)}
      stickyCtaLabel="Nhờ xử lý QLTS"
      stickyCtaHref="#lien-he"
    >
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold text-orange-700 shadow-xs dark:bg-orange-500/15 dark:text-orange-300">
              <Calculator className="h-3.5 w-3.5" />
              <span>Dịch vụ Riêng #2 · Chỉ dành riêng cho Kế toán &amp; Cán bộ quản lý tài sản</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#0F2A4A] dark:text-white sm:text-4xl lg:text-5xl">
              Kế Toán Chỉ Cần Nhắn Việc —{' '}
              <span className="text-gradient-orange">Mình Xử Lý Trọn Bộ</span> Phần Mềm &amp; Hồ Sơ Tài Sản
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Hỗ trợ toàn bộ thao tác trên <strong>MISA QLTS, MISA Mimosa, Toàn Cầu, QLTS địa phương</strong>: khi có tăng/giảm tài sản bạn chỉ cần nhắn gửi thông tin, đến kỳ báo cáo mình làm thay trọn gói từ <strong>tính hao mòn Thông tư 141, phân tích số liệu đến soạn Tờ trình, Kế hoạch &amp; xuất trọn bộ Báo cáo</strong> để Kế toán soát lại và trình ký.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setRoleModalOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#0F2A4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950"
              >
                <Users className="h-4 w-4" />
                <span>Chọn loại đơn vị &amp; phần mềm của bạn</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#viec-lam-thay"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-orange-500/40 bg-orange-50 px-5 py-3 text-sm font-bold text-orange-700 transition hover:bg-[#F97316] hover:text-white dark:bg-orange-500/15 dark:text-orange-300"
              >
                <FileSpreadsheet className="h-4 w-4" /> Tích chọn phần việc cần làm thay
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="/tra-cuu-tai-san/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-50/90 px-4 py-2 text-xs sm:text-sm font-bold text-cyan-800 transition hover:bg-cyan-600 hover:text-white dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500 dark:hover:text-slate-950"
              >
                <Search className="h-4 w-4" />
                <span>Tra cứu hồ sơ đơn vị (Link ghim / SĐT)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/moi-tai-san/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 transition hover:border-orange-300 hover:text-orange-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Award className="h-4 w-4 text-orange-500" />
                <span>Trang mời đơn vị dùng trọn gói</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-50">
                <img
                  src="/assets/mockup-qlts-ke-toan.webp"
                  alt="Giao diện phần mềm quản lý tài sản công và tính hao mòn chuẩn Thông tư 141"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-extrabold text-white">
                  Chuẩn Thông tư 141 · Đa phần mềm QLTS
                </span>
              </div>
              <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                <div className="font-extrabold text-[#0F2A4A] dark:text-white">
                  2 hình thức phối hợp cực kỳ nhẹ nhàng:
                </div>
                <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-white p-2.5 shadow-2xs dark:bg-slate-900">
                    <span className="font-bold text-orange-600">Cách 1 (Khuyên dùng):</span> Giao tài khoản để mình trực tiếp xử lý trọn kỳ &amp; gửi lại bộ báo cáo.
                  </div>
                  <div className="rounded-xl bg-white p-2.5 shadow-2xs dark:bg-slate-900">
                    <span className="font-bold text-cyan-700 dark:text-cyan-400">Cách 2:</span> Mở UltraViewer / Zalo kèm 1-1 ngay trên máy Kế toán.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: ĐƠN VỊ & PHẦN MỀM */}
      <section id="chon-mo-hinh" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            Sát thực tế từng loại đơn vị &amp; phần mềm
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
            Chọn đúng mô hình đơn vị của bạn
          </h2>
        </div>

        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2">
          {ACCOUNTING_MODE_PROFILES.map((mode) => {
            const active = mode.id === selectedId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleSelectMode(mode.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center rounded-2xl border px-4 py-2.5 text-sm font-bold transition ${
                  active
                    ? 'border-[#0F2A4A] bg-[#0F2A4A] text-white shadow-lg dark:border-cyan-400 dark:bg-cyan-500 dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-orange-500/60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {mode.name}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
              <Sparkles className="h-3.5 w-3.5" /> {activeMode.softwareBadge}
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-2xl">
            {activeMode.headline}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {activeMode.summary}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activeMode.deliverables.map((d) => (
              <div
                key={d}
                className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: 6 NHÓM VIỆC LÀM THAY TRỌN GÓI */}
      <section id="viec-lam-thay" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Tích chọn phần việc muốn bàn giao xử lý
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
              Tất tần tật nghiệp vụ Tài sản công — bạn chọn việc cần, mình xử lý thay
            </h2>
          </div>
          <span className="text-xs font-bold text-orange-600 dark:text-orange-400">
            Đã chọn {checkedTasks.length}/6 hạng mục
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACCOUNTING_TASK_CHECKLIST.map((task) => {
            const isChecked = checkedTasks.includes(task.title);
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleTask(task.title)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition ${
                  isChecked
                    ? 'border-orange-500 bg-orange-50/70 shadow-md dark:bg-orange-950/30'
                    : 'border-slate-200 bg-white hover:border-cyan-500/60 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                      {task.title}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                        isChecked
                          ? 'border-orange-500 bg-[#F97316] text-white'
                          : 'border-slate-300 bg-white text-transparent dark:border-slate-700 dark:bg-slate-800'
                      }`}
                    >
                      ✓
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {task.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-500/30 bg-cyan-50/70 p-4 dark:bg-cyan-950/30">
          <div className="text-xs sm:text-sm font-semibold text-[#0F2A4A] dark:text-cyan-200">
            Các mục bạn vừa tích chọn đã được gắn sẵn vào nút nhắn Zalo &amp; Form tư vấn bên dưới.
          </div>
          <a
            href={`${privateProfile.zaloUrl}?text=${encodeURIComponent(
              `Chào Việt Anh, mình là Kế toán (${activeMode.shortName}), muốn nhờ hỗ trợ trên phần mềm QLTS: ${
                checkedTasks.join(', ') || 'trọn gói kỳ báo cáo'
              }.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-orange-600 transition"
          >
            <MessageCircle className="h-4 w-4" /> Gửi danh sách việc qua Zalo ngay
          </a>
        </div>
      </section>

      {/* QUY TRÌNH & NGUYÊN TẮC BẢO MẬT / PHÁP LÝ */}
      <section id="quy-trinh" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900/90 lg:col-span-8">
            <h2 className="font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-2xl">
              Quy trình phối hợp nhẹ nhàng — Không dồn việc cuối kỳ
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ACCOUNTING_WORKFLOW_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <span className="inline-block rounded-lg bg-[#0F2A4A] px-2.5 py-0.5 text-[11px] font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950">
                    {st.step}
                  </span>
                  <div className="mt-2 text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                    {st.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-[#0F2A4A] p-6 text-white shadow-xl lg:col-span-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-extrabold">
              Minh bạch Bảo mật &amp; Trách nhiệm
            </h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-slate-200">
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Tài khoản QLTS &amp; chứng từ đơn vị chỉ dùng xử lý đúng kỳ công việc, không sao lưu riêng.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Khuyến khích Kế toán đổi mật khẩu phần mềm ngay sau khi chốt xong báo cáo kỳ.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>Làm dịch vụ cá nhân hỗ trợ kỹ thuật &amp; lập hồ sơ biểu mẫu; Kế toán / Thủ trưởng đơn vị kiểm tra số liệu và trực tiếp ký duyệt ban hành đúng quy định pháp luật.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <PrivateLeadSection
        sourceLabel="Trang Hỗ trợ Kế toán QLTS (/ke-toan-qlts)"
        heading="Gửi yêu cầu xử lý phần mềm Tài sản công"
        subheading="Cho mình biết tên phần mềm (MISA QLTS, Mimosa, Toàn Cầu, QLTS địa phương...) và kỳ báo cáo cần chốt, mình sẽ nhắn Zalo trao đổi cụ thể ngay."
        interestOptions={interestOptions}
        selectedInterest={selectedInterest}
        onSelectInterest={setSelectedInterest}
        defaultRole={activeMode.name}
        roleInputLabel="Đơn vị / Trường học & Phần mềm đang dùng"
        unitPlaceholder="VD: Trường THCS A – MISA QLTS hoặc UBND Xã B – Toàn Cầu"
        messagePlaceholder="VD: Sắp tới kỳ chốt báo cáo tài sản năm & rà soát TT 141, cần hỗ trợ nhập tăng/giảm và xuất báo cáo..."
        prefilledMessage={customChecklistText}
        zaloDirectMessage={`Chào Việt Anh, mình là Kế toán (${activeMode.shortName}), muốn nhờ hỗ trợ phần mềm QLTS.`}
      />

      {roleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h3 className="font-display text-lg font-extrabold text-[#0F2A4A] dark:text-white">
                Chọn loại đơn vị &amp; phần mềm QLTS bạn đang dùng
              </h3>
              <button
                type="button"
                onClick={() => setRoleModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2.5">
              {ACCOUNTING_MODE_PROFILES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => handleSelectMode(mode.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    mode.id === selectedId
                      ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/30'
                      : 'border-slate-200 hover:border-cyan-500 dark:border-slate-800'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                    {mode.name}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-orange-600 dark:text-orange-400">
                    {mode.softwareBadge}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </PrivateServiceShell>
  );
}

export default AccountingServiceApp;
