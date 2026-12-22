import type { ElementType, PlacedStar } from '../../tuvi/types.ts';

export const ELEMENT_TEXT_CLASS: Record<ElementType, string> = {
  kim: 'text-slate-200',
  moc: 'text-emerald-300',
  thuy: 'text-sky-300',
  hoa: 'text-rose-300',
  tho: 'text-amber-300',
};

export const ELEMENT_DOT_CLASS: Record<ElementType, string> = {
  kim: 'bg-slate-300',
  moc: 'bg-emerald-400',
  thuy: 'bg-sky-400',
  hoa: 'bg-rose-400',
  tho: 'bg-amber-400',
};

export const TU_HOA_BADGE: Record<
  NonNullable<PlacedStar['tuHoa']>,
  { short: string; label: string; cls: string }
> = {
  loc: {
    short: 'Lộc',
    label: 'Hóa Lộc',
    cls: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
  },
  quyen: {
    short: 'Quyền',
    label: 'Hóa Quyền',
    cls: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
  },
  khoa: {
    short: 'Khoa',
    label: 'Hóa Khoa',
    cls: 'bg-sky-500/20 text-sky-200 border-sky-400/30',
  },
  ky: {
    short: 'Kị',
    label: 'Hóa Kị',
    cls: 'bg-rose-500/20 text-rose-200 border-rose-400/35',
  },
};

export const BRIGHTNESS_LABEL: Record<string, string> = {
  M: 'Miếu',
  V: 'Vượng',
  D: 'Đắc',
  B: 'Bình',
  H: 'Hãm',
};

export const GLASS_CARD =
  'rounded-2xl border border-white/10 bg-[#060b18]/65 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.06)]';

export const TIER_BADGE_CLASS: Record<string, string> = {
  'Rất sáng': 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
  'Khá thuận': 'bg-sky-500/15 text-sky-200 border-sky-400/30',
  'Cân bằng': 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  'Cần lưu ý': 'bg-rose-500/15 text-rose-200 border-rose-400/30',
};
