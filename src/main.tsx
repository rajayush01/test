import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { trackDownloads } from './lib/track';
import './styles/suzlon-tokens.css';
import './styles/global.css';
import { protectMedia } from './lib/protectMedia';

protectMedia();

trackDownloads();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
