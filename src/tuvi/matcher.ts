import { FORMATION_RULES, type FormationCategory, type FormationGrade } from './data/formations.ts';
import { PALACE_META, STAR_IN_PALACE, THAN_PALACE_MEANINGS } from './data/palaces.ts';
import { CURATED_POETRY, type PoetryEntry } from './data/poetry.ts';
import {
  MAJOR_STAR_PROFILES,
  MINOR_STAR_PROFILES,
  STAR_PAIR_INSIGHTS,
  type StarPairInsight,
} from './data/stars.ts';
import {
  MAJOR_STAR_TRANSIT,
  MINOR_TRANSIT_NOTES,
  PHE_MENH_MOTIFS,
  TRANG_SINH_MEANINGS,
  type PheMenhMotif,
} from './data/transit.ts';
import { getTamHopBranches, getXungChieuBranch } from './engine.ts';
import {
  evaluateBatPhap,
  getOverallScore,
  scoreAllPalaces,
  type BatPhapResult,
  type PalaceScore,
} from './scoring.ts';
import type { ChartResult, Palace, PlacedStar } from './types.ts';

export interface MatchedFormation {
  id: string;
  name: string;
  category: FormationCategory;
  grade: FormationGrade;
  source: 'toan_thu' | 'phu_nom' | 'both';
  originalVerse?: string;
  evidence: string;
  interpretation: string;
  advice: string;
}

export interface PalaceAnalysis {
  branchIndex: number;
  palaceOrder: number;
  palaceName: string;
  shortMetaDesc: string;
  reflectionQuestion: string;
  score: PalaceScore;
  summary: string;
  borrowedNote: string | null;
  strengths: string[];
  cautions: string[];
  matchedPairs: StarPairInsight[];
  matchedVerses: PoetryEntry[];
  tuanTrietNote: string | null;
  trangSinhInfo: { name: string; phase: string; meaning: string };
  nhanCungNote: string | null;
  transitNotes: string[];
}

export interface TemperamentAnalysis {
  archetypes: string[];
  legends: { star: string; legend: string }[];
  appearanceStyle: string[];
  personalityPoints: string[];
  workStyle: string[];
  careerHints: string[];
}

export interface TransitAspect {
  area: 'Công việc' | 'Tài chính' | 'Quan hệ' | 'Sức khỏe & Tinh thần';
  palaceName: string;
  summary: string;
}

export interface TransitAnalysis {
  viewYear: number;
  lunarAge: number;
  viewCanChi: string;
  daiHanSummary: {
    rangeLabel: string;
    palaceName: string;
    branchName: string;
    score: number;
    headline: string;
    advice: string;
  } | null;
  tieuHanSummary: {
    palaceName: string;
    branchName: string;
    score: number;
    headline: string;
    withCat: string;
    withSat: string;
    advice: string;
  };
  luuThaiTuePalaceName: string;
  luuTuHoaNotes: {
    loc: string;
    quyen: string;
    khoa: string;
    ky: string;
  };
  aspects: TransitAspect[];
  keyTransitNotes: { palaceName: string; note: string }[];
}

export interface ChartAnalysis {
  overallScore: number;
  batPhap: BatPhapResult;
  pheMenh: PheMenhMotif;
  thanMeaning: { title: string; summary: string; advice: string };
  formations: {
    highlights: MatchedFormation[];
    cautions: MatchedFormation[];
  };
  matchedPoetry: PoetryEntry[];
  palaceScores: PalaceScore[];
  palaceAnalyses: PalaceAnalysis[];
  temperament: TemperamentAnalysis;
  transitAnalysis: TransitAnalysis;
}

function getAllStarIdsInTPTC(chart: ChartResult, branch: number): Set<string> {
  const [t1, t2] = getTamHopBranches(branch);
  const x = getXungChieuBranch(branch);
  const set = new Set<string>();
  for (const b of [branch, t1, t2, x]) {
    for (const s of [...chart.palaces[b].majorStars, ...chart.palaces[b].minorStars]) {
      set.add(s.id);
    }
  }
  return set;
}

