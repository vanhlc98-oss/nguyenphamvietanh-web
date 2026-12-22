import { PublicAssetUnit, SAMPLE_DEMO_UNITS } from '../types/publicAssets';

const STORAGE_ASSET_UNITS_KEY = 'va_admin_public_assets_v1';

export function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, '').trim();
}

export function normalizeUnitCode(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export function generateUnitCode(unitName: string): string {
  const slug = normalizeUnitCode(unitName) || 'don-vi';
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${slug.slice(0, 28)}-${suffix}`;
}

export function createEmptyUnit(): PublicAssetUnit {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return {
    id: `unit-${Date.now()}`,
    unitCode: `don-vi-${Math.random().toString(36).slice(2, 6)}`,
    unitName: '',
    unitType: 'truong-hoc',
    areaLabel: 'TP Hà Nội',
    contactName: 'Kế toán đơn vị',
    phones: [''],
    accessPin: '',
    supportBadge: 'Đơn vị Việt Anh hỗ trợ 2027',
    packageStatus: 'Đang đồng hành trọn gói',
    overviewNote:
      'Quản lý trọn gói nghiệp vụ TSCĐ, CCDC và chuẩn hóa số liệu Thông tư 23 → Thông tư 141.',
    softwares: {
      tongKiemKe: {
        enabled: true,
        assetCount: 0,
        ccdcCount: 0,
        username: '',
        password: '',
        portalUrl: '',
        note: '',
      },
      csdlSo: {
        enabled: true,
        assetCount: 0,
        ccdcCount: 0,
        portalUrl: '',
        note: '',
        leaderAccount: { username: '', password: '' },
        specialistAccount: { username: '', password: '' },
      },
      gSolution: {
        enabled: true,
        assetCount: 0,
        ccdcCount: 0,
        username: '',
        password: '',
        portalUrl: '',
        note: '',
      },
      misaQlts: {
        enabled: true,
        assetCount: 0,
        ccdcCount: 0,
        username: '',
        password: '',
        portalUrl: 'https://qlts.misa.vn',
        note: '',
      },
      otherSoftware: {
        enabled: false,
        softwareName: 'Phần mềm Quản lý Tài sản / Kế toán khác',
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
        id: `log-${Date.now()}`,
        date: `${dd}/${mm}/${yyyy}`,
        software: 'Cả hệ thống phần mềm đơn vị',
        category: 'Hao mòn TT 23 → TT 141',
        title: 'Khởi tạo hồ sơ theo dõi tài sản công trọn gói',
        detail: 'Tiếp nhận danh sách tài khoản phần mềm và đối chiếu số dư đầu kỳ.',
        status: 'Hoàn thành',
      },
    ],
    updatedAt: `${dd}/${mm}/${yyyy}`,
    hidden: false,
  };
}

export function loadLocalAssetUnits(): PublicAssetUnit[] {
  if (typeof window === 'undefined') return SAMPLE_DEMO_UNITS;
  try {
    const raw = window.localStorage.getItem(STORAGE_ASSET_UNITS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PublicAssetUnit[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // fallback demo
  }
  return SAMPLE_DEMO_UNITS;
}

export function saveLocalAssetUnits(units: PublicAssetUnit[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_ASSET_UNITS_KEY, JSON.stringify(units));
}

export function resetLocalAssetUnits(): PublicAssetUnit[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_ASSET_UNITS_KEY);
  }
  return SAMPLE_DEMO_UNITS;
}

export type LookupResponse =
  | { status: 'found'; unit: PublicAssetUnit; source: 'cloud' | 'local' }
  | { status: 'pin_required'; unitName: string; supportBadge: string; source: 'cloud' | 'local' }
  | { status: 'wrong_pin'; message: string }
  | { status: 'not_found'; message: string };

function matchUnitLocally(
  units: PublicAssetUnit[],
  query: { unitCode?: string; phone?: string; pin?: string }
): LookupResponse | null {
  const codeTarget = normalizeUnitCode(query.unitCode || '');
  const phoneTarget = normalizePhone(query.phone || '');

  const found = units.find((u) => {
    if (u.hidden) return false;
    if (codeTarget && normalizeUnitCode(u.unitCode) === codeTarget) return true;
    if (
      phoneTarget &&
      u.phones.some((p) => normalizePhone(p) === phoneTarget)
    ) {
      return true;
    }
    return false;
  });

  if (!found) return null;
  if (found.accessPin && found.accessPin.trim() !== '') {
    if (!query.pin) {
      return {
        status: 'pin_required',
        unitName: found.unitName,
        supportBadge: found.supportBadge,
        source: 'local',
      };
    }
    if (query.pin.trim() !== found.accessPin.trim()) {
      return { status: 'wrong_pin', message: 'Mã bảo vệ chưa đúng. Vui lòng kiểm tra lại.' };
    }
  }
  return { status: 'found', unit: found, source: 'local' };
}

/**
 * Tra cứu đơn vị qua Google Apps Script (chỉ trả đúng 1 đơn vị khớp ?unit= hoặc ?phone=).
 * Nếu chưa cấu hình Apps Script mở rộng hoặc đang test ở chính trình duyệt Admin -> kiểm tra bản nháp local.
 */
export async function lookupPublicAssetUnit(
  scriptUrl: string,
  query: { unitCode?: string; phone?: string; pin?: string }
): Promise<LookupResponse> {
  if (scriptUrl) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    try {
      const params = new URLSearchParams({ action: 'lookup_asset' });
      if (query.unitCode) params.set('unit', normalizeUnitCode(query.unitCode));
      if (query.phone) params.set('phone', normalizePhone(query.phone));
      if (query.pin) params.set('code', query.pin.trim());

      const separator = scriptUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${scriptUrl}${separator}${params.toString()}`, {
        method: 'GET',
        signal: controller.signal,
      });
      if (res.ok) {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = (await res.json()) as {
            ok?: boolean;
            status?: string;
            unit?: PublicAssetUnit;
            unitName?: string;
            supportBadge?: string;
            message?: string;
          };
          if (data?.status === 'found' && data.unit) {
            return { status: 'found', unit: data.unit, source: 'cloud' };
          }
          if (data?.status === 'pin_required') {
            return {
              status: 'pin_required',
              unitName: data.unitName || 'Đơn vị',
              supportBadge: data.supportBadge || 'Đơn vị Việt Anh hỗ trợ 2027',
              source: 'cloud',
            };
          }
          if (data?.status === 'wrong_pin') {
            return {
              status: 'wrong_pin',
              message: data.message || 'Mã bảo vệ chưa chính xác.',
            };
          }
        }
      }
    } catch {
      // Fall through to local lookup
    } finally {
      window.clearTimeout(timer);
    }
  }

  const localUnits = loadLocalAssetUnits();
  const localMatch = matchUnitLocally(localUnits, query);
  if (localMatch) return localMatch;

  return {
    status: 'not_found',
    message:
      'Không tìm thấy hồ sơ đơn vị khớp với thông tin vừa nhập. Vui lòng kiểm tra lại SĐT đã đăng ký hoặc nhắn Zalo Việt Anh để nhận link ghim riêng.',
  };
}

