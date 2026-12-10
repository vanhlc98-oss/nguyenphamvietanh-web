import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AccountingServiceApp from './AccountingServiceApp.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AccountingServiceApp />
  </StrictMode>
);
