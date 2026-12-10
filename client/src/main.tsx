import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SacaMichasApp } from './SacaMichasApp';
import './styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SacaMichasApp />
  </StrictMode>
);
