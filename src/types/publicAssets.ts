export type UnitCategoryId = 'truong-hoc' | 'xa-phuong' | 'phong-ban';

export type AssetActivityCategory =
  | 'Ghi tăng tài sản'
  | 'Ghi giảm / Thanh lý'
  | 'Điều chuyển / Sửa chữa'
  | 'Hao mòn TT 23 → TT 141'
  | 'Công cụ dụng cụ (CCDC)'
  | 'Tờ trình / Kế hoạch'
  | 'Báo cáo kỳ / Tổng kiểm kê'
  | 'Khác';

export type AssetActivityStatus = 'Hoàn thành' | 'Đang xử lý' | 'Chờ đơn vị ký';

export interface AssetSoftwareAccount {
  username: string;
  password: string;
}

export interface StandardSoftwareEntry {
  enabled: boolean;
  assetCount: number;
  ccdcCount: number;
  username: string;
  password: string;
  portalUrl?: string;
  note?: string;
}

export interface CsdlSoSoftwareEntry {
  enabled: boolean;
  assetCount: number;
  ccdcCount: number;
  portalUrl?: string;
  note?: string;
  leaderAccount: AssetSoftwareAccount;
  specialistAccount: AssetSoftwareAccount;
}

export interface OtherSoftwareEntry extends StandardSoftwareEntry {
  softwareName: string;
}

export interface AssetActivityLog {
  id: string;
  date: string;
  software: string;
  category: AssetActivityCategory;
  title: string;
  detail: string;
  status: AssetActivityStatus;
}

export interface PublicAssetUnit {
  id: string;
  unitCode: string;
  unitName: string;
  unitType: UnitCategoryId;
  areaLabel: string;
  contactName: string;
  phones: string[];
  accessPin?: string;
  supportBadge: string;
  packageStatus: string;
  overviewNote: string;
  softwares: {
    tongKiemKe: StandardSoftwareEntry;
    csdlSo: CsdlSoSoftwareEntry;
    gSolution: StandardSoftwareEntry;
    misaQlts: StandardSoftwareEntry;
    otherSoftware?: OtherSoftwareEntry;
  };
  logs: AssetActivityLog[];
  updatedAt: string;
  hidden?: boolean;
  isDemo?: boolean;
}

export const SOFTWARE_CATALOG_META = {
  tongKiemKe: {
    id: 'tongKiemKe',
    name: 'Phần mềm Tổng kiểm kê Tài sản công',
    shortName: 'Tổng kiểm kê TSC',
    banner: '/assets/tai-san-cong/pm-tong-kiem-ke.png',
    bannerAlt: 'Banner Phần mềm Tổng kiểm kê Tài sản công',
    defaultUrl: 'https://kiemke.mof.gov.vn',
    tag: 'Bộ Tài chính · Tổng kiểm kê',
  },
  csdlSo: {
    id: 'csdlSo',
    name: 'Cơ sở dữ liệu Tài sản công (Sở Tài chính)',
    shortName: 'CSDL Sở Tài chính',
    banner: '/assets/tai-san-cong/pm-csdl-so.png',
    bannerAlt: 'Banner Cơ sở dữ liệu Tài sản công Sở Tài chính TP Hà Nội',
    defaultUrl: '',
    tag: '2 Tài khoản: Lãnh đạo & Chuyên viên',
  },
  gSolution: {
    id: 'gSolution',
    name: 'Phần mềm Quản lý Tài sản công (G Solution)',
    shortName: 'G Solution QLTS',
    banner: '/assets/tai-san-cong/pm-gsolution.jpg',
    bannerAlt: 'Banner Phần mềm Quản lý Tài sản công G Solution',
    defaultUrl: '',
    tag: 'G Solution · Nghiệp vụ đơn vị',
  },
  misaQlts: {
    id: 'misaQlts',
    name: 'Phần mềm Quản lý Tài sản (MISA QLTS)',
    shortName: 'MISA QLTS',
    banner: '/assets/tai-san-cong/pm-misa-qlts.jpg',
    bannerAlt: 'Banner Phần mềm Quản lý Tài sản MISA QLTS',
    defaultUrl: 'https://qlts.misa.vn',
    tag: 'MISA QLTS · TSCĐ & CCDC',
  },
} as const;

export const ASSET_LOG_CATEGORIES: AssetActivityCategory[] = [
  'Ghi tăng tài sản',
  'Ghi giảm / Thanh lý',
  'Điều chuyển / Sửa chữa',
  'Hao mòn TT 23 → TT 141',
  'Công cụ dụng cụ (CCDC)',
  'Tờ trình / Kế hoạch',
  'Báo cáo kỳ / Tổng kiểm kê',
  'Khác',
];