function getAllStarIdsInPalace(p: Palace): Set<string> {
  return new Set([...p.majorStars, ...p.minorStars].map((s) => s.id));
}

function uniqueStrings(items: string[], max = 6): string[] {
  return Array.from(new Set(items.filter(Boolean))).slice(0, max);
}

function matchPairsForPalace(chart: ChartResult, p: Palace): StarPairInsight[] {
  const ownIds = getAllStarIdsInPalace(p);
  const tptcIds = getAllStarIdsInTPTC(chart, p.branchIndex);
  return STAR_PAIR_INSIGHTS.filter((pair) => {
    const [a, b] = pair.stars;
    const bothInTptc = tptcIds.has(a) && tptcIds.has(b);
    const atLeastOneOwn = ownIds.has(a) || ownIds.has(b);
    return bothInTptc && atLeastOneOwn;
  });
}

function matchPoetryForPalace(chart: ChartResult, p: Palace): PoetryEntry[] {
  const tptcIds = getAllStarIdsInTPTC(chart, p.branchIndex);
  const ownIds = getAllStarIdsInPalace(p);
  return CURATED_POETRY.filter((entry) => {
    if (entry.palaceOrders && !entry.palaceOrders.includes(p.palaceOrder)) return false;
    if (entry.branches && !entry.branches.includes(p.branchIndex)) return false;
    const hasAll = entry.requiredStars.every((id) => tptcIds.has(id));
    const anchored = entry.requiredStars.some((id) => ownIds.has(id));
    return hasAll && anchored;
  });
}

