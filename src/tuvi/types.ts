export type ElementType = 'kim' | 'moc' | 'thuy' | 'hoa' | 'tho';
export type Polarity = 'duong' | 'am';
export type Gender = 'nam' | 'nu';
export type Brightness = 'M' | 'V' | 'D' | 'B' | 'H';
export type StarGroup =
  | 'chinh'
  | 'cat'
  | 'sat'
  | 'hoa'
  | 'loc_ton'
  | 'thai_tue'
  | 'trang_sinh'
  | 'phu';
export type StarNature = 'cat' | 'hung' | 'trung';

export type LeapMonthRule = 'keep' | 'split';
export type ZiHourRule = 'next_day' | 'current_day';
export type DaiHanStartRule = 'menh' | 'toan_thu';
export type TuHoaSchool = 'vn' | 'toan_thu';

export interface ChartOptions {
  leapMonthRule: LeapMonthRule;
  ziHourRule: ZiHourRule;
  daiHanStart: DaiHanStartRule;
  tuHoaSchool: TuHoaSchool;
}

export interface ChartInput {
  name?: string;
  gender: Gender;
  calendarType: 'solar' | 'lunar';
  day: number;
  month: number;
  year: number;
  isLeapMonth?: boolean;
  /** 0 = Tý (23:00–00:59) ... 11 = Hợi (21:00–22:59) */
  hourBranch: number;
  /** Đánh dấu nếu người dùng nhập giờ Tý sớm (23:00–23:59) */
  isEarlyZi?: boolean;
  viewYear?: number;
  options?: Partial<ChartOptions>;
}

export interface LunarDate {
  day: number;
  month: number;
  year: number;
  isLeap: boolean;
}

export interface SolarDate {
  day: number;
  month: number;
  year: number;
}

export interface NapAmInfo {
  name: string;
  element: ElementType;
  shortDesc: string;
}

export interface PlacedStar {
  id: string;
  name: string;
  group: StarGroup;
  element: ElementType;
  nature: StarNature;
  brightness?: Brightness;
  tuHoa?: 'loc' | 'quyen' | 'khoa' | 'ky';
  isNhaCung?: boolean;
  isTransit?: boolean;
}

export interface Palace {
  /** 0 = Tý ... 11 = Hợi */
  branchIndex: number;
  branchName: string;
  stemIndex: number;
  stemName: string;
  /** 0 = Mệnh, 1 = Phụ Mẫu, ... 11 = Huynh Đệ */
  palaceOrder: number;
  palaceName: string;
  element: ElementType;
  isMenh: boolean;
  isThan: boolean;
  isVoChinhDieu: boolean;
  hasTuan: boolean;
  hasTriet: boolean;
  daiHanStart: number;
  daiHanEnd: number;
  trangSinhName: string;
  majorStars: PlacedStar[];
  minorStars: PlacedStar[];
  transitStars: PlacedStar[];
  tieuHanAges: number[];
}

export interface TransitSummary {
  viewYear: number;
  viewStemIndex: number;
  viewStemName: string;
  viewBranchIndex: number;
  viewBranchName: string;
  lunarAge: number;
  daiHanBranchIndex: number | null;
  daiHanPalaceName: string | null;
  tieuHanBranchIndex: number;
  tieuHanPalaceName: string;
  luuThaiTueBranch: number;
  luuTuHoa: {
    loc: string;
    quyen: string;
    khoa: string;
    ky: string;
  };
}

export interface ChartResult {
  name: string;
  gender: Gender;
  inputSolar: SolarDate;
  effectiveSolar: SolarDate;
  inputLunar: LunarDate;
  effectiveLunar: LunarDate;
  hourBranch: number;
  hourLabel: string;
  options: ChartOptions;
  yearStemIndex: number;
  yearBranchIndex: number;
  yearCanChi: string;
  monthStemIndex: number;
  monthBranchIndex: number;
  monthCanChi: string;
  dayStemIndex: number;
  dayBranchIndex: number;
  dayCanChi: string;
  hourStemIndex: number;
  hourCanChi: string;
  polarity: Polarity;
  isThuan: boolean;
  amDuongLabel: string;
  napAm: NapAmInfo;
  cucValue: 2 | 3 | 4 | 5 | 6;
  cucName: string;
  cucElement: ElementType;
  menhCucRelation: {
    code: 'cuc_sinh_menh' | 'binh_hoa' | 'menh_sinh_cuc' | 'menh_khac_cuc' | 'cuc_khac_menh';
    label: string;
    detail: string;
  };
  amDuongLy: {
    isThuanLy: boolean;
    label: string;
  };
  menhBranchIndex: number;
  thanBranchIndex: number;
  thanPalaceName: string;
  menhChu: string;
  thanChu: string;
  tuanBranches: [number, number];
  trietBranches: [number, number];
  palaces: Palace[];
  transit: TransitSummary;
}
