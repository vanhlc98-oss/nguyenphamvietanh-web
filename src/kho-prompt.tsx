import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import KhoPromptApp from './KhoPromptApp.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <KhoPromptApp />
  </StrictMode>
);
