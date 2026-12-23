import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Compass, Info, Sparkles, TriangleAlert, X } from 'lucide-react';
import { MINOR_STAR_PROFILES } from '../../tuvi/data/stars.ts';
import type { PalaceAnalysis } from '../../tuvi/matcher.ts';
import type { Palace } from '../../tuvi/types.ts';
import {
  BRIGHTNESS_LABEL,
  ELEMENT_TEXT_CLASS,
  GLASS_CARD,
  TIER_BADGE_CLASS,
  TU_HOA_BADGE,
} from './styles.ts';

interface PalaceDetailPanelProps {
  palace: Palace;
  analysis: PalaceAnalysis;
}

export const PalaceDetailPanel: React.FC<PalaceDetailPanelProps> = ({ palace, analysis }) => {
  const [showVerses, setShowVerses] = useState(false);
  const [activeMinorId, setActiveMinorId] = useState<string | null>(null);

  useEffect(() => {
    setActiveMinorId(null);
  }, [palace.branchIndex]);

  const activeMinorStar = activeMinorId
    ? palace.minorStars.find((s) => s.id === activeMinorId) ?? null
    : null;
  const activeMinorProfile = activeMinorId ? MINOR_STAR_PROFILES[activeMinorId] ?? null : null;

  return (
    <div className={`${GLASS_CARD} p-4 sm:p-5`}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400">
              {palace.stemName} {palace.branchName}
            </span>
            {palace.isMenh && (
              <span className="rounded bg-amber-300/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-100">
                MỆNH
              </span>
            )}
            {palace.isThan && (
              <span className="rounded bg-indigo-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-100">
                THÂN
              </span>
            )}
            {palace.hasTuan && (
              <span className="rounded border border-violet-300/35 bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-medium text-violet-100">
                Tuần
              </span>
            )}
            {palace.hasTriet && (
              <span className="rounded border border-rose-300/35 bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-medium text-rose-100">
                Triệt
              </span>
            )}
          </div>
          <h3 className="mt-0.5 font-display text-lg font-bold text-amber-100">
            Cung {palace.palaceName}
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">{analysis.shortMetaDesc}</p>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${TIER_BADGE_CLASS[analysis.score.tier]}`}
          >
            {analysis.score.tier} · {analysis.score.normalized}/100
          </span>
          <span className="text-[11px] text-slate-400">
            ĐH {palace.daiHanStart}–{palace.daiHanEnd}t · {analysis.trangSinhInfo.name} ({analysis.trangSinhInfo.phase})
          </span>
        </div>
      </div>

      {/* Thanh điểm */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-sky-300 to-amber-200 transition-all duration-500"
          style={{ width: `${analysis.score.normalized}%` }}
        />
      </div>

      {/* Chính tinh trong cung */}
      <div className="mt-3 flex flex-wrap gap-2">
        {palace.majorStars.length > 0 ? (
          palace.majorStars.map((s) => (
            <span
              key={s.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs"
            >
              <span className={`font-semibold ${ELEMENT_TEXT_CLASS[s.element]}`}>{s.name}</span>
              {s.brightness && (
                <span className="text-slate-400">
                  {BRIGHTNESS_LABEL[s.brightness] ?? s.brightness}
                </span>
              )}
              {s.tuHoa && (
                <span className={`rounded border px-1 text-[10px] ${TU_HOA_BADGE[s.tuHoa].cls}`}>
                  {TU_HOA_BADGE[s.tuHoa].label}
                </span>
              )}
            </span>
          ))
        ) : (
          <span className="rounded-full border border-dashed border-white/20 px-3 py-1 text-xs italic text-slate-400">
            Vô Chính Diệu
          </span>
        )}
      </div>

      {/* Toàn bộ phụ tinh tại bản cung (bấm để xem nghĩa ngắn) */}
      {palace.minorStars.length > 0 && (
        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
            <span className="font-medium">
              Toàn bộ phụ tinh tại cung ({palace.minorStars.length} sao):
            </span>
            <span className="text-[10px] text-slate-500">Bấm từng sao để xem ý nghĩa</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {palace.minorStars.map((s) => {
              const isSelected = activeMinorId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveMinorId((prev) => (prev === s.id ? null : s.id))}
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] transition ${
                    isSelected
                      ? 'border-amber-200/70 bg-amber-300/20 text-amber-100 shadow-[0_0_12px_rgba(251,191,36,0.2)]'
                      : s.nature === 'hung'
                        ? 'border-rose-400/20 bg-rose-500/[0.07] text-rose-200/90 hover:border-rose-300/45'
                        : 'border-white/10 bg-white/[0.04] hover:border-amber-200/35'
                  }`}
                >
                  <span className={isSelected || s.nature === 'hung' ? '' : ELEMENT_TEXT_CLASS[s.element]}>
                    {s.name}
                  </span>
                  {s.tuHoa && (
                    <span className={`rounded border px-1 text-[9px] ${TU_HOA_BADGE[s.tuHoa].cls}`}>
                      {TU_HOA_BADGE[s.tuHoa].label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {activeMinorStar && activeMinorProfile && (
            <div className="mt-2.5 rounded-lg border border-amber-200/25 bg-[#090f20]/85 p-2.5 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-semibold text-amber-100">{activeMinorProfile.name}</span>
                  <span className="ml-2 text-[11px] text-amber-200/75">
                    {activeMinorProfile.archetype}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMinorId(null)}
                  aria-label="Đóng chi tiết phụ tinh"
                  className="rounded p-0.5 text-slate-400 hover:bg-white/10 hover:text-slate-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1 leading-relaxed text-slate-300">{activeMinorProfile.summary}</p>
              {activeMinorProfile.positiveTraits[0] && (
                <p className="mt-1 text-[11px] text-emerald-200/90">
                  • Điểm thuận: {activeMinorProfile.positiveTraits[0]}
                </p>
              )}
              {activeMinorProfile.cautions[0] && (
                <p className="mt-0.5 text-[11px] text-amber-200/85">
                  • Lưu ý: {activeMinorProfile.cautions[0]}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {analysis.borrowedNote && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-sky-300/20 bg-sky-400/10 p-2.5 text-xs text-sky-100/90">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
          <span>{analysis.borrowedNote}</span>
        </div>
      )}

      {/* Tóm tắt */}
      <p className="mt-3 text-sm leading-relaxed text-slate-200">{analysis.summary}</p>

      {/* Thập Dụ & Tứ Yếu */}
      <div className="mt-4 rounded-xl border border-white/10 bg-black/25 p-3">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-200/90">
          <Compass className="h-3.5 w-3.5" />
          Phân tích Tứ Yếu & Thập Dụ
        </div>
        <div className="space-y-1 text-xs text-slate-300">
          <div>
            <span className="text-slate-400">Hư – Thực:</span> {analysis.score.huThucLabel}
          </div>
          <div>
            <span className="text-slate-400">Chủ – Khách:</span> {analysis.score.chuKhachLabel}
          </div>
          <div>
            <span className="text-slate-400">Cường – Nhược:</span> {analysis.score.cuongNhuocLabel}
          </div>
        </div>
        {analysis.score.thapDuTags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {analysis.score.thapDuTags.map((tag) => (
              <span
                key={`${tag.direction}-${tag.classicName}`}
                className={`rounded-full border px-2 py-0.5 text-[10px] ${
                  tag.tone === 'cat'
                    ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                    : 'border-rose-400/25 bg-rose-500/10 text-rose-200'
                }`}
              >
                {tag.classicName} · {tag.label}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Điểm mạnh & Lưu ý */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-400/15 bg-emerald-500/[0.04] p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-200">
            <Sparkles className="h-3.5 w-3.5" />
            Điểm sáng / Thuận lợi
          </div>
          {analysis.strengths.length > 0 ? (
            <ul className="space-y-1.5 text-xs text-slate-300">
              {analysis.strengths.map((item) => (
                <li key={item} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs italic text-slate-400">Cần phối hợp thêm tam hợp & vận hạn.</p>
          )}
        </div>

        <div className="rounded-xl border border-amber-300/15 bg-amber-500/[0.04] p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-amber-200">
            <TriangleAlert className="h-3.5 w-3.5" />
            Điểm cần lưu ý
          </div>
          {analysis.cautions.length > 0 ? (
            <ul className="space-y-1.5 text-xs text-slate-300">
              {analysis.cautions.map((item) => (
                <li key={item} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs italic text-slate-400">Ít sát tinh nổi bật tại bản cung.</p>
          )}
        </div>
      </div>

      {/* Cặp sao tương tác */}
      {analysis.matchedPairs.length > 0 && (
        <div className="mt-3 space-y-1.5">
          <div className="text-xs font-medium text-slate-400">Tổ hợp sao hội tụ:</div>
          {analysis.matchedPairs.slice(0, 4).map((pair) => (
            <div
              key={pair.id}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300"
            >
              <span
                className={`font-semibold ${
                  pair.tone === 'cat'
                    ? 'text-emerald-200'
                    : pair.tone === 'luu_y'
                      ? 'text-amber-200'
                      : 'text-sky-200'
                }`}
              >
                {pair.title}:
              </span>{' '}
              {pair.meaning}
            </div>
          ))}
        </div>
      )}

      {/* Ghi chú Tuần / Triệt / Nhàn cung / Tràng Sinh / Lưu niên */}
      {(analysis.tuanTrietNote || analysis.nhanCungNote || analysis.trangSinhInfo.meaning || analysis.transitNotes.length > 0) && (
        <div className="mt-3 space-y-1.5 text-xs text-slate-300">
          {analysis.tuanTrietNote && (
            <div className="rounded-lg border border-violet-300/20 bg-violet-500/10 px-3 py-2 text-violet-100/90">
              {analysis.tuanTrietNote}
            </div>
          )}
          {analysis.nhanCungNote && (
            <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-slate-300">
              {analysis.nhanCungNote}
            </div>
          )}
          {analysis.trangSinhInfo.meaning && (
            <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
              <span className="text-amber-200/90">
                Vòng Tràng Sinh ({analysis.trangSinhInfo.name}):
              </span>{' '}
              {analysis.trangSinhInfo.meaning}
            </div>
          )}
          {analysis.transitNotes.map((note) => (
            <div
              key={note}
              className="rounded-lg border border-cyan-300/20 bg-cyan-500/10 px-3 py-1.5 text-cyan-100/90"
            >
              {note}
            </div>
          ))}
        </div>
      )}

      {/* Câu hỏi gợi mở */}
      <div className="mt-4 rounded-xl border border-indigo-300/20 bg-indigo-500/10 px-3 py-2 text-xs text-indigo-100/90">
        <span className="font-semibold text-indigo-200">Gợi mở chiêm nghiệm:</span>{' '}
        {analysis.reflectionQuestion}
      </div>

      {/* Câu phú khớp */}
      {analysis.matchedVerses.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowVerses((s) => !s)}
            className="inline-flex items-center gap-1.5 text-xs text-amber-200/90 transition hover:text-amber-100"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Xem {analysis.matchedVerses.length} câu phú liên quan
            {showVerses ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
          {showVerses && (
            <div className="mt-2 space-y-2">
              {analysis.matchedVerses.map((v) => (
                <div
                  key={v.id}
                  className="rounded-lg border border-amber-200/15 bg-amber-300/[0.04] p-2.5 text-xs"
                >
                  <div className="font-serif italic text-amber-100">“{v.verse}”</div>
                  <div className="mt-1 text-slate-300">{v.modernMeaning}</div>
                  <div className="mt-1 text-[10px] text-slate-500">
                    Nguồn: {v.source === 'toan_thu' ? 'Đẩu số cốt tủy phú (Toàn Thư)' : 'Phú nôm cốt tủy VN'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
