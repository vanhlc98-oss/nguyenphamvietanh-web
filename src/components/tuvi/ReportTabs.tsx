import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarClock,
  Check,
  Copy,
  Layers,
  Sparkles,
  Stars,
  TriangleAlert,
  Wand2,
} from 'lucide-react';
import { PALACE_VIEW_ORDER } from '../../tuvi/data/palaces.ts';
import type { ChartAnalysis } from '../../tuvi/matcher.ts';
import {
  PROMPT_TOPIC_LABELS,
  buildAiPrompt,
  type PromptTopic,
} from '../../tuvi/promptBuilder.ts';
import type { ChartResult } from '../../tuvi/types.ts';
import { GLASS_CARD, TIER_BADGE_CLASS } from './styles.ts';

type TabKey = 'overview' | 'formations' | 'palaces' | 'transit' | 'prompt';

interface ReportTabsProps {
  chart: ChartResult;
  analysis: ChartAnalysis;
  onSelectBranch: (branch: number) => void;
  onChangeViewYear: (year: number) => void;
}

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'overview', label: 'Tổng quan', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { key: 'formations', label: 'Cách cục & Phú', icon: <Stars className="h-3.5 w-3.5" /> },
  { key: 'palaces', label: '12 Cung', icon: <Layers className="h-3.5 w-3.5" /> },
  { key: 'transit', label: 'Vận hạn', icon: <CalendarClock className="h-3.5 w-3.5" /> },
  { key: 'prompt', label: 'Copy Prompt AI', icon: <Wand2 className="h-3.5 w-3.5" /> },
];

