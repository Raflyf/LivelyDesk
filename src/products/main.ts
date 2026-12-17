import '../docs/main.ts';
import './products.css';
import { loadRelease, type ProductRepo } from '../releases.ts';
import { pauseSmoothScroll, resumeSmoothScroll } from '../utils/scroll.ts';

const ALLOWED_DOWNLOAD_REPOS = new Set<ProductRepo>([
  'WallpaperLive',
  'TransparentBar',
  'Ferric',
  'FerricAndroid',
]);

const isId = document.documentElement.lang === 'id';

const downloadBtn = document.querySelector<HTMLAnchorElement>('.product-download[data-download-repo]');
const repoAttr = downloadBtn?.dataset.downloadRepo as ProductRepo | undefined;
if (downloadBtn && repoAttr && ALLOWED_DOWNLOAD_REPOS.has(repoAttr)) {
  const controller = new AbortController();
  window.addEventListener('pagehide', () => controller.abort(), { once: true });
  loadRelease(repoAttr, controller.signal)
    .then(release => {
      if (release.downloadUrl) {
        downloadBtn.href = release.downloadUrl;
        downloadBtn.rel = 'nofollow';
      }
    })
    .catch(() => {
      // Keep fallback link to main #download hub on network or proxy failure.
    });
}

const gallery = document.querySelector<HTMLElement>('[data-product-gallery]');
if (gallery) {
  const buttons = [...gallery.querySelectorAll<HTMLButtonElement>('.product-gallery-btn')];
  const img = gallery.querySelector<HTMLImageElement>('[data-gallery-img]');
  const source = gallery.querySelector<HTMLSourceElement>('[data-gallery-source]');
  const captionEl = gallery.querySelector<HTMLElement>('[data-gallery-caption]');
  const openBtn = gallery.querySelector<HTMLButtonElement>('.product-lightbox-open');
  const suffix = isId
    ? ' Artwork bukan bagian unduhan aplikasi.'
    : ' Artwork is not included in the app download.';

  const activate = (btn: HTMLButtonElement) => {
    const src = btn.dataset.gallerySrc;
    const srcset = btn.dataset.gallerySrcset;
    const alt = btn.dataset.galleryAlt;
    const caption = btn.dataset.galleryCaption;
    if (img) {
      img.classList.remove('is-swapping');
      void img.offsetWidth;
      if (src) img.src = src;
      if (alt !== undefined) img.alt = alt;
      img.classList.add('is-swapping');
    }
    if (source && srcset) source.srcset = srcset;
    if (captionEl && caption) captionEl.textContent = caption + suffix;
    for (const candidate of buttons) {
      candidate.setAttribute('aria-pressed', candidate === btn ? 'true' : 'false');
    }
  };

  for (const [index, btn] of buttons.entries()) {
    btn.addEventListener('click', () => activate(btn));
    btn.addEventListener('keydown', event => {
      let nextIndex = -1;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = buttons.length - 1;
      if (nextIndex < 0) return;
      event.preventDefault();
      const target = buttons[nextIndex];
      activate(target);
      target.focus();
    });
  }

  // Unified native <dialog> Lightbox matching main Workbench experience
  if (img) {
    const dialog = document.createElement('dialog');
    dialog.className = 'product-lightbox';
    dialog.setAttribute('aria-label', isId ? 'Pratinjau gambar penuh' : 'Full-size screenshot preview');

    const bar = document.createElement('div');
    bar.className = 'product-lightbox-bar';

    const titleEl = document.createElement('span');
    const controls = document.createElement('div');
    controls.className = 'product-lightbox-controls';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.textContent = isId ? 'Sebelumnya' : 'Prev';
    prevBtn.setAttribute('aria-label', isId ? 'Cuplikan sebelumnya' : 'Previous capture');

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.textContent = isId ? 'Berikutnya' : 'Next';
    nextBtn.setAttribute('aria-label', isId ? 'Cuplikan berikutnya' : 'Next capture');

    const zoomBtn = document.createElement('button');
    zoomBtn.type = 'button';
    zoomBtn.textContent = isId ? 'Perbesar' : 'Zoom';
    zoomBtn.setAttribute('aria-pressed', 'false');

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = isId ? 'Tutup' : 'Close';
    closeBtn.setAttribute('aria-label', isId ? 'Tutup pratinjau' : 'Close preview');

    if (buttons.length > 1) {
      controls.append(prevBtn, nextBtn);
    }
    controls.append(zoomBtn, closeBtn);
    bar.append(titleEl, controls);

    const viewport = document.createElement('div');
    viewport.className = 'product-lightbox-viewport';
    const modalImg = document.createElement('img');
    modalImg.decoding = 'async';
    viewport.appendChild(modalImg);

    const modalCaption = document.createElement('div');
    modalCaption.className = 'product-lightbox-caption';

    dialog.append(bar, viewport, modalCaption);
    document.body.appendChild(dialog);

    let zoom = false;
    let lastTrigger: HTMLElement | null = null;

    const syncLightbox = () => {
      const currentIdx = Math.max(0, buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true'));
      modalImg.src = img.currentSrc || img.src;
      modalImg.alt = img.alt;
      modalCaption.textContent = captionEl?.textContent ?? '';
      if (buttons.length > 1) {
        const label = buttons[currentIdx]?.querySelector('span')?.textContent ?? '';
        titleEl.textContent = `0${currentIdx + 1} / 0${buttons.length} · ${label}`;
      } else {
        titleEl.textContent = document.querySelector('.product-stage-id')?.textContent?.trim() ?? 'Capture';
      }
      modalImg.dataset.zoom = String(zoom);
      zoomBtn.setAttribute('aria-pressed', String(zoom));
      zoomBtn.textContent = zoom ? (isId ? 'Perkecil' : 'Fit') : (isId ? 'Perbesar' : 'Zoom');
    };

    const stepLightbox = (delta: 1 | -1) => {
      if (buttons.length <= 1) return;
      const currentIdx = Math.max(0, buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true'));
      const next = buttons[(currentIdx + delta + buttons.length) % buttons.length];
      activate(next);
      zoom = false;
      syncLightbox();
    };

    const openLightbox = (trigger: HTMLElement | null) => {
      lastTrigger = trigger;
      zoom = false;
      syncLightbox();
      pauseSmoothScroll();
      if (typeof dialog.showModal === 'function' && !dialog.open) {
        dialog.showModal();
        closeBtn.focus({ preventScroll: true });
      }
    };

    openBtn?.addEventListener('click', () => openLightbox(openBtn));
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(img));

    prevBtn.addEventListener('click', () => stepLightbox(-1));
    nextBtn.addEventListener('click', () => stepLightbox(1));
    zoomBtn.addEventListener('click', () => {
      zoom = !zoom;
      syncLightbox();
    });
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      }
    });
    dialog.addEventListener('close', () => {
      resumeSmoothScroll();
      lastTrigger?.focus();
    });
  }
}