function buildPalaceAnalysis(chart: ChartResult, p: Palace, score: PalaceScore): PalaceAnalysis {
  const meta = PALACE_META[p.palaceOrder];
  const xungPalace = chart.palaces[getXungChieuBranch(p.branchIndex)];
  const effectiveMajors: PlacedStar[] =
    p.isVoChinhDieu && xungPalace.majorStars.length > 0 ? xungPalace.majorStars : p.majorStars;

  const summaryParts = effectiveMajors
    .map((s) => STAR_IN_PALACE[s.id]?.[p.palaceOrder])
    .filter(Boolean) as string[];
  const summary =
    summaryParts.length > 0
      ? summaryParts.join(' ')
      : 'Cung không có chính tinh tọa thủ hay đối chiếu trực tiếp — linh hoạt theo phụ tinh hội chiếu và vận hạn.';

  const borrowedNote = p.isVoChinhDieu
    ? xungPalace.majorStars.length > 0
      ? `Cung ${p.palaceName} Vô Chính Diệu, mượn chính tinh từ cung đối diện (${xungPalace.palaceName} @ ${xungPalace.branchName}: ${xungPalace.majorStars.map((s) => s.name).join(', ')}) để tham chiếu.`
      : `Cung ${p.palaceName} và đối cung đều không có chính tinh — ưu tiên xét phụ tinh và tam hợp chiếu.`
    : null;

  const strengths: string[] = [];
  const cautions: string[] = [];

  for (const s of effectiveMajors) {
    const prof = MAJOR_STAR_PROFILES[s.id];
    if (!prof) continue;
    if (s.brightness === 'M' || s.brightness === 'V' || s.brightness === 'D') {
      strengths.push(`${s.name} (${s.brightness}): ${prof.positiveTraits[0]}`);
    } else if (s.brightness === 'H') {
      cautions.push(`${s.name} (Hãm): ${prof.cautions[0]}`);
    } else {
      strengths.push(`${s.name} (${s.brightness ?? 'B'}): ${prof.positiveTraits[0]}`);
    }
    if (s.tuHoa === 'loc') strengths.push(`${s.name} Hóa Lộc: tăng cơ hội, dòng chảy thuận lợi.`);
    if (s.tuHoa === 'quyen') strengths.push(`${s.name} Hóa Quyền: tăng chủ động và sức ảnh hưởng.`);
    if (s.tuHoa === 'khoa') strengths.push(`${s.name} Hóa Khoa: tăng tri thức, uy tín và khả năng giải nguy.`);
    if (s.tuHoa === 'ky') cautions.push(`${s.name} Hóa Kị: chú ý kiểm chứng thông tin và tránh hiểu lầm.`);
  }

  for (const s of p.minorStars) {
    const prof = MINOR_STAR_PROFILES[s.id];
    if (!prof) continue;
    if (s.group === 'cat' || s.id === 'loc_ton' || s.id === 'thien_ma') {
      strengths.push(`${s.name}: ${prof.positiveTraits[0]}`);
    }
    if (s.group === 'sat') {
      cautions.push(`${s.name}: ${prof.cautions[0]}`);
    }
    if (s.tuHoa === 'loc') strengths.push(`${s.name} Hóa Lộc: mở rộng nhân duyên và cơ hội.`);
    if (s.tuHoa === 'quyen') strengths.push(`${s.name} Hóa Quyền: tăng tiếng nói thực thi.`);
    if (s.tuHoa === 'khoa') strengths.push(`${s.name} Hóa Khoa: hóa giải vướng mắc êm đẹp.`);
    if (s.tuHoa === 'ky') cautions.push(`${s.name} Hóa Kị: thận trọng giấy tờ, phát ngôn.`);
  }

  let tuanTrietNote: string | null = null;
  if (p.hasTuan && p.hasTriet) {
    tuanTrietNote = 'Gặp cả Tuần và Triệt: biên độ biến động được điều tiết rất mạnh, giai đoạn đầu chậm chắc để rèn nền tảng.';
  } else if (p.hasTriet) {
    tuanTrietNote = 'Gặp Triệt Lộ: ảnh hưởng rõ hơn ở tiền vận (~trước 30–35 tuổi), thường có bước ngoặt đổi hướng rồi mới ổn định.';
  } else if (p.hasTuan) {
    tuanTrietNote = 'Gặp Tuần Trung: điều tiết từ từ, giúp làm dịu bớt sát tinh; với cát tinh thì thành quả đến chín muồi chậm hơn một nhịp.';
  }

  const nhaStars = p.majorStars.filter((s) => s.isNhaCung);
  const nhanCungNote =
    nhaStars.length > 0
      ? `Theo Toàn Thư (tr. 62–63), ${nhaStars.map((s) => s.name).join(', ')} ở ${p.branchName} thuộc vị trí Nhàn cung — dễ giảm một phần hiệu lực nếu thiếu cát tinh trợ.`
      : null;

  const tsMeta = TRANG_SINH_MEANINGS[p.trangSinhName] ?? { phase: '—', meaning: '' };
  const transitNotes = p.transitStars
    .map((s) => (MINOR_TRANSIT_NOTES[s.id] ? `${s.name}: ${MINOR_TRANSIT_NOTES[s.id]}` : null))
    .filter(Boolean) as string[];

  return {
    branchIndex: p.branchIndex,
    palaceOrder: p.palaceOrder,
    palaceName: p.palaceName,
    shortMetaDesc: meta.shortDesc,
    reflectionQuestion: meta.reflectionQuestion,
    score,
    summary,
    borrowedNote,
    strengths: uniqueStrings(strengths, 6),
    cautions: uniqueStrings(cautions, 5),
    matchedPairs: matchPairsForPalace(chart, p),
    matchedVerses: matchPoetryForPalace(chart, p),
    tuanTrietNote,
    trangSinhInfo: { name: p.trangSinhName, phase: tsMeta.phase, meaning: tsMeta.meaning },
    nhanCungNote,
    transitNotes,
  };
}

