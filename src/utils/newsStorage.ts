import { fieldEvents, FieldEventItem } from '../data/content';
import { GOOGLE_SHEETS_WEBHOOK_URL } from './submitLead';

export interface AdminFieldEventItem extends FieldEventItem {
  hidden?: boolean;
}

export interface NewsSectionConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  maxVisible: number; // 0 = Hiện tất cả
  appsScriptUrl: string;
  enableCloudSync: boolean;
  adminPin: string;
}

export const DEFAULT_NEWS_CONFIG: NewsSectionConfig = {
  sectionTitle: 'Hoạt động tập huấn & đồng hành thực tế tại cơ sở',
  sectionSubtitle:
    'Hình ảnh và chia sẻ thực tế từ các chương trình bồi dưỡng, giới thiệu phương pháp số hóa học liệu và ứng dụng AI cùng địa phương, nhà trường.',
  maxVisible: 0,
  appsScriptUrl: GOOGLE_SHEETS_WEBHOOK_URL,
  enableCloudSync: false,
  adminPin: '2026VA',
};

const STORAGE_EVENTS_KEY = 'va_admin_news_events_v1';
const STORAGE_CONFIG_KEY = 'va_admin_news_config_v1';

export function getDefaultEvents(): AdminFieldEventItem[] {
  return fieldEvents.map((item) => ({ ...item, hidden: false }));
}

export function loadLocalNewsState(): {
  events: AdminFieldEventItem[];
  config: NewsSectionConfig;
  hasLocalDraft: boolean;
} {
  if (typeof window === 'undefined') {
    return {
      events: getDefaultEvents(),
      config: DEFAULT_NEWS_CONFIG,
      hasLocalDraft: false,
    };
  }

  let events = getDefaultEvents();
  let config = { ...DEFAULT_NEWS_CONFIG };
  let hasLocalDraft = false;

  try {
    const rawEvents = window.localStorage.getItem(STORAGE_EVENTS_KEY);
    if (rawEvents) {
      const parsed = JSON.parse(rawEvents) as AdminFieldEventItem[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        events = parsed;
        hasLocalDraft = true;
      }
    }
  } catch {
    // Giữ nguyên dữ liệu mặc định nếu localStorage bị hỏng
  }

  try {
    const rawConfig = window.localStorage.getItem(STORAGE_CONFIG_KEY);
    if (rawConfig) {
      const parsedCfg = JSON.parse(rawConfig) as Partial<NewsSectionConfig>;
      config = { ...DEFAULT_NEWS_CONFIG, ...parsedCfg };
    }
  } catch {
    // Giữ cấu hình mặc định
  }

  return { events, config, hasLocalDraft };
}

export function saveLocalNewsState(
  events: AdminFieldEventItem[],
  config: NewsSectionConfig
): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_EVENTS_KEY, JSON.stringify(events));
  window.localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
}

export function resetLocalNewsDraft(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_EVENTS_KEY);
}

/**
 * Tải danh sách tin tức đã xuất bản từ Google Apps Script (nếu bật đồng bộ Cloud).
 */
export async function fetchPublishedNewsFromCloud(
  scriptUrl: string
): Promise<{ events: AdminFieldEventItem[]; config?: Partial<NewsSectionConfig> } | null> {
  if (!scriptUrl) return null;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4500);
  try {
    const separator = scriptUrl.includes('?') ? '&' : '?';
    const res = await fetch(`${scriptUrl}${separator}action=news`, {
      method: 'GET',
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const data = (await res.json()) as {
      ok?: boolean;
      events?: AdminFieldEventItem[];
      config?: Partial<NewsSectionConfig>;
    };
    if (data?.ok && Array.isArray(data.events) && data.events.length > 0) {
      return { events: data.events, config: data.config };
    }
    return null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Đẩy toàn bộ danh sách tin tức & cấu hình lên Google Apps Script (khi người dùng kích hoạt tab TinTuc).
 */
export async function publishNewsToCloud(
  scriptUrl: string,
  events: AdminFieldEventItem[],
  config: NewsSectionConfig
): Promise<void> {
  const payload = {
    action: 'save_news',
    pin: config.adminPin,
    events,
    config: {
      sectionTitle: config.sectionTitle,
      sectionSubtitle: config.sectionSubtitle,
      maxVisible: config.maxVisible,
    },
    updatedAt: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
  };

  await fetch(scriptUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
}

/**
 * Nén ảnh người dùng tải lên từ máy tính sang WebP gọn (< 120KB) ngay trên trình duyệt.
 */
export function compressImageFileToDataUrl(file: File, maxWidth = 1024): Promise<{
  dataUrl: string;
  width: number;
  height: number;
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được file ảnh'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('File không phải định dạng ảnh hợp lệ'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.round(img.width * scale);
        const targetH = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Không khởi tạo được canvas nén ảnh'));
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const webp = canvas.toDataURL('image/webp', 0.82);
        const finalUrl = webp.startsWith('data:image/webp')
          ? webp
          : canvas.toDataURL('image/jpeg', 0.82);
        resolve({ dataUrl: finalUrl, width: targetW, height: targetH });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function generateContentTsSnippet(events: AdminFieldEventItem[]): string {
  const cleanEvents: FieldEventItem[] = events
    .filter((ev) => !ev.hidden)
    .map(({ hidden: _hidden, ...rest }) => rest);

  return `export const fieldEvents: FieldEventItem[] = ${JSON.stringify(cleanEvents, null, 2)};\n`;
}

export const APPS_SCRIPT_NEWS_EXTENSION = `// Bổ sung 2 hàm này vào Google Apps Script hiện tại để /admin/ đăng tin tự động cho toàn bộ khách truy cập:
const NEWS_SHEET = 'TinTuc';

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || '';
    if (action !== 'news') {
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
    }
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(NEWS_SHEET);
    if (!sheet || sheet.getLastRow() < 2) {
      return ContentService.createTextOutput(JSON.stringify({ ok: true, events: [] })).setMimeType(ContentService.MimeType.JSON);
    }
    const rawJson = sheet.getRange(2, 1).getValue();
    const parsed = JSON.parse(rawJson || '{}');
    return ContentService.createTextOutput(JSON.stringify({ ok: true, events: parsed.events || [], config: parsed.config || {} }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Trong doPost(e), thêm nhánh này ngay sau dòng "const data = JSON.parse(raw);":
// if (data.action === 'save_news') {
//   const ss = SpreadsheetApp.getActiveSpreadsheet();
//   let sh = ss.getSheetByName(NEWS_SHEET) || ss.insertSheet(NEWS_SHEET);
//   if (sh.getLastRow() === 0) sh.appendRow(['JSON', 'CapNhat']);
//   sh.getRange(2, 1).setValue(JSON.stringify({ events: data.events || [], config: data.config || {} }));
//   sh.getRange(2, 2).setValue(data.updatedAt || new Date().toLocaleString('vi-VN'));
//   return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
// }`;
