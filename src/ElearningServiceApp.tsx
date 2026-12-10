import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Maximize2,
  MessageCircle,
  Mic,
  Play,
  ShieldCheck,
  Sparkles,
  Square,
  Users,
  X,
} from 'lucide-react';
import { PrivateLeadSection, PrivateServiceShell } from './components/PrivateServiceShell';
import {
  ELEARNING_PURPOSE_PROFILES,
  ELEARNING_WORKFLOW_STEPS,
  ElearningPurposeId,
} from './data/elearningService';
import {
  privateProfile,
  privateSampleLessons,
  PrivateSampleLesson,
} from './data/privateServices';

export function ElearningServiceApp() {
  const [selectedId, setSelectedId] = useState<ElearningPurposeId>('du-thi');
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [fullscreenLesson, setFullscreenLesson] = useState<PrivateSampleLesson | null>(null);

  const activePurpose = useMemo(
    () =>
      ELEARNING_PURPOSE_PROFILES.find((item) => item.id === selectedId) ||
      ELEARNING_PURPOSE_PROFILES[0],
    [selectedId]
  );

  const [selectedInterest, setSelectedInterest] = useState(activePurpose.defaultInterest);

  const handleSelectPurpose = (id: ElearningPurposeId) => {
    setSelectedId(id);
    const found = ELEARNING_PURPOSE_PROFILES.find((item) => item.id === id);
    if (found) setSelectedInterest(found.defaultInterest);
    setRoleModalOpen(false);
  };

  const interestOptions = useMemo(
    () => [
      ...ELEARNING_PURPOSE_PROFILES.map((p) => p.defaultInterest),
      'Chỉ cần hỗ trợ nhân bản giọng nói AI / lồng tiếng cho bài có sẵn',
    ],
    []
  );

  return (
    <PrivateServiceShell
      currentKey="bai-giang-dien-tu"
      headerSubtitle="Thiết kế Bài giảng Điện tử A–Z"
      navAnchors={[
        { href: '#muc-dich', label: 'Mục đích sử dụng' },
        { href: '#quy-trinh-ai', label: 'Quy trình A–Z' },
        { href: '#bai-giang-mau', label: 'Bài giảng mẫu' },
        { href: '#bao-mat-giong', label: 'Bảo mật giọng AI' },
        { href: '#lien-he', label: 'Đặt làm bài' },
      ]}
      roleButtonLabel={`Mục đích: ${activePurpose.shortName}`}
      onRoleButtonClick={() => setRoleModalOpen(true)}
      stickyCtaLabel="Gửi giáo án tư vấn"
      stickyCtaHref="#lien-he"
    >
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/90 px-3.5 py-1.5 text-xs font-extrabold text-[#0F2A4A] shadow-xs dark:bg-slate-900 dark:text-cyan-300">
              <Mic className="h-3.5 w-3.5 text-[#F97316]" />
              <span>Dịch vụ Riêng #1 · Học liệu số Avina, Giọng AI &amp; SCORM / HTML5</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.15] text-[#0F2A4A] dark:text-white sm:text-4xl lg:text-5xl">
              Từ Giáo Án Thô Thành{' '}
              <span className="text-gradient-tech">Bài Giảng Điện Tử</span> Sống Động A–Z
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Thầy cô chỉ cần gửi file Word / PowerPoint sẵn có và 1 đoạn thu âm 30–60 giây. Mình lo trọn gói từ{' '}
              <strong>biên tập kịch bản sư phạm, dàn trang Avina, lồng giọng AI giữ đúng chất giọng giáo viên</strong>, đến trò chơi tương tác và đóng gói <strong>SCORM / HTML5</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setRoleModalOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#0F2A4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950"
              >
                <Users className="h-4 w-4" />
                <span>Bạn làm bài để làm gì? Chọn nhu cầu</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#bai-giang-mau"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-orange-500/40 bg-orange-50 px-5 py-3 text-sm font-bold text-orange-700 transition hover:bg-[#F97316] hover:text-white dark:bg-orange-500/15 dark:text-orange-300"
              >
                <Play className="h-4 w-4" /> Chơi thử bài giảng mẫu thật
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-50">
                <img
                  src="/assets/services/elearning-pipeline.jpg"
                  alt="Quy trình chuyển giáo án Word PowerPoint và giọng đọc AI thành bài giảng E-Learning tương tác"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0F2A4A]/90 px-3 py-1 text-[11px] font-extrabold text-white">
                  Avina + AI Voice Cloning + SCORM
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                {[
                  { top: '30–60s', bot: 'Giọng đọc mẫu' },
                  { top: 'Avina', bot: 'Slide & Game' },
                  { top: 'SCORM / Web', bot: 'Nộp thi & LMS' },
                ].map((badge) => (
                  <div
                    key={badge.top}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="text-xs font-extrabold text-[#0F2A4A] dark:text-cyan-400">
                      {badge.top}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{badge.bot}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: BẠN LÀM BÀI CHO MỤC ĐÍCH NÀO? */}
      <section id="muc-dich" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            Tư vấn đúng chuẩn đầu ra
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
            Chọn đúng mục đích để nhận phương án thiết kế phù hợp
          </h2>
        </div>

        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2">
          {ELEARNING_PURPOSE_PROFILES.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPurpose(item.id)}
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

        <div className="mt-5 grid grid-cols-1 gap-6 rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-xl dark:border-slate-800 dark:bg-[#0D1526]/95 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-3 py-1 text-xs font-extrabold text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" /> {activePurpose.badge}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5 text-orange-500" /> {activePurpose.turnaround}
              </span>
            </div>

            <h3 className="font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-2xl">
              {activePurpose.headline}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activePurpose.summary}
            </p>

            <ul className="space-y-2.5 pt-1">
              {activePurpose.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-orange-500/25 bg-orange-50/70 px-4 py-3 text-xs font-bold text-orange-900 dark:bg-orange-950/30 dark:text-orange-200">
              Định dạng bàn giao đề xuất: <span className="underline">{activePurpose.recommendedOutput}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-700">
              <img
                src="/assets/screen-avina.webp"
                alt="Giao diện phần mềm thiết kế bài giảng E-Learning Avina Authoring Tool"
                className="aspect-video w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="#lien-he"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-xs font-extrabold text-white shadow-md hover:bg-orange-600 transition"
              >
                Gửi giáo án nhận báo giá <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`${privateProfile.zaloUrl}?text=${encodeURIComponent(
                  `Chào Việt Anh, mình đang quan tâm dịch vụ ${activePurpose.defaultInterest}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <MessageCircle className="h-4 w-4 text-orange-500" /> Nhắn Zalo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: TRẢI NGHIỆM BÀI GIẢNG MẪU CHẠY THẬT */}
      <section id="bai-giang-mau" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Sản phẩm thực tế đã xuất bản HTML5
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-3xl">
            Bấm trải nghiệm trực tiếp 2 bài giảng mẫu ngay tại đây
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {privateSampleLessons.map((lesson) => {
            const isPlaying = activeLessonId === lesson.id;
            return (
              <div
                key={lesson.id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative aspect-video bg-slate-900">
                  {isPlaying ? (
                    <iframe
                      src={lesson.demoUrl}
                      title={lesson.title}
                      className="h-full w-full border-0"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      <img
                        src={lesson.thumbnailUrl}
                        alt={lesson.thumbnailAlt}
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                      <span className="absolute top-3 left-3 rounded-full bg-cyan-500/95 px-3 py-1 text-[11px] font-extrabold text-slate-950">
                        {lesson.tagLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveLessonId(lesson.id)}
                        className="absolute inset-0 m-auto flex h-14 w-fit items-center gap-2 rounded-full bg-[#F97316] px-5 text-sm font-extrabold text-white shadow-2xl transition hover:scale-105 hover:bg-orange-600"
                      >
                        <Play className="h-4 w-4 fill-current" /> {lesson.ctaLabel}
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0F2A4A] dark:text-white">
                      {lesson.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {lesson.subject}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {isPlaying && (
                      <button
                        type="button"
                        onClick={() => setActiveLessonId(null)}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-300 px-3 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                      >
                        <Square className="h-3.5 w-3.5" /> Thu gọn
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setFullscreenLesson(lesson)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2A4A] px-3.5 text-xs font-extrabold text-white dark:bg-cyan-500 dark:text-slate-950"
                    >
                      <Maximize2 className="h-3.5 w-3.5" /> Mở rộng toàn màn
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION: QUY TRÌNH & BẢO MẬT GIỌNG NÓI */}
      <section id="quy-trinh-ai" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900/90 lg:col-span-8">
            <h2 className="font-display text-xl font-extrabold text-[#0F2A4A] dark:text-white sm:text-2xl">
              Quy trình 4 bước từ file giáo án thô đến khi bàn giao
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ELEARNING_WORKFLOW_STEPS.map((st) => (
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

          <div
            id="bao-mat-giong"
            className="flex flex-col justify-between rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0F2A4A] to-slate-900 p-6 text-white shadow-xl lg:col-span-4"
          >
            <div className="space-y-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold">
                Cam kết bảo mật mẫu giọng nói &amp; giáo án
              </h3>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-200">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>Mẫu giọng đọc chỉ dùng lồng đúng bài giảng thầy cô đặt hàng.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>Không lưu trữ lâu dài, không chia sẻ hay sử dụng cho mục đích khác.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>Xóa toàn bộ file gốc &amp; mẫu giọng khỏi máy ngay sau khi bàn giao xong.</span>
                </li>
              </ul>
            </div>

            <a
              href="#lien-he"
              className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-orange-600 transition"
            >
              Đặt làm bài giảng ngay <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <PrivateLeadSection
        sourceLabel="Trang Thiết kế Bài giảng Điện tử (/bai-giang-dien-tu)"
        heading="Gửi thông tin giáo án cần chuyển thành E-Learning"
        subheading="Cho mình biết môn học, thời lượng dự kiến và định dạng cần xuất (SCORM / HTML5), mình sẽ nhắn lại qua Zalo báo tiến độ và chi phí rõ ràng."
        interestOptions={interestOptions}
        selectedInterest={selectedInterest}
        onSelectInterest={setSelectedInterest}
        defaultRole={activePurpose.name}
        roleInputLabel="Trường / Đơn vị & Môn học"
        unitPlaceholder="VD: Trường Tiểu học A – Tiếng Việt lớp 4"
        messagePlaceholder="VD: Mình có giáo án PowerPoint 18 slide cần làm bài dự thi, có ghép giọng đọc AI của mình và xuất SCORM..."
        zaloDirectMessage={`Chào Việt Anh, mình cần hỗ trợ ${activePurpose.defaultInterest}.`}
      />

      {/* MODAL CHỌN MỤC ĐÍCH */}
      {roleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h3 className="font-display text-lg font-extrabold text-[#0F2A4A] dark:text-white">
                Bạn làm bài giảng điện tử cho nhu cầu nào?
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
              {ELEARNING_PURPOSE_PROFILES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPurpose(item.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    item.id === selectedId
                      ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/30'
                      : 'border-slate-200 hover:border-cyan-500 dark:border-slate-800'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[#0F2A4A] dark:text-white">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-orange-600 dark:text-orange-400">
                    {item.recommendedOutput}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL FULLSCREEN DEMO */}
      {fullscreenLesson && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between text-white">
            <div className="font-display text-sm font-extrabold sm:text-base">
              {fullscreenLesson.title}
            </div>
            <button
              type="button"
              onClick={() => setFullscreenLesson(null)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white/15 px-3.5 text-xs font-bold hover:bg-white/25"
            >
              <X className="h-4 w-4" /> Đóng
            </button>
          </div>
          <iframe
            src={fullscreenLesson.demoUrl}
            title={fullscreenLesson.title}
            className="w-full flex-1 rounded-2xl border border-white/15 bg-white"
            allowFullScreen
          />
        </div>
      )}
    </PrivateServiceShell>
  );
}

export default ElearningServiceApp;
