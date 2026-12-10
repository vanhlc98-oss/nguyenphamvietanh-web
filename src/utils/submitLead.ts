export const GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbzzkY-YHcOQo89NsDtygpyDBMOr85qBgMa_WfAUSYpiWrSRNoPq22_GiVtFZ_ki3d5_Mg/exec';

export interface LeadSubmissionPayload {
  name: string;
  phone: string;
  organization: string;
  role?: string;
  interest?: string;
  message?: string;
  source: string;
  hash?: string;
  utm_source?: string;
  utm_content?: string;
  referrer?: string;
}

/**
 * Gửi thông tin khách hàng về Cloudflare Pages Function `/api/lead`.
 * Nếu chạy ở môi trường tĩnh (kéo-thả `dist` lên Cloudflare Pages hoặc local `vite preview`)
 * mà `/api/lead` không trả JSON hợp lệ, tự động chuyển hướng gửi thẳng sang Google Apps Script Webhook.
 */
export async function submitLead(payload: LeadSubmissionPayload): Promise<void> {
  const timestamp = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  try {
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.includes('application/json')) {
      const json = (await response.json()) as { ok?: boolean };
      if (json?.ok) {
        return;
      }
    }
  } catch {
    // Rơi xuống phương án gửi trực tiếp Google Sheets khi /api/lead không khả dụng
  }

  // Sử dụng text/plain + no-cors để vượt qua CORS preflight redirect của Google Apps Script
  await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, timestamp }),
  });
}
