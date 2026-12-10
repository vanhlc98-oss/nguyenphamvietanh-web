import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import WebDesignApp from './WebDesignApp.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WebDesignApp />
  </StrictMode>
);
