import React, { startTransition } from 'react';
import ReactDOM from 'react-dom/client';
import { inject } from '@vercel/analytics';
import App from './App.tsx';
import type { Language, Translation } from './types/content.ts';
import './index.css';

export function mountHomeApp(lang: Language, t: Translation) {
  inject({ framework: 'react' });
  const root = document.getElementById('root')!;
  const app = <React.StrictMode><App initialLang={lang} t={t} /></React.StrictMode>;
  if (root.hasChildNodes()) {
    startTransition(() => {
      ReactDOM.hydrateRoot(root, app);
    });
  } else {
    ReactDOM.createRoot(root).render(app);
  }
}
