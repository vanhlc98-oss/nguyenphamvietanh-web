import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AssetInviteApp from './AssetInviteApp.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AssetInviteApp />
  </StrictMode>
);
