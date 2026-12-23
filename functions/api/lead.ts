/**
 * Cloudflare Pages Function: /api/lead
 * Tiếp nhận thông tin đăng ký tư vấn / tải tài liệu PDF từ Landing Page nguyenphamvietanh.io.vn
 * và chuyển tiếp tự động về Google Sheets, Telegram Bot hoặc Email (vanhlc98@gmail.com).
 */

export interface Env {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  GOOGLE_SHEETS_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
}

const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbzzkY-YHcOQo89NsDtygpyDBMOr85qBgMa_WfAUSYpiWrSRNoPq22_GiVtFZ_ki3d5_Mg/exec';

interface LeadPayload {
  name: string;
  phone: string;
  organization: string;
  role?: string;
  interest?: string;
  message?: string;
  source?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
  };

  try {
    const body = (await context.request.json()) as LeadPayload;

    if (!body.name || !body.phone) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Vui lòng nhập đầy đủ Họ tên và Số điện thoại/Zalo.' }),
        { status: 400, headers: corsHeaders }
      );
    }

    const timestamp = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

    // 1. Gửi thông báo tức thì về Telegram cá nhân (nếu đã cấu hình trên Cloudflare Pages)
    if (context.env.TELEGRAM_BOT_TOKEN && context.env.TELEGRAM_CHAT_ID) {
      const text =
        body.source === 'tu_vi'
          ? [
              `🔮 *LƯỢT LẬP LÁ SỐ TỬ VI (/tu_vi/)*`,
              `👤 *Tên/nhãn:* ${body.name}`,
              `📅 *Thông tin:* ${body.phone}`,
              `✨ *Tóm tắt:* ${body.interest || 'Tử Vi Đẩu Số'}`,
              `📜 *Chi tiết:*\n${body.message || 'Không có'}`,
              `🕒 *Thời gian:* ${timestamp}`,
            ].join('\n')
          : [
              `🔔 *KHÁCH HÀNG MỚI TỪ NGUYENPHAMVIETANH.IO.VN*`,
              `📍 *Nguồn:* ${body.source || 'main'}`,
              `👤 *Họ tên:* ${body.name}`,
              `📱 *SĐT / Zalo:* ${body.phone}`,
              `🏛️ *Đơn vị:* ${body.organization || 'Chưa ghi rõ'}`,
              `🎯 *Vai trò:* ${body.role || 'Khách truy cập'}`,
              `📌 *Quan tâm:* ${body.interest || 'Tư vấn chung'}`,
              `💬 *Ghi chú:* ${body.message || 'Không có'}`,
              `🕒 *Thời gian:* ${timestamp}`,
            ].join('\n');

      await fetch(`https://api.telegram.org/bot${context.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: context.env.TELEGRAM_CHAT_ID,
          text,
          parse_mode: 'Markdown',
        }),
      }).catch(() => null);
    }

    // 2. Lưu vào Google Sheets qua Google Apps Script Web App URL
    const sheetsWebhookUrl =
      context.env.GOOGLE_SHEETS_WEBHOOK_URL || DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;
    if (sheetsWebhookUrl) {
      await fetch(sheetsWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, timestamp }),
      }).catch(() => null);
    }

    // 3. Gửi thông báo về Email vanhlc98@gmail.com qua Resend API (nếu cấu hình RESEND_API_KEY)
    if (context.env.RESEND_API_KEY) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Landing Page <onboarding@resend.dev>',
          to: ['vanhlc98@gmail.com'],
          subject: `[Tư vấn mới - ${body.source || 'main'}] ${body.name} - ${body.phone}`,
          text: `Nguồn: ${body.source || 'main'}\nHọ tên: ${body.name}\nSĐT/Zalo: ${body.phone}\nĐơn vị: ${body.organization}\nVai trò: ${body.role}\nQuan tâm: ${body.interest}\nGhi chú: ${body.message}\nThời gian: ${timestamp}`,
        }),
      }).catch(() => null);
    }

    return new Response(
      JSON.stringify({
        ok: true,
        message: 'Đã ghi nhận thông tin thành công! Trưởng phòng Chuyển đổi số Nguyễn Phạm Việt Anh sẽ phản hồi qua Zalo sớm nhất.',
      }),
      { status: 200, headers: corsHeaders }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Không thể xử lý yêu cầu. Vui lòng nhắn trực tiếp qua Zalo 0364.225.665.' }),
      { status: 500, headers: corsHeaders }
    );
  }
};
