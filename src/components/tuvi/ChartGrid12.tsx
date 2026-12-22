import React from 'react';
import { getLanPhuongBranches, getTamHopBranches, getXungChieuBranch } from '../../tuvi/engine.ts';
import type { ChartAnalysis } from '../../tuvi/matcher.ts';
import type { ChartResult, Palace } from '../../tuvi/types.ts';
import { ELEMENT_TEXT_CLASS, TU_HOA_BADGE } from './styles.ts';

interface ChartGrid12Props {
  chart: ChartResult;
  analysis: ChartAnalysis;
  selectedBranch: number;
  onSelectBranch: (branch: number) => void;
}

/** Vị trí (col, row) 0-indexed trên lưới 4x4 truyền thống */
const BRANCH_GRID_POS: Record<number, { col: number; row: number }> = {
  5: { col: 0, row: 0 },  // Tị
  6: { col: 1, row: 0 },  // Ngọ
  7: { col: 2, row: 0 },  // Mùi
  8: { col: 3, row: 0 },  // Thân
  4: { col: 0, row: 1 },  // Thìn
  9: { col: 3, row: 1 },  // Dậu
  3: { col: 0, row: 2 },  // Mão
  10: { col: 3, row: 2 }, // Tuất
  2: { col: 0, row: 3 },  // Dần
  1: { col: 1, row: 3 },  // Sửu
  0: { col: 2, row: 3 },  // Tý
  11: { col: 3, row: 3 }, // Hợi
};

function centerOfCell(branch: number): { x: number; y: number } {
  const { col, row } = BRANCH_GRID_POS[branch];
  return { x: (col + 0.5) * 25, y: (row + 0.5) * 25 };
}

const ORDERED_GRID_BRANCHES = [5, 6, 7, 8, 4, 9, 3, 10, 2, 1, 0, 11];

function pickDisplayMinors(p: Palace): { good: Palace['minorStars']; bad: Palace['minorStars'] } {
  const good: Palace['minorStars'] = [];
  const bad: Palace['minorStars'] = [];
  for (const s of p.minorStars) {
    if (s.group === 'trang_sinh' || s.id === 'thien_la' || s.id === 'dia_vong') continue;
    if (s.nature === 'hung') {
      bad.push(s);
    } else {
      good.push(s);
    }
  }
  return { good, bad };
}

