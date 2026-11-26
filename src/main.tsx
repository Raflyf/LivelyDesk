import React, { startTransition } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import type { Language, Translation } from './types/content.ts';
import './index.css';

export function mountHomeApp(lang: Language, t: Translation) {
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
