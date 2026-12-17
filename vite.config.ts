import { defineConfig, type Connect } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from './src/App';
import { translations } from './src/types/content';
import { renderHomeMetadata } from './src/seo';
import { renderProductPage } from './src/products/render';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderDocumentation } from './src/docs/render';
import { THEME_INIT_CODE, THEME_INIT_TAG } from './src/theme-init';
import { GET as handleReleasesGet } from './api/releases';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function assertThemeInitCspHash(): void {
  const expectedToken = `'sha256-${createHash('sha256').update(THEME_INIT_CODE, 'utf8').digest('base64')}'`;
  const vercelConfigPath = resolve(import.meta.dirname, 'vercel.json');
  const vercelRaw = readFileSync(vercelConfigPath, 'utf8');
  if (!vercelRaw.includes(expectedToken)) {
    throw new Error(
      `CSP mismatch: vercel.json script-src must include ${expectedToken} for src/theme-init.ts`,
    );
  }
}

function mountReleaseProxy(middlewares: Connect.Server) {
  middlewares.use(async (req, res, next) => {
    const rawUrl = req.originalUrl ?? req.url ?? '/';
    let target: URL;
    try {
      target = new URL(rawUrl, 'http://localhost');
    } catch {
      next();
      return;
    }

    if (target.pathname !== '/api/releases') {
      next();
      return;
    }

    const method = (req.method ?? 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      res.statusCode = 405;
      res.setHeader('Allow', 'GET, HEAD');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Type', 'application/json');
      res.end('{"error":"Method not allowed"}');
      return;
    }

    const controller = new AbortController();
    const onClose = () => {
      if (!res.writableEnded || req.aborted) {
        controller.abort();
      }
    };
    res.on('close', onClose);

    try {
      const response = await handleReleasesGet(new Request(target, { method: 'GET', signal: controller.signal }));
      if (res.writableEnded) return;
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      if (method === 'HEAD') {
        await response.body?.cancel();
        res.end();
      } else {
        res.end(await response.text());
      }
    } catch {
      if (res.writableEnded) return;
      res.statusCode = 502;
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Type', 'application/json');
      res.end('{"error":"Release proxy error"}');
    } finally {
      res.off('close', onClose);
    }
  });
}

// https://vite.dev/config/
export default defineConfig({
  esbuild: {
    legalComments: 'none',
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'local-api-releases',
      configureServer(server) {
        mountReleaseProxy(server.middlewares);
      },
      configurePreviewServer(server) {
        mountReleaseProxy(server.middlewares);
      },
    },
    {
      name: 'static-site-content',
      buildStart() {
        assertThemeInitCspHash();
      },
      transformIndexHtml: {
        order: 'pre',
        handler(html, context) {
          const lang = html.includes('<html lang="id"') ? 'id' : 'en';
          let next = html.replace('<!--THEME_INIT-->', () => THEME_INIT_TAG);
          if (next.includes('<!--HOME_BODY-->')) {
            const body = renderToString(createElement(App, { initialLang: lang, t: translations[lang] }));
            next = next.replace('<!--HOME_SEO-->', () => renderHomeMetadata(lang)).replace('<!--HOME_BODY-->', () => body);
          } else if (next.includes('<!--PRODUCT_BODY-->')) {
            const slug = context.filename.includes('ferric-android')
              ? 'ferric-android'
              : context.filename.includes('ferric')
                ? 'ferric'
                : context.filename.includes('wallpaperlive')
                  ? 'wallpaperlive'
                  : 'transparentbar';
            const page = renderProductPage(slug, lang);
            next = next.replace('<!--PRODUCT_HEAD-->', () => page.head).replace('<!--PRODUCT_BODY-->', () => page.body);
          } else if (next.includes('<!--DOC_BODY-->')) {
            const page = renderDocumentation(lang);
            next = next.replace('<!--DOC_HEAD-->', () => page.head).replace('<!--DOC_BODY-->', () => page.body);
          }
          return next;
        },
      },
    },
    (() => {
      const inlinedCss = new Map<string, string>();
      return {
        name: 'inline-built-css',
        buildStart() {
          inlinedCss.clear();
        },
        transformIndexHtml: {
          order: 'post' as const,
          handler(html: string, context: { bundle?: Record<string, { type: string; source?: string | Uint8Array }> }) {
            const bundle = context.bundle;
            if (!bundle) return html;
            return html.replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g, (tag, assetPath: string) => {
              let css = inlinedCss.get(assetPath);
              if (css === undefined) {
                const asset = bundle[assetPath];
                if (!asset || asset.type !== 'asset' || asset.source === undefined) return tag;
                css = typeof asset.source === 'string' ? asset.source : new TextDecoder().decode(asset.source);
                inlinedCss.set(assetPath, css);
                delete bundle[assetPath];
              }
              return `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`;
            });
          },
        },
      };
    })(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/lucide-react/')) {
            return 'icons';
          }
        },
      },
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        homeId: resolve(import.meta.dirname, 'id/index.html'),
        wallpaperlive: resolve(import.meta.dirname, 'wallpaperlive/index.html'),
        wallpaperliveId: resolve(import.meta.dirname, 'wallpaperlive/id/index.html'),
        transparentbar: resolve(import.meta.dirname, 'transparentbar/index.html'),
        transparentbarId: resolve(import.meta.dirname, 'transparentbar/id/index.html'),
        ferric: resolve(import.meta.dirname, 'ferric/index.html'),
        ferricId: resolve(import.meta.dirname, 'ferric/id/index.html'),
        ferricAndroid: resolve(import.meta.dirname, 'ferric-android/index.html'),
        ferricAndroidId: resolve(import.meta.dirname, 'ferric-android/id/index.html'),
        docs: resolve(import.meta.dirname, 'doc/index.html'),
        docsId: resolve(import.meta.dirname, 'doc/id/index.html'),
      },
    },
  },
});