export const ChartGrid12: React.FC<ChartGrid12Props> = ({
  chart,
  analysis,
  selectedBranch,
  onSelectBranch,
}) => {
  const xungBranch = getXungChieuBranch(selectedBranch);
  const [th1, th2] = getTamHopBranches(selectedBranch);
  const [l1, l2] = getLanPhuongBranches(selectedBranch);

  const cSel = centerOfCell(selectedBranch);
  const cXung = centerOfCell(xungBranch);
  const cTH1 = centerOfCell(th1);
  const cTH2 = centerOfCell(th2);

  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#070c1a]/70 p-2 backdrop-blur-xl shadow-[0_12px_48px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-3">
      {/* Lưới 4x4 truyền thống */}
      <div className="relative grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-2">
        {/* Đường sao Tam Hợp & Xung Chiếu (chỉ hiện trên desktop 4x4) */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
          aria-hidden="true"
        >
          <polygon
            points={`${cSel.x},${cSel.y} ${cTH1.x},${cTH1.y} ${cTH2.x},${cTH2.y}`}
            fill="rgba(56, 189, 248, 0.035)"
            stroke="rgba(125, 211, 252, 0.28)"
            strokeWidth="0.32"
          />
          <line
            x1={cSel.x}
            y1={cSel.y}
            x2={cXung.x}
            y2={cXung.y}
            stroke="rgba(251, 191, 36, 0.34)"
            strokeWidth="0.36"
            strokeDasharray="1.2 1.2"
          />
          <circle cx={cSel.x} cy={cSel.y} r="0.85" fill="rgba(253, 230, 138, 0.75)" />
        </svg>

        {/* Thiên Bàn ở 4 ô trung tâm (desktop) */}
        <div
          className="order-first col-span-2 flex flex-col items-center justify-center rounded-xl border border-amber-200/15 bg-gradient-to-br from-[#0e1630]/85 via-[#090e20]/80 to-[#141129]/80 px-4 py-5 text-center backdrop-blur-md md:order-none md:col-start-2 md:col-end-4 md:row-start-2 md:row-end-4"
        >
          <div className="mb-1 text-[10px] uppercase tracking-[0.28em] text-amber-200/65">
            Tinh Bàn Tử Vi
          </div>
          <h3 className="font-serif text-xl font-semibold tracking-wide text-amber-100 sm:text-2xl">
            {chart.name}
          </h3>
          <div className="mt-1 text-xs text-slate-300">
            {chart.amDuongLabel} · <span className="text-amber-200/90">{chart.cucName}</span>
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            {chart.effectiveSolar.day}/{chart.effectiveSolar.month}/{chart.effectiveSolar.year} DL ·{' '}
            {chart.effectiveLunar.day}/{chart.effectiveLunar.month}
            {chart.effectiveLunar.isLeap ? 'N' : ''}/{chart.effectiveLunar.year} ÂL · Giờ{' '}
            {chart.palaces[chart.hourBranch].branchName}
          </div>

          <div className="my-3 h-px w-28 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent" />

          <div className="grid w-full max-w-xs grid-cols-2 gap-x-3 gap-y-1 text-left text-[11px]">
            <div className="text-slate-400">
              Bản mệnh: <span className="font-medium text-slate-100">{chart.napAm.name}</span>
            </div>
            <div className="text-slate-400">
              Mệnh chủ: <span className="font-medium text-slate-100">{chart.menhChu}</span>
            </div>
            <div className="text-slate-400">
              Thân cư: <span className="font-medium text-amber-200">{chart.thanPalaceName}</span>
            </div>
            <div className="text-slate-400">
              Thân chủ: <span className="font-medium text-slate-100">{chart.thanChu}</span>
            </div>
            <div className="col-span-2 mt-0.5 text-center text-[10px] text-slate-400">
              {chart.menhCucRelation.label} · {chart.amDuongLy.label}
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-amber-200/20 bg-amber-300/10 px-3.5 py-2">
            <div className="font-serif text-sm italic text-amber-100">
              “{analysis.pheMenh.phrase}”
            </div>
            <div className="text-[10px] text-amber-200/75">{analysis.pheMenh.translation}</div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-3 rounded-full bg-amber-300/70" /> Xung chiếu
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-3 rounded-full bg-sky-300/60" /> Tam hợp
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-3 rounded-full bg-violet-300/50" /> Giáp cung
            </span>
          </div>

          <div className="mt-2 text-[10px] text-slate-500">
            Năm xem hạn: <span className="text-slate-300">{chart.transit.viewYear}</span> (
            {chart.transit.viewStemName} {chart.transit.viewBranchName} · {chart.transit.lunarAge}t)
          </div>
        </div>

        {/* 12 ô cung */}
        {ORDERED_GRID_BRANCHES.map((branch) => {
          const p = chart.palaces[branch];
          const sc = analysis.palaceScores[branch];
          const pos = BRANCH_GRID_POS[branch];
          const isSelected = branch === selectedBranch;
          const isXung = branch === xungBranch;
          const isTamHop = branch === th1 || branch === th2;
          const isGiap = branch === l1 || branch === l2;
          const isDaiHan = chart.transit.daiHanBranchIndex === branch;
          const isTieuHan = chart.transit.tieuHanBranchIndex === branch;
          const { good, bad } = pickDisplayMinors(p);

          let highlightCls = 'border-white/10 bg-[#0b1224]/65 hover:border-white/25 hover:bg-[#101a33]/75';
          if (isSelected) {
            highlightCls =
              'border-amber-200/70 bg-gradient-to-br from-amber-300/15 via-[#111933]/85 to-indigo-500/15 shadow-[0_0_24px_rgba(251,191,36,0.22)]';
          } else if (isXung) {
            highlightCls = 'border-amber-300/40 bg-amber-400/[0.06]';
          } else if (isTamHop) {
            highlightCls = 'border-sky-300/35 bg-sky-400/[0.055]';
          } else if (isGiap) {
            highlightCls = 'border-violet-300/25 bg-violet-400/[0.035]';
          }

          return (
            <button
              key={branch}
              type="button"
              onClick={() => onSelectBranch(branch)}
              style={{}}
              className={`relative z-20 flex min-h-[158px] flex-col justify-between rounded-xl border p-2 text-left transition duration-200 sm:min-h-[176px] sm:p-2.5 md:col-start-auto md:row-start-auto ${highlightCls}`}
              data-grid-pos={`${pos.col}-${pos.row}`}
            >
              {/* Header cung */}
              <div>
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="text-[10px] text-slate-400">
                        {p.stemName} {p.branchName}
                      </span>
                      {p.isMenh && (
                        <span className="rounded bg-amber-300/25 px-1 py-0.5 text-[9px] font-bold tracking-wider text-amber-100">
                          MỆNH
                        </span>
                      )}
                      {p.isThan && (
                        <span className="rounded bg-indigo-400/25 px-1 py-0.5 text-[9px] font-bold tracking-wider text-indigo-100">
                          THÂN
                        </span>
                      )}
                    </div>
                    <div className="font-display text-xs font-bold uppercase tracking-wide text-slate-100 sm:text-[13px]">
                      {p.palaceName}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-semibold text-amber-200/85">
                      {p.daiHanStart}–{p.daiHanEnd}
                    </div>
                    <div className="text-[9px] text-slate-500">{sc.normalized}đ</div>
                  </div>
                </div>

                {/* Chính tinh */}
                <div className="mt-1.5 min-h-[34px] border-b border-white/5 pb-1">
                  {p.majorStars.length > 0 ? (
                    <div className="space-y-0.5">
                      {p.majorStars.map((s) => (
                        <div key={s.id} className="flex flex-wrap items-center gap-1 leading-tight">
                          <span className={`text-[12px] font-bold sm:text-[13px] ${ELEMENT_TEXT_CLASS[s.element]}`}>
                            {s.name}
                          </span>
                          {s.brightness && (
                            <span className="text-[10px] text-slate-400">({s.brightness})</span>
                          )}
                          {s.tuHoa && (
                            <span
                              className={`rounded border px-1 text-[9px] font-medium ${TU_HOA_BADGE[s.tuHoa].cls}`}
                            >
                              {TU_HOA_BADGE[s.tuHoa].short}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[11px] italic text-slate-500">Vô Chính Diệu</div>
                  )}
                </div>

                {/* Phụ tinh 2 cột */}
                <div className="mt-1.5 grid grid-cols-2 gap-1 text-[9.5px] leading-snug sm:text-[10px]">
                  <div className="space-y-0.5">
                    {good.slice(0, 6).map((s) => (
                      <div key={s.id} className="flex items-center gap-0.5 truncate">
                        <span className={`truncate ${ELEMENT_TEXT_CLASS[s.element]} opacity-90`}>
                          {s.name}
                        </span>
                        {s.tuHoa && (
                          <span className="shrink-0 text-[8px] font-semibold text-amber-200">
                            *{TU_HOA_BADGE[s.tuHoa].short}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-0.5 text-right">
                    {bad.slice(0, 6).map((s) => (
                      <div key={s.id} className="truncate text-rose-200/75">
                        {s.name}
                        {s.tuHoa ? ` *${TU_HOA_BADGE[s.tuHoa].short}` : ''}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer cung */}
              <div className="mt-1.5 flex items-center justify-between gap-1 border-t border-white/5 pt-1 text-[9px]">
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-slate-400">{p.trangSinhName}</span>
                  {isDaiHan && (
                    <span className="rounded bg-cyan-400/20 px-1 text-[8px] font-semibold text-cyan-200">
                      ĐH
                    </span>
                  )}
                  {isTieuHan && (
                    <span className="rounded bg-amber-400/20 px-1 text-[8px] font-semibold text-amber-200">
                      TH
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {p.hasTuan && (
                    <span className="rounded border border-violet-300/35 bg-violet-500/20 px-1 text-[8px] font-semibold text-violet-100">
                      Tuần
                    </span>
                  )}
                  {p.hasTriet && (
                    <span className="rounded border border-rose-300/35 bg-rose-500/20 px-1 text-[8px] font-semibold text-rose-100">
                      Triệt
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Nhắc nhẹ về đường liên kết trên desktop */}
      <style>{`
        @media (min-width: 768px) {
          [data-grid-pos="0-0"] { grid-column: 1; grid-row: 1; }
          [data-grid-pos="1-0"] { grid-column: 2; grid-row: 1; }
          [data-grid-pos="2-0"] { grid-column: 3; grid-row: 1; }
          [data-grid-pos="3-0"] { grid-column: 4; grid-row: 1; }
          [data-grid-pos="0-1"] { grid-column: 1; grid-row: 2; }
          [data-grid-pos="3-1"] { grid-column: 4; grid-row: 2; }
          [data-grid-pos="0-2"] { grid-column: 1; grid-row: 3; }
          [data-grid-pos="3-2"] { grid-column: 4; grid-row: 3; }
          [data-grid-pos="0-3"] { grid-column: 1; grid-row: 4; }
          [data-grid-pos="1-3"] { grid-column: 2; grid-row: 4; }
          [data-grid-pos="2-3"] { grid-column: 3; grid-row: 4; }
          [data-grid-pos="3-3"] { grid-column: 4; grid-row: 4; }
        }
      `}</style>
    </div>
  );
};
