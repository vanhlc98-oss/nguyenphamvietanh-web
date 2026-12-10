import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AiConsultingApp from './AiConsultingApp.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiConsultingApp />
  </StrictMode>
);