export const ReportTabs: React.FC<ReportTabsProps> = ({
  chart,
  analysis,
  onSelectBranch,
  onChangeViewYear,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [orderMode, setOrderMode] = useState<'modern' | 'classicMale' | 'classicFemale'>('modern');
  const [topics, setTopics] = useState<PromptTopic[]>([
    'tong_quan',
    'su_nghiep',
    'tai_chinh',
    'van_han',
  ]);
  const [copied, setCopied] = useState(false);

  const promptText = useMemo(
    () => buildAiPrompt(chart, analysis, topics),
    [chart, analysis, topics]
  );

  const toggleTopic = (t: PromptTopic) => {
    setTopics((prev) =>
      prev.includes(t) ? (prev.length > 1 ? prev.filter((x) => x !== t) : prev) : [...prev, t]
    );
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = promptText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const orderedPalaces = PALACE_VIEW_ORDER[orderMode].map(
    (order) => analysis.palaceAnalyses.find((p) => p.palaceOrder === order)!
  );

  const daiHanList = [...chart.palaces].sort((a, b) => a.daiHanStart - b.daiHanStart);

  return (
    <div className={`${GLASS_CARD} p-4 sm:p-6`}>
      {/* Thanh tab */}
      <div className="mb-5 flex flex-wrap gap-1.5 border-b border-white/10 pb-3">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              activeTab === tab.key
                ? 'border-amber-200/50 bg-amber-300/20 text-amber-100 shadow-[0_0_16px_rgba(251,191,36,0.16)]'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* === TAB: TỔNG QUAN === */}
      {activeTab === 'overview' && (
        <div className="space-y-5">
          {/* Top KPI */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-amber-200/20 bg-gradient-to-br from-amber-300/10 to-transparent p-4">
              <div className="text-[11px] uppercase tracking-wider text-amber-200/80">
                Điểm cân bằng lá số
              </div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-bold text-amber-100">
                  {analysis.overallScore}
                </span>
                <span className="text-xs text-slate-400">/ 100</span>
              </div>
              <div className="mt-1 text-xs text-slate-300">
                {chart.menhCucRelation.label} · {chart.amDuongLy.label}
              </div>
            </div>

            <div className="rounded-xl border border-sky-300/20 bg-gradient-to-br from-sky-400/10 to-transparent p-4">
              <div className="text-[11px] uppercase tracking-wider text-sky-200/80">
                Bát Pháp Mệnh–Thân
              </div>
              <div className="mt-1 font-display text-sm font-bold text-sky-100">
                {analysis.batPhap.title}
              </div>
              <div className="mt-1 font-serif text-xs italic text-sky-200/80">
                “{analysis.batPhap.classicTerm}”
              </div>
            </div>

            <div className="rounded-xl border border-violet-300/20 bg-gradient-to-br from-violet-400/10 to-transparent p-4">
              <div className="text-[11px] uppercase tracking-wider text-violet-200/80">
                Phê Mệnh cô đọng
              </div>
              <div className="mt-1 font-serif text-lg font-semibold italic text-amber-100">
                “{analysis.pheMenh.phrase}”
              </div>
              <div className="mt-0.5 text-xs text-slate-300">{analysis.pheMenh.translation}</div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 text-sm text-slate-300">
            <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-200/85">
              Diễn giải khung Bát Pháp & Phê Mệnh
            </div>
            <p className="leading-relaxed">{analysis.batPhap.description}</p>
            <p className="mt-2 leading-relaxed text-amber-100/85">
              <span className="font-semibold">Gợi ý:</span> {analysis.batPhap.advice}
            </p>
          </div>

          {/* Quan hệ Mệnh – Thân */}
          <div className="rounded-xl border border-indigo-300/20 bg-indigo-500/[0.06] p-4">
            <div className="text-xs font-semibold text-indigo-200">
              {analysis.thanMeaning.title} (Thể – Dụng)
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
              {analysis.thanMeaning.summary}
            </p>
            <p className="mt-1.5 text-xs text-indigo-100/80">
              Gợi ý: {analysis.thanMeaning.advice}
            </p>
          </div>

          {/* Hình dáng & Tính tình */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-200/90">
                Khí chất & Tính tình (Hình tính phú)
              </h4>
              {analysis.temperament.archetypes.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {analysis.temperament.archetypes.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-amber-200/25 bg-amber-300/10 px-2.5 py-0.5 text-[11px] text-amber-100"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              )}
              {analysis.temperament.appearanceStyle.map((s) => (
                <p key={s} className="mb-2 text-xs leading-relaxed text-slate-300">
                  {s}
                </p>
              ))}
              <ul className="space-y-1.5 text-xs text-slate-300">
                {analysis.temperament.personalityPoints.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-200/90">
                Phong cách làm việc & Vai trò hợp
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {analysis.temperament.workStyle.map((w) => (
                  <li key={w}>• {w}</li>
                ))}
              </ul>
              {analysis.temperament.careerHints.length > 0 && (
                <div className="mt-3">
                  <div className="mb-1.5 text-[11px] text-slate-400">Lĩnh vực gợi ý:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.temperament.careerHints.map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-sky-300/25 bg-sky-400/10 px-2.5 py-0.5 text-[11px] text-sky-100"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {analysis.temperament.legends.length > 0 && (
                <div className="mt-3 border-t border-white/10 pt-2.5">
                  <div className="mb-1 text-[11px] text-slate-400">
                    Hình tượng dân gian (Phong Thần – <span className="italic">Toàn Thư</span>):
                  </div>
                  {analysis.temperament.legends.map((l) => (
                    <p key={l.star} className="text-[11px] text-slate-300">
                      <span className="font-medium text-amber-200">{l.star}:</span> {l.legend}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* === TAB: CÁCH CỤC & PHÚ === */}
      {activeTab === 'formations' && (
        <div className="space-y-5">
          <div>
            <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" />
              Cách cục thuận lợi / Nổi bật ({analysis.formations.highlights.length})
            </h4>
            {analysis.formations.highlights.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {analysis.formations.highlights.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.045] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-display text-sm font-semibold text-emerald-100">
                        {f.name}
                      </div>
                      <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-200">
                        {f.grade === 'dac' ? 'Đắc cách' : 'Bán cách'}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-amber-200/80">{f.evidence}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {f.interpretation}
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-100/80">Gợi ý: {f.advice}</p>
                    {f.originalVerse && (
                      <div className="mt-2 border-t border-white/5 pt-1.5 font-serif text-[11px] italic text-slate-400">
                        “{f.originalVerse}”
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs italic text-slate-400">
                Lá số thiên về cách cục cân bằng, ít tụ thành đại cách cổ điển nhưng vẫn có điểm sáng riêng từng cung.
              </p>
            )}
          </div>

          {analysis.formations.cautions.length > 0 && (
            <div>
              <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <TriangleAlert className="h-3.5 w-3.5" />
                Điểm cần lưu ý / Cân bằng ({analysis.formations.cautions.length})
              </h4>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {analysis.formations.cautions.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-xl border border-amber-300/20 bg-amber-500/[0.045] p-3.5"
                  >
                    <div className="font-display text-sm font-semibold text-amber-100">{f.name}</div>
                    <div className="mt-1 text-[11px] text-amber-200/80">{f.evidence}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {f.interpretation}
                    </p>
                    <p className="mt-1 text-[11px] text-amber-100/85">Hướng cân bằng: {f.advice}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-200">
              <BookOpen className="h-3.5 w-3.5" />
              Câu phú khớp lá số ({analysis.matchedPoetry.length})
            </h4>
            {analysis.matchedPoetry.length > 0 ? (
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {analysis.matchedPoetry.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <div className="font-serif text-xs italic text-amber-100">“{v.verse}”</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{v.modernMeaning}</p>
                    <div className="mt-1 text-[10px] text-slate-500">
                      {v.source === 'toan_thu' ? 'Đẩu số cốt tủy phú (Toàn Thư)' : 'Phú nôm cốt tủy VN'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs italic text-slate-400">
                Không có câu phú đặc biệt nào trong kho chọn lọc trùng khớp chặt với bản cung — bạn vẫn có thể dùng tab Copy Prompt AI để phân tích sâu hơn.
              </p>
            )}
          </div>
        </div>
      )}

      {/* === TAB: 12 CUNG === */}
      {activeTab === 'palaces' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-400">
              Bấm vào từng thẻ để soi sáng cung tương ứng trên tinh bàn phía trên.
            </span>
            <div className="inline-flex rounded-full border border-white/10 bg-black/30 p-0.5 text-[11px]">
              {([
                ['modern', 'Hiện đại'],
                ['classicMale', 'Cổ điển Nam'],
                ['classicFemale', 'Cổ điển Nữ'],
              ] as const).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setOrderMode(m)}
                  className={`rounded-full px-2.5 py-1 transition ${
                    orderMode === m
                      ? 'bg-amber-300/20 text-amber-100'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {orderedPalaces.map((pa, idx) => (
              <button
                key={pa.branchIndex}
                type="button"
                onClick={() => onSelectBranch(pa.branchIndex)}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5 text-left transition hover:border-amber-200/35 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/5 text-[10px] text-slate-400">
                      {idx + 1}
                    </span>
                    <span className="font-display text-sm font-semibold text-amber-100">
                      {pa.palaceName}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {chart.palaces[pa.branchIndex].branchName}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] ${TIER_BADGE_CLASS[pa.score.tier]}`}
                  >
                    {pa.score.normalized}/100
                  </span>
                </div>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-300">
                  {pa.summary}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* === TAB: VẬN HẠN === */}
      {activeTab === 'transit' && (
        <div className="space-y-5">
          {/* Chọn năm xem nhanh */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/25 p-3.5">
            <div>
              <div className="text-xs text-slate-400">Đang xem vận hạn năm</div>
              <div className="font-display text-base font-bold text-amber-100">
                {analysis.transitAnalysis.viewYear} ({analysis.transitAnalysis.viewCanChi}) ·{' '}
                {analysis.transitAnalysis.lunarAge} tuổi mụ
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChangeViewYear(analysis.transitAnalysis.viewYear - 1)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-amber-200/40"
              >
                ← Năm trước
              </button>
              <button
                type="button"
                onClick={() => onChangeViewYear(new Date().getFullYear())}
                className="rounded-lg border border-amber-200/25 bg-amber-300/10 px-3 py-1.5 text-xs text-amber-100 hover:bg-amber-300/20"
              >
                Năm nay
              </button>
              <button
                type="button"
                onClick={() => onChangeViewYear(analysis.transitAnalysis.viewYear + 1)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-amber-200/40"
              >
                Năm sau →
              </button>
            </div>
          </div>

          {/* Đại hạn & Tiểu hạn */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-cyan-300/20 bg-cyan-500/[0.045] p-4">
              <div className="text-[11px] uppercase tracking-wider text-cyan-200/80">
                Đại hạn 10 năm hiện tại
              </div>
              {analysis.transitAnalysis.daiHanSummary ? (
                <>
                  <div className="mt-1 font-display text-base font-bold text-cyan-100">
                    {analysis.transitAnalysis.daiHanSummary.rangeLabel} · Cung{' '}
                    {analysis.transitAnalysis.daiHanSummary.palaceName} (
                    {analysis.transitAnalysis.daiHanSummary.branchName})
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {analysis.transitAnalysis.daiHanSummary.headline}
                  </p>
                  <p className="mt-1.5 text-xs text-cyan-100/85">
                    Gợi ý: {analysis.transitAnalysis.daiHanSummary.advice}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-xs text-slate-300">
                  Đang ở giai đoạn đồng hạn (trước khi vào đại vận đầu tiên tuổi {chart.cucValue}).
                </p>
              )}
            </div>

            <div className="rounded-xl border border-amber-300/20 bg-amber-500/[0.045] p-4">
              <div className="text-[11px] uppercase tracking-wider text-amber-200/80">
                Tiểu hạn năm {analysis.transitAnalysis.viewYear}
              </div>
              <div className="mt-1 font-display text-base font-bold text-amber-100">
                Cung {analysis.transitAnalysis.tieuHanSummary.palaceName} (
                {analysis.transitAnalysis.tieuHanSummary.branchName})
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {analysis.transitAnalysis.tieuHanSummary.headline}
              </p>
              <p className="mt-1.5 text-xs text-amber-100/85">
                Gợi ý: {analysis.transitAnalysis.tieuHanSummary.advice}
              </p>
            </div>
          </div>

          {/* 4 khía cạnh */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {analysis.transitAnalysis.aspects.map((a) => (
              <div
                key={a.area}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-3"
              >
                <div className="text-xs font-semibold text-amber-100">
                  {a.area} <span className="font-normal text-slate-400">({a.palaceName})</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{a.summary}</p>
              </div>
            ))}
          </div>

          {/* Lưu Tứ Hóa */}
          <div className="rounded-xl border border-white/10 bg-black/25 p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Lưu Tứ Hóa năm {analysis.transitAnalysis.viewYear} (Lưu Thái Tuế @{' '}
              {analysis.transitAnalysis.luuThaiTuePalaceName})
            </div>
            <div className="grid grid-cols-1 gap-2 text-xs text-slate-300 sm:grid-cols-2">
              <div>• {analysis.transitAnalysis.luuTuHoaNotes.loc}</div>
              <div>• {analysis.transitAnalysis.luuTuHoaNotes.quyen}</div>
              <div>• {analysis.transitAnalysis.luuTuHoaNotes.khoa}</div>
              <div>• {analysis.transitAnalysis.luuTuHoaNotes.ky}</div>
            </div>
          </div>

          {/* Timeline Đại hạn 10 năm */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Lộ trình các Đại hạn (bấm để xem cung trên tinh bàn)
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {daiHanList.slice(0, 12).map((p) => {
                const isCurrent = chart.transit.daiHanBranchIndex === p.branchIndex;
                return (
                  <button
                    key={p.branchIndex}
                    type="button"
                    onClick={() => onSelectBranch(p.branchIndex)}
                    className={`rounded-xl border p-2.5 text-left transition ${
                      isCurrent
                        ? 'border-cyan-300/60 bg-cyan-400/15 text-cyan-50 shadow-[0_0_16px_rgba(34,211,238,0.18)]'
                        : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-[11px] font-bold">
                      {p.daiHanStart}–{p.daiHanEnd}t
                    </div>
                    <div className="truncate text-xs">{p.palaceName}</div>
                    <div className="text-[10px] text-slate-400">
                      {p.branchName} · {analysis.palaceScores[p.branchIndex].normalized}đ
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === TAB: COPY PROMPT AI === */}
      {activeTab === 'prompt' && (
        <div className="space-y-4">
          <div className="text-xs leading-relaxed text-slate-300">
            Prompt đã đính kèm sẵn dữ liệu 12 cung, miếu/hãm, Tứ Hóa, cách cục và câu phú khớp
            bằng code để bạn dán thẳng vào ChatGPT / Gemini / Claude mà không lo AI bịa sao.
          </div>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(PROMPT_TOPIC_LABELS) as PromptTopic[]).map((t) => {
              const active = topics.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTopic(t)}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    active
                      ? 'border-amber-200/50 bg-amber-300/20 text-amber-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {PROMPT_TOPIC_LABELS[t]}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#040813]/90 p-4 font-sans text-xs leading-relaxed text-slate-300">
              {promptText}
            </pre>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-200/40 bg-[#0c1428]/90 px-3 py-1.5 text-xs font-semibold text-amber-100 backdrop-blur transition hover:bg-amber-300/20"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                  Đã chép!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Prompt
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
