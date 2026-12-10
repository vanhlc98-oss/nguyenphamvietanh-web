import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import DichVuRiengApp from './DichVuRiengApp.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DichVuRiengApp />
  </StrictMode>
);