export const SAMPLE_DEMO_UNITS: PublicAssetUnit[] = [
  {
    id: 'demo-unit-2027',
    unitCode: 'mau-demo-2027',
    unitName: 'Trường THCS Nguyễn Trãi (Bản Mẫu Minh Họa)',
    unitType: 'truong-hoc',
    areaLabel: 'TP Hà Nội',
    contactName: 'Kế toán trưởng (Mẫu)',
    phones: ['0364225665'],
    accessPin: '',
    supportBadge: 'Đơn vị Việt Anh hỗ trợ 2027',
    packageStatus: 'Đang đồng hành trọn gói',
    overviewNote:
      'Quản lý trọn gói toàn bộ TSCĐ, CCDC và chuẩn hóa số liệu chuyển đổi từ Thông tư 23 sang Thông tư 141 trên tất cả phần mềm đơn vị sử dụng.',
    softwares: {
      tongKiemKe: {
        enabled: true,
        assetCount: 248,
        ccdcCount: 95,
        username: 'thcsnguyentrai_tkk',
        password: 'Demo@2027TKK',
        portalUrl: '',
        note: 'Đã khóa số liệu khớp biên bản Tổng kiểm kê',
      },
      csdlSo: {
        enabled: true,
        assetCount: 248,
        ccdcCount: 0,
        portalUrl: '',
        note: 'Đã đối chiếu nguyên giá & hao mòn với Kho bạc / Sở Tài chính',
        leaderAccount: {
          username: 'ld_thcsnguyentrai',
          password: 'Demo@LD2027',
        },
        specialistAccount: {
          username: 'cv_thcsnguyentrai',
          password: 'Demo@CV2027',
        },
      },
      gSolution: {
        enabled: true,
        assetCount: 248,
        ccdcCount: 164,
        username: 'kt_nguyentrai_gs',
        password: 'Demo@GS2027',
        portalUrl: '',
        note: 'Theo dõi đủ cả TSCĐ và sổ Công cụ dụng cụ',
      },
      misaQlts: {
        enabled: true,
        assetCount: 248,
        ccdcCount: 164,
        username: 'ketoan@thcsnguyentrai.edu.vn',
        password: 'Demo@Misa2027',
        portalUrl: 'https://qlts.misa.vn',
        note: 'Đã chuyển đổi phân loại & tỷ lệ hao mòn TT 23 → TT 141',
      },
      otherSoftware: {
        enabled: false,
        softwareName: 'MISA Mimosa / Phần mềm khác',
        assetCount: 0,
        ccdcCount: 0,
        username: '',
        password: '',
        portalUrl: '',
        note: '',
      },
    },
    logs: [
      {
        id: 'log-demo-1',
        date: '20/12/2026',
        software: 'MISA QLTS & CSDL Sở Tài chính',
        category: 'Hao mòn TT 23 → TT 141',
        title: 'Chuẩn hóa danh mục & tính hao mòn chuyển đổi Thông tư 23 sang Thông tư 141',
        detail:
          'Rà soát toàn bộ 248 TSCĐ và 164 CCDC; điều chỉnh khung thời gian sử dụng và tỷ lệ hao mòn mới theo TT 141, số liệu khớp 100% giữa MISA QLTS, G Solution và CSDL Sở.',
        status: 'Hoàn thành',
      },
      {
        id: 'log-demo-2',
        date: '12/12/2026',
        software: 'G Solution & MISA QLTS',
        category: 'Ghi tăng tài sản',
        title: 'Ghi tăng 12 bộ máy tính phòng Tin học theo Hóa đơn số 00184',
        detail:
          'Nhập đủ nguyên giá, nguồn kinh phí ngân sách, gắn phòng ban sử dụng và lập kèm Tờ trình đề nghị đưa vào sử dụng.',
        status: 'Hoàn thành',
      },
      {
        id: 'log-demo-3',
        date: '05/12/2026',
        software: 'Phần mềm Tổng kiểm kê TSC',
        category: 'Tờ trình / Kế hoạch',
        title: 'Lập Kế hoạch kiểm kê cuối năm & dự thảo Tờ trình thanh lý tài sản hỏng',
        detail:
          'Đã gửi file Word Tờ trình số 18 + Biểu tổng hợp 08 thiết bị hết khấu hao chờ Kế toán rà soát trình Hiệu trưởng ký duyệt.',
        status: 'Chờ đơn vị ký',
      },
    ],
    updatedAt: '21/12/2026',
    hidden: false,
    isDemo: true,
  },
];
