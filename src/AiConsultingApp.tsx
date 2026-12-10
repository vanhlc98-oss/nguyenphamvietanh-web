import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Coins,
  MessageCircle,
  Sparkles,
  Users,
  Wand2,
  X,
} from 'lucide-react';
import { PrivateLeadSection, PrivateServiceShell } from './components/PrivateServiceShell';
import { AI_CONSULTING_PROFILES, AiRoleId } from './data/aiConsultingService';
import { privateProfile } from './data/privateServices';

export function AiConsultingApp() {
  const [selectedId, setSelectedId] = useState<AiRoleId>('giao-vien');
  const [roleModalOpen, setRoleModalOpen] = useState(false);

  const activeProfile = useMemo(
    () =>
      AI_CONSULTING_PROFILES.find((item) => item.id === selectedId) || AI_CONSULTING_PROFILES[0],
    [selectedId]
  );

  const [selectedInterest, setSelectedInterest] = useState(activeProfile.defaultInterest);

  const handleSelectRole = (id: AiRoleId) => {
    setSelectedId(id);
    const found = AI_CONSULTING_PROFILES.find((item) => item.id === id);
    if (found) setSelectedInterest(found.defaultInterest);
    setRoleModalOpen(false);
  };

  const interestOptions = useMemo(
    () => [
      ...AI_CONSULTING_PROFILES.map((p) => p.defaultInterest),
      'Hỗ trợ cài đặt, đăng ký & tối ưu chi phí gói AI bản quyền',
    ],
    []
  );

  return (
    <PrivateServiceShell
      currentKey="tu-van-ai"
      headerSubtitle="Tư vấn Công cụ & Gói AI"
      navAnchors={[
        { href: '#chon-nghe', label: 'Bạn làm nghề gì?' },
        { href: '#so-sanh-goi', label: 'Miễn phí vs Trả phí' },
        { href: '#lien-he', label: 'Nhận tư vấn gói AI' },
      ]}
      roleButtonLabel={`Bạn là ai? (${activeProfile.shortName})`}
      onRoleButtonClick={() => setRoleModalOpen(true)}
      stickyCtaLabel="Tư vấn gói AI"
      stickyCtaHref="#lien-he"
    >
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800 shadow-xs dark:bg-emerald-500/15 dark:text-emerald-300">
              <Bot className="h-3.5 w-3.5" />
              <span>Dịch vụ Riêng #3 · Tư vấn Chọn Công Cụ, Cài Đặt &amp; Tối Ưu Chi Phí Gói AI</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#0F2A4A] dark:text-white sm:text-4xl lg:text-5xl">
              Chọn Đúng Công Cụ &amp; Gói AI —{' '}
              <span className="text-gradient-tech">Không Tốn Tiền Mua Thừa</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Trên thị trường có hàng chục ứng dụng AI (ChatGPT, Gemini, Claude, NotebookLM, Canva AI, giọng nói AI...). Mình giúp bạn <strong>khảo sát đúng đầu việc hằng ngày</strong> để biết phần nào dùng miễn phí đã đủ, phần nào nên đầu tư 1 gói chuẩn và cài đặt sử dụng ngay.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setRoleModalOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#0F2A4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950"
              >
                <Users className="h-4 w-4" />
                <span>Bạn làm nghề gì? Chọn để xem combo AI</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="/kho-prompt/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-orange-500/40 bg-orange-50 px-5 py-3 text-sm font-bold text-orange-700 transition hover:bg-[#F97316] hover:text-white dark:bg-orange-500/15 dark:text-orange-300"
              >
                <BookOpen className="h-4 w-4" /> Mở Kho 50 Prompt AI miễn phí
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-50">
                <img
                  src="/assets/mockup-ai-workflow.webp"
                  alt="Quy trình thiết lập trợ lý và công cụ AI phục vụ công việc"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold text-white">
                  Combo AI Tiết kiệm · Đúng việc
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 px-1 text-xs">
                <span className="font-bold text-[#0F2A4A] dark:text-white">
                  Kèm hướng dẫn an toàn &amp; bảo mật dữ liệu
                </span>
                <a
                  href="/kho-prompt/"
                  className="shrink-0 whitespace-nowrap font-extrabold text-orange-600 hover:underline"
                >
                  Thử Kho Prompt →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: CHỌN NGHỀ */}
      <section id="chon-nghe" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            Combo đề xuất theo công việc thực tế
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
            Chọn đúng nhóm nghề nghiệp để xem bộ AI khuyên dùng
          </h2>
        </div>

        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2">
          {AI_CONSULTING_PROFILES.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectRole(item.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center rounded-2xl border px-4 py-2.5 text-sm font-bold transition ${
                  active
                    ? 'border-[#0F2A4A] bg-[#0F2A4A] text-white shadow-lg dark:border-cyan-400 dark:bg-cyan-500 dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-500/60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" /> {activeProfile.name}
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-2xl">
              {activeProfile.headline}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activeProfile.summary}
            </p>
            <ul className="space-y-2.5 pt-1">
              {activeProfile.recommendedStack.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="so-sanh-goi" className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                <Coins className="h-4 w-4" /> Tư vấn tối ưu chi phí cho {activeProfile.shortName}:
              </div>
              <div className="rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-700 shadow-2xs dark:bg-slate-950 dark:text-slate-300">
                <strong className="text-[#0F2A4A] dark:text-white">Dùng bản Miễn phí:</strong>{' '}
                {activeProfile.freeSetup}
              </div>
              <div className="rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-700 shadow-2xs dark:bg-slate-950 dark:text-slate-300">
                <strong className="text-orange-600">Khi nào nên nâng cấp trả phí:</strong>{' '}
                {activeProfile.paidAdvice}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={activeProfile.promptLink}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F2A4A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950"
              >
                <Wand2 className="h-3.5 w-3.5" /> Xem Prompt cho {activeProfile.shortName}
              </a>
              <a
                href={`${privateProfile.zaloUrl}?text=${encodeURIComponent(
                  `Chào Việt Anh, mình thuộc nhóm ${activeProfile.name}, nhờ bạn tư vấn chọn công cụ & gói AI phù hợp.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-orange-600"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Nhắn Zalo tư vấn
              </a>
            </div>
          </div>
        </div>
      </section>

      <PrivateLeadSection
        sourceLabel="Trang Tư vấn Công cụ & Gói AI (/tu-van-ai)"
        heading="Nhắn đầu việc của bạn để nhận gợi ý Combo AI tiết kiệm nhất"
        subheading="Mình tư vấn định hướng miễn phí qua Zalo, chỉ báo phí khi bạn cần hỗ trợ cài đặt tài khoản, nâng cấp gói trả phí hoặc xây bộ Trợ lý/Prompt riêng."
        interestOptions={interestOptions}
        selectedInterest={selectedInterest}
        onSelectInterest={setSelectedInterest}
        defaultRole={activeProfile.name}
        roleInputLabel="Nghề nghiệp / Lĩnh vực làm việc"
        unitPlaceholder="VD: Giáo viên Tiểu học, Văn phòng UBND, Chủ shop bán hàng..."
        messagePlaceholder="VD: Mình hay phải soạn văn bản, làm slide và ảnh, muốn hỏi nên dùng công cụ nào tiết kiệm nhất..."
        zaloDirectMessage={`Chào Việt Anh, mình muốn nhờ ${activeProfile.defaultInterest}.`}
      />

      {roleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h3 className="font-display text-lg font-extrabold text-[#0F2A4A] dark:text-white">
                Bạn đang làm công việc gì?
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
              {AI_CONSULTING_PROFILES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectRole(item.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    item.id === selectedId
                      ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/30'
                      : 'border-slate-200 hover:border-cyan-500 dark:border-slate-800'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.headline}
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

export default AiConsultingApp;
