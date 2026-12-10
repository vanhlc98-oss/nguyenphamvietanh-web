import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import ElearningServiceApp from './ElearningServiceApp.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ElearningServiceApp />
  </StrictMode>
);
