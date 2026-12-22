import { defineConfig, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const MPA_ROUTES = new Set([
  '/dich-vu-rieng',
  '/kho-prompt',
  '/admin',
  '/thiet-ke-web',
  '/bai-giang-dien-tu',
  '/ke-toan-qlts',
  '/tu-van-ai',
  '/giao-duc-ai-12-tiet',
  '/tra-cuu-tai-san',
  '/moi-tai-san',
  '/tu_vi',
]);

function mpaTrailingSlashPlugin(): Plugin {
  const redirectIfNoSlash: Connect.NextHandleFunction = (req, res, next) => {
    const rawUrl = (req as unknown as { url?: string }).url || '';
    const [pathname, query = ''] = rawUrl.split('?');
    if (MPA_ROUTES.has(pathname)) {
      const nodeRes = res as unknown as {
        statusCode: number;
        setHeader: (name: string, value: string) => void;
        end: () => void;
      };
      nodeRes.statusCode = 302;
      nodeRes.setHeader('Location', `${pathname}/${query ? `?${query}` : ''}`);
      nodeRes.end();
      return;
    }
    next();
  };

  return {
    name: 'mpa-trailing-slash-redirect',
    configureServer(server) {
      server.middlewares.use(redirectIfNoSlash);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirectIfNoSlash);
    },
  };
}

export default defineConfig({
  plugins: [react(), mpaTrailingSlashPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        dichVuRieng: 'dich-vu-rieng/index.html',
        khoPrompt: 'kho-prompt/index.html',
        admin: 'admin/index.html',
        thietKeWeb: 'thiet-ke-web/index.html',
        baiGiangDienTu: 'bai-giang-dien-tu/index.html',
        keToanQlts: 'ke-toan-qlts/index.html',
        tuVanAi: 'tu-van-ai/index.html',
        giaoDucAi12Tiet: 'giao-duc-ai-12-tiet/index.html',
        traCuuTaiSan: 'tra-cuu-tai-san/index.html',
        moiTaiSan: 'moi-tai-san/index.html',
        tuVi: 'tu_vi/index.html',
      },
    },
  },
});