function buildTemperament(chart: ChartResult): TemperamentAnalysis {
  const menh = chart.palaces[chart.menhBranchIndex];
  const xung = chart.palaces[getXungChieuBranch(menh.branchIndex)];
  const focusMajors = menh.isVoChinhDieu && xung.majorStars.length > 0 ? xung.majorStars : menh.majorStars;

  const archetypes: string[] = [];
  const legends: { star: string; legend: string }[] = [];
  const appearanceStyle: string[] = [];
  const personalityPoints: string[] = [];
  const careerHints: string[] = [];

  for (const s of focusMajors) {
    const prof = MAJOR_STAR_PROFILES[s.id];
    if (!prof) continue;
    archetypes.push(`${prof.name}: ${prof.archetype}`);
    if (prof.legend) legends.push({ star: prof.name, legend: prof.legend });
    if (prof.temperament) appearanceStyle.push(prof.temperament);
    personalityPoints.push(...prof.positiveTraits.slice(0, 2));
    if (prof.careerHints) careerHints.push(...prof.careerHints);
  }

  // Bổ sung nét tính cách từ phụ tinh đặc trưng tại Mệnh
  const workStyle: string[] = [];
  const minorTraitsMap: Record<string, string> = {
    van_xuong: 'Tư duy mạch lạc, giỏi viết lách và học thuật chính quy.',
    van_khuc: 'Lanh lợi, khéo ăn nói, có gu thẩm mỹ và cảm xúc tinh tế.',
    ta_phu: 'Thích phối hợp nhóm, dễ thu hút đồng đội tin cậy.',
    huu_bat: 'Linh hoạt trong tổ chức, xoay xở khéo khi đổi kế hoạch.',
    thien_khoi: 'Tự trọng cao, có tố chất đầu tàu và được tin tưởng.',
    thien_viet: 'Nhạy cơ hội, dễ nhận được hỗ trợ đúng lúc.',
    dao_hoa: 'Cuốn hút, duyên giao tiếp, hợp môi trường hướng ngoại.',
    hong_loan: 'Chỉn chu, tinh tế, dễ tạo thiện cảm ngay lần đầu gặp.',
    thien_ma: 'Năng động, thích dịch chuyển và đổi mới nhịp làm việc.',
    thien_hinh: 'Kỷ luật, nguyên tắc rõ ràng, chú trọng chuẩn mực.',
    kinh_duong: 'Quyết đoán, dám đối diện thử thách, phản ứng nhanh.',
    da_la: 'Kiên nhẫn đào sâu, bám mục tiêu dài hơi.',
    hoa_tinh: 'Làm việc tốc độ, nhiệt huyết cao nhưng cần kiểm soát nhịp.',
    linh_tinh: 'Tập trung sâu, bền bỉ chịu áp lực.',
    co_than: 'Độc lập, ưa không gian làm việc yên tĩnh và tự chủ.',
    qua_tu: 'Kín đáo, thận trọng, giữ vững nguyên tắc riêng.',
  };
  for (const s of menh.minorStars) {
    if (minorTraitsMap[s.id]) workStyle.push(`${s.name}: ${minorTraitsMap[s.id]}`);
  }

  if (workStyle.length === 0) {
    workStyle.push('Phong cách làm việc linh hoạt theo môi trường và mục tiêu từng chặng.');
  }

  return {
    archetypes,
    legends,
    appearanceStyle: uniqueStrings(appearanceStyle, 3),
    personalityPoints: uniqueStrings(personalityPoints, 5),
    workStyle: uniqueStrings(workStyle, 5),
    careerHints: uniqueStrings(careerHints, 8),
  };
}

function buildTransitHeadline(chart: ChartResult, branch: number): {
  headline: string;
  withCat: string;
  withSat: string;
  advice: string;
} {
  const p = chart.palaces[branch];
  const xung = chart.palaces[getXungChieuBranch(branch)];
  const focusMajors = p.isVoChinhDieu && xung.majorStars.length > 0 ? xung.majorStars : p.majorStars;

  if (focusMajors.length === 0) {
    return {
      headline: 'Giai đoạn linh hoạt — chịu ảnh hưởng mạnh từ tam hợp, lưu tinh và sự chủ động của bản thân.',
      withCat: 'Chú ý tận dụng các cơ hội hợp tác từ bạn bè, đồng nghiệp.',
      withSat: 'Giữ nhịp sống điều độ và kiểm tra kỹ trước khi thay đổi lớn.',
      advice: 'Chủ động tạo điểm tựa kế hoạch rõ ràng từng quý.',
    };
  }

  const headlines: string[] = [];
  const cats: string[] = [];
  const sats: string[] = [];
  const advices: string[] = [];

  for (const s of focusMajors) {
    const tr = MAJOR_STAR_TRANSIT[s.id];
    if (!tr) continue;
    const isBright = s.brightness === 'M' || s.brightness === 'V' || s.brightness === 'D';
    headlines.push(`${tr.name} (${s.brightness ?? 'B'}): ${isBright ? tr.bright : tr.dim}`);
    cats.push(tr.withCat);
    sats.push(tr.withSat);
    advices.push(tr.advice);
  }

  return {
    headline: headlines.join(' '),
    withCat: cats[0] ?? '',
    withSat: sats[0] ?? '',
    advice: advices.join(' '),
  };
}