/**
 * Đẩy toàn bộ danh sách đơn vị Tài sản công lên Google Apps Script (Sheet `TaiSanCong`).
 */
export async function publishAssetUnitsToCloud(
  scriptUrl: string,
  units: PublicAssetUnit[],
  adminPin: string
): Promise<void> {
  await fetch(scriptUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      action: 'save_assets',
      pin: adminPin,
      units,
      updatedAt: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
    }),
  });
}

export const APPS_SCRIPT_ASSETS_EXTENSION = `// === BỔ SUNG VÀO GOOGLE APPS SCRIPT ĐỂ ĐỒNG BỘ MỤC TÀI SẢN CÔNG & TRA CỨU ===
// (Giữ nguyên doPost nhận Lead hiện tại, chỉ thêm nhánh save_assets & hàm doGet lookup_asset)

function normPhone_(s) {
  return String(s || '').replace(/\\D/g, '').trim();
}
function normCode_(s) {
  return String(s || '').trim().toLowerCase();
}

// 1. Trong hàm doPost(e), thêm đoạn kiểm tra sau ngay sau khi JSON.parse(e.postData.contents):
// if (data.action === 'save_assets') {
//   var props = PropertiesService.getScriptProperties();
//   props.setProperty('VA_ASSET_UNITS_JSON', JSON.stringify(data.units || []));
//   var ss = SpreadsheetApp.getActiveSpreadsheet();
//   var sheet = ss.getSheetByName('TaiSanCong') || ss.insertSheet('TaiSanCong');
//   sheet.clearContents();
//   sheet.appendRow(['MaLink', 'TenDonVi', 'LoaiDonVi', 'SDT', 'TongTaiSan', 'SoNghiepVu', 'CapNhat']);
//   (data.units || []).forEach(function(u) {
//     var totalAssets = Number((u.softwares.misaQlts && u.softwares.misaQlts.enabled ? u.softwares.misaQlts.assetCount : 0) ||
//       (u.softwares.gSolution && u.softwares.gSolution.enabled ? u.softwares.gSolution.assetCount : 0) ||
//       (u.softwares.csdlSo && u.softwares.csdlSo.enabled ? u.softwares.csdlSo.assetCount : 0) || 0);
//     sheet.appendRow([u.unitCode, u.unitName, u.unitType, (u.phones || []).join(', '), totalAssets, (u.logs || []).length, u.updatedAt || '']);
//   });
//   return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
// }

// 2. Trong hàm doGet(e), thêm nhánh action=lookup_asset:
function handleAssetLookup_(e) {
  var params = (e && e.parameter) || {};
  if (params.action !== 'lookup_asset') return null;

  var raw = PropertiesService.getScriptProperties().getProperty('VA_ASSET_UNITS_JSON') || '[]';
  var units = JSON.parse(raw);
  var targetCode = normCode_(params.unit);
  var targetPhone = normPhone_(params.phone);
  var pin = String(params.code || '').trim();

  var found = null;
  for (var i = 0; i < units.length; i++) {
    var u = units[i];
    if (u.hidden) continue;
    var matchCode = targetCode && normCode_(u.unitCode) === targetCode;
    var matchPhone = false;
    if (targetPhone && u.phones) {
      for (var j = 0; j < u.phones.length; j++) {
        if (normPhone_(u.phones[j]) === targetPhone) { matchPhone = true; break; }
      }
    }
    if (matchCode || matchPhone) { found = u; break; }
  }

  if (!found) {
    return ContentService.createTextOutput(JSON.stringify({ ok: true, status: 'not_found' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  if (found.accessPin && String(found.accessPin).trim() !== '') {
    if (!pin) {
      return ContentService.createTextOutput(JSON.stringify({
        ok: true, status: 'pin_required', unitName: found.unitName, supportBadge: found.supportBadge
      })).setMimeType(ContentService.MimeType.JSON);
    }
    if (pin !== String(found.accessPin).trim()) {
      return ContentService.createTextOutput(JSON.stringify({ ok: true, status: 'wrong_pin' }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true, status: 'found', unit: found }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
