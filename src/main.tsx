import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

const MPA_PATHS = new Set([
  '/admin',
  '/dich-vu-rieng',
  '/kho-prompt',
  '/thiet-ke-web',
  '/bai-giang-dien-tu',
  '/ke-toan-qlts',
  '/tu-van-ai',
  '/giao-duc-ai-12-tiet',
  '/tra-cuu-tai-san',
  '/moi-tai-san',
]);

const path = window.location.pathname;
if (MPA_PATHS.has(path)) {
  window.location.replace(`${path}/${window.location.search}${window.location.hash}`);
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