function buildTransitAnalysis(chart: ChartResult, scores: PalaceScore[]): TransitAnalysis {
  const { transit } = chart;
  const dhBranch = transit.daiHanBranchIndex;
  const thBranch = transit.tieuHanBranchIndex;

  let daiHanSummary: TransitAnalysis['daiHanSummary'] = null;
  if (dhBranch !== null) {
    const pDH = chart.palaces[dhBranch];
    const trDH = buildTransitHeadline(chart, dhBranch);
    daiHanSummary = {
      rangeLabel: `${pDH.daiHanStart}–${pDH.daiHanEnd} tuổi`,
      palaceName: pDH.palaceName,
      branchName: pDH.branchName,
      score: scores[dhBranch].normalized,
      headline: trDH.headline,
      advice: trDH.advice,
    };
  }

  const pTH = chart.palaces[thBranch];
  const trTH = buildTransitHeadline(chart, thBranch);
  const luuTTPalace = chart.palaces[transit.luuThaiTueBranch];

  const byOrder = (order: number) => chart.palaces.find((p) => p.palaceOrder === order)!;
  const makeAspect = (area: TransitAspect['area'], order: number): TransitAspect => {
    const p = byOrder(order);
    const sc = scores[p.branchIndex];
    const hasLuuLoc = p.transitStars.some((s) => s.id === 'luu_loc_ton');
    const hasLuuSat = p.transitStars.some((s) => ['luu_kinh_duong', 'luu_da_la', 'luu_tang_mon', 'luu_bach_ho'].includes(s.id));
    const hasLuuTT = p.transitStars.some((s) => s.id === 'luu_thai_tue');

    let note = `Nền cung ở mức ${sc.tier.toLowerCase()} (${sc.normalized}/100).`;
    if (hasLuuTT) note += ' Có Lưu Thái Tuế ghé qua — là tâm điểm chú ý năm nay.';
    if (hasLuuLoc) note += ' Có Lưu Lộc Tồn hỗ trợ cơ hội thuận lợi.';
    if (hasLuuSat) note += ' Có lưu tinh tạo áp lực/nhịp chậm — nên chuẩn bị phương án dự phòng.';
    return { area, palaceName: p.palaceName, summary: note };
  };

  const keyTransitNotes: { palaceName: string; note: string }[] = [];
  for (const p of chart.palaces) {
    for (const s of p.transitStars) {
      if (MINOR_TRANSIT_NOTES[s.id]) {
        keyTransitNotes.push({
          palaceName: `${p.palaceName} (${p.branchName})`,
          note: `${s.name}: ${MINOR_TRANSIT_NOTES[s.id]}`,
        });
      }
    }
  }

  return {
    viewYear: transit.viewYear,
    lunarAge: transit.lunarAge,
    viewCanChi: `${transit.viewStemName} ${transit.viewBranchName}`,
    daiHanSummary,
    tieuHanSummary: {
      palaceName: pTH.palaceName,
      branchName: pTH.branchName,
      score: scores[thBranch].normalized,
      headline: trTH.headline,
      withCat: trTH.withCat,
      withSat: trTH.withSat,
      advice: trTH.advice,
    },
    luuThaiTuePalaceName: luuTTPalace.palaceName,
    luuTuHoaNotes: {
      loc: `${transit.luuTuHoa.loc} (Hóa Lộc) — mở rộng cơ hội & dòng chảy tích cực.`,
      quyen: `${transit.luuTuHoa.quyen} (Hóa Quyền) — tăng chủ động & sức ảnh hưởng.`,
      khoa: `${transit.luuTuHoa.khoa} (Hóa Khoa) — giải quyết việc khó bằng tri thức/uy tín.`,
      ky: `${transit.luuTuHoa.ky} (Hóa Kị) — điểm cần kiểm chứng kỹ để tránh hiểu lầm.`,
    },
    aspects: [
      makeAspect('Công việc', 4),
      makeAspect('Tài chính', 8),
      makeAspect('Quan hệ', 10),
      makeAspect('Sức khỏe & Tinh thần', 7),
    ],
    keyTransitNotes,
  };
}

