import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AiCurriculum12App from './AiCurriculum12App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiCurriculum12App />
  </StrictMode>
);