function pickPheMenh(chart: ChartResult, batPhap: BatPhapResult, highlights: MatchedFormation[]): PheMenhMotif {
  const menh = chart.palaces[chart.menhBranchIndex];
  if (menh.isVoChinhDieu) return PHE_MENH_MOTIFS.minh_kinh_chieu_anh;
  if (highlights.some((h) => h.id === 'thach_trung_an_ngoc' || h.id === 'vu_tham_tu_mo')) {
    return PHE_MENH_MOTIFS.ngoc_uan_thach_trung;
  }
  switch (batPhap.code) {
    case 'thanh_cach':
      return PHE_MENH_MOTIFS.van_long_phong_ho;
    case 'chua_thanh_cho_thoi':
      return PHE_MENH_MOTIFS.bao_ma_kim_yen;
    case 'thanh_pha_lan':
      return PHE_MENH_MOTIFS.than_kiem_hoa_long;
    case 'cuu_cach':
      return PHE_MENH_MOTIFS.canh_xuan_tuoi_tot;
    case 'khi_cach':
      return PHE_MENH_MOTIFS.bi_cuc_thai_lai;
    case 'pha_cach':
    case 'vua_cuu_vua_hao':
      return PHE_MENH_MOTIFS.thuyen_qua_song_lon;
    default:
      return PHE_MENH_MOTIFS.bao_ma_kim_yen;
  }
}

/** Hàm tổng hợp luận giải toàn diện lá số */
export function analyzeChart(chart: ChartResult): ChartAnalysis {
  const palaceScores = scoreAllPalaces(chart);
  const overallScore = getOverallScore(palaceScores);
  const menhScore = palaceScores[chart.menhBranchIndex];
  const batPhap = evaluateBatPhap(chart, menhScore);

  const highlights: MatchedFormation[] = [];
  const cautions: MatchedFormation[] = [];
  for (const rule of FORMATION_RULES) {
    const res = rule.check(chart);
    if (!res.matched) continue;
    const item: MatchedFormation = {
      id: rule.id,
      name: rule.name,
      category: rule.category,
      grade: res.grade,
      source: rule.source,
      originalVerse: rule.originalVerse,
      evidence: res.evidence,
      interpretation: rule.interpretation,
      advice: rule.advice,
    };
    if (res.grade === 'luu_y') {
      cautions.push(item);
    } else {
      highlights.push(item);
    }
  }

  const palaceAnalyses = chart.palaces.map((p, idx) => buildPalaceAnalysis(chart, p, palaceScores[idx]));
  const matchedPoetryMap = new Map<string, PoetryEntry>();
  for (const pa of palaceAnalyses) {
    for (const v of pa.matchedVerses) matchedPoetryMap.set(v.id, v);
  }

  const thanMeaning = THAN_PALACE_MEANINGS[chart.thanPalaceName] ?? THAN_PALACE_MEANINGS['Mệnh'];
  const pheMenh = pickPheMenh(chart, batPhap, highlights);
  const temperament = buildTemperament(chart);
  const transitAnalysis = buildTransitAnalysis(chart, palaceScores);

  return {
    overallScore,
    batPhap,
    pheMenh,
    thanMeaning,
    formations: { highlights, cautions },
    matchedPoetry: Array.from(matchedPoetryMap.values()),
    palaceScores,
    palaceAnalyses,
    temperament,
    transitAnalysis,
  };
}
