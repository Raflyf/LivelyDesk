import type React from 'react';
import type Lenis from 'lenis';

export interface ScrollProgressState {
  scrollY: number;
  progress: number;
  velocity: number;
  direction: number;
}

export interface ScrollSpyState {
  activeSection: string;
  percent: number;
  scrollY: number;
  width: number;
}

let scroller: Lenis | undefined;
let pauseScrollHook = () => {};
let resumeScrollHook = () => {};
let lenisModulePromise: Promise<typeof import('lenis')> | undefined;

const progressSubscribers = new Set<(state: ScrollProgressState) => void>();
let stopProgressMonitor: (() => void) | null = null;
let lastProgressState: ScrollProgressState = { scrollY: 0, progress: 0, velocity: 0, direction: 1 };
let lenisScrollInfo: { velocity: number; direction: number } | null = null;
let onLenisScrollTick: ((y: number, limit: number, velocity: number, direction: number) => void) | null = null;

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function getScrollOffset(el: HTMLElement): number {
  const marginTop = parseFloat(window.getComputedStyle(el).scrollMarginTop);
  if (Number.isFinite(marginTop) && marginTop > 0) return -marginTop;
  const header = document.querySelector<HTMLElement>('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 64;
  return -(Math.round(headerHeight) + 12);
}

function startProgressMonitor(): () => void {
  let winH = window.innerHeight || 1;
  let maxScroll = Math.max(1, document.documentElement.scrollHeight - winH);
  let pendingY = window.scrollY || 0;
  let lastY = pendingY;
  let rafId = 0;
  let resizeRaf = 0;

  const updateBounds = () => {
    winH = window.innerHeight || 1;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - winH);
  };

  const emit = () => {
    rafId = 0;
    if (document.hidden) return;
    const dy = pendingY - lastY;
    lastY = pendingY;
    const velocity = lenisScrollInfo?.velocity ?? dy;
    const direction = lenisScrollInfo?.direction ?? (dy < 0 ? -1 : 1);
    lenisScrollInfo = null;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, pendingY / maxScroll)) : 0;

    if (
      Math.abs(lastProgressState.scrollY - pendingY) < 0.4 &&
      Math.abs(lastProgressState.progress - progress) < 0.0003 &&
      Math.abs(lastProgressState.velocity - velocity) < 0.05
    ) {
      return;
    }

    lastProgressState = { scrollY: pendingY, progress, velocity, direction };
    for (const fn of progressSubscribers) fn(lastProgressState);
  };

  const schedule = () => {
    if (!rafId && !document.hidden) rafId = requestAnimationFrame(emit);
  };

  onLenisScrollTick = (y: number, limit: number, velocity: number, direction: number) => {
    pendingY = y;
    if (limit > 0) maxScroll = limit;
    lenisScrollInfo = { velocity, direction };
    schedule();
  };

  const onScroll = () => {
    pendingY = window.scrollY || 0;
    schedule();
  };

  const onResize = () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      updateBounds();
      pendingY = window.scrollY || 0;
      schedule();
    });
  };

  let observer: ResizeObserver | undefined;
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(onResize);
    observer.observe(document.documentElement);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  updateBounds();
  emit();

  return () => {
    onLenisScrollTick = null;
    if (rafId) cancelAnimationFrame(rafId);
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    observer?.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  };
}

export function subscribeScrollProgress(callback: (state: ScrollProgressState) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  if (!progressSubscribers.size) stopProgressMonitor = startProgressMonitor();
  progressSubscribers.add(callback);
  callback(lastProgressState);
  return () => {
    progressSubscribers.delete(callback);
    if (!progressSubscribers.size) {
      stopProgressMonitor?.();
      stopProgressMonitor = null;
    }
  };
}

export function subscribeScrollSpy(
  sectionIds: readonly string[],
  callback: (state: ScrollSpyState) => void,
): () => void {
  if (typeof window === 'undefined' || !sectionIds.length) return () => {};

  let offsets: { id: string; top: number }[] = [];
  let docHeight = document.documentElement.scrollHeight;
  let winH = window.innerHeight || 1;
  let width = window.innerWidth || 0;
  let measureRaf = 0;

  const measure = () => {
    const y = window.scrollY || 0;
    winH = window.innerHeight || 1;
    width = window.innerWidth || 0;
    docHeight = document.documentElement.scrollHeight;
    offsets = sectionIds.flatMap(id => {
      const el = document.getElementById(id);
      return el ? [{ id, top: el.getBoundingClientRect().top + y }] : [];
    });
  };

  const resolveState = (scrollY: number): ScrollSpyState => {
    const line = scrollY + winH * 0.38;
    let activeSection = sectionIds[0];
    for (const entry of offsets) {
      if (entry.top > line) break;
      activeSection = entry.id;
    }
    if (winH + scrollY >= docHeight - 6) {
      activeSection = sectionIds[sectionIds.length - 1];
    }
    const maxScroll = Math.max(1, docHeight - winH);
    const percent = Math.min(100, Math.max(0, Math.round((scrollY / maxScroll) * 100)));
    return { activeSection, percent, scrollY, width };
  };

  const scheduleMeasure = () => {
    if (measureRaf) return;
    measureRaf = requestAnimationFrame(() => {
      measureRaf = 0;
      measure();
      callback(resolveState(window.scrollY || 0));
    });
  };

  measure();
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null;
  observer?.observe(document.body);
  window.addEventListener('resize', scheduleMeasure, { passive: true });
  document.fonts?.addEventListener('loadingdone', scheduleMeasure);

  const unsubProgress = subscribeScrollProgress(({ scrollY }) => {
    callback(resolveState(scrollY));
  });

  return () => {
    unsubProgress();
    if (measureRaf) cancelAnimationFrame(measureRaf);
    observer?.disconnect();
    window.removeEventListener('resize', scheduleMeasure);
    document.fonts?.removeEventListener('loadingdone', scheduleMeasure);
  };
}

export function pauseSmoothScroll() {
  pauseScrollHook();
}

export function resumeSmoothScroll() {
  resumeScrollHook();
}

export function setupSmoothScroll() {
  let disposed = false;
  let frame = 0;
  let lenisInstance: Lenis | undefined;
  let timerId: ReturnType<typeof setTimeout> | undefined;
  let manuallyPaused = false;

  const stopLoop = () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const startLoop = () => {
    if (frame || disposed || document.hidden || manuallyPaused || !lenisInstance) return;
    const tick = (time: number) => {
      if (disposed || document.hidden || manuallyPaused || !lenisInstance) {
        frame = 0;
        return;
      }
      lenisInstance.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    if (document.hidden) stopLoop();
    else startLoop();
  };

  const destroyLenis = () => {
    stopLoop();
    document.removeEventListener('visibilitychange', onVisibility);
    lenisInstance?.destroy();
    if (scroller === lenisInstance) {
      scroller = undefined;
      pauseScrollHook = () => {};
      resumeScrollHook = () => {};
    }
    lenisInstance = undefined;
  };

  const initLenis = () => {
    if (disposed || lenisInstance || prefersReducedMotion()) return;
    lenisModulePromise ??= import('lenis');
    lenisModulePromise.then(({ default: LenisCtor }) => {
      if (disposed || lenisInstance || prefersReducedMotion()) return;
      const lenis = new LenisCtor({
        lerp: 0.11,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false,
        respectReducedMotion: true,
      });
      lenisInstance = lenis;
      scroller = lenis;
      lenis.on('scroll', ({ scroll, limit, velocity, direction }) => {
        onLenisScrollTick?.(scroll, limit, velocity, direction);
      });
      document.addEventListener('visibilitychange', onVisibility);
      pauseScrollHook = () => {
        manuallyPaused = true;
        stopLoop();
        lenis.stop();
      };
      resumeScrollHook = () => {
        manuallyPaused = false;
        if (!prefersReducedMotion()) {
          lenis.start();
          startLoop();
        }
      };
      if (manuallyPaused) lenis.stop();
      else startLoop();
    });
  };

  const reducedMotionQuery = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  const onReducedMotionChange = (event: MediaQueryListEvent) => {
    if (event.matches) destroyLenis();
    else initLenis();
  };
  reducedMotionQuery?.addEventListener('change', onReducedMotionChange);

  const onFirstInput = () => initLenis();
  if (!prefersReducedMotion()) {
    window.addEventListener('wheel', onFirstInput, { passive: true, once: true });
    window.addEventListener('keydown', onFirstInput, { passive: true, once: true });
    timerId = setTimeout(initLenis, 280);
  }

  return () => {
    disposed = true;
    if (timerId !== undefined) clearTimeout(timerId);
    window.removeEventListener('wheel', onFirstInput);
    window.removeEventListener('keydown', onFirstInput);
    reducedMotionQuery?.removeEventListener('change', onReducedMotionChange);
    destroyLenis();
  };
}

export const scrollToSection = (id: string, keepHash = false) => (e?: React.MouseEvent) => {
  e?.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    const reduced = prefersReducedMotion();
    if (scroller && !reduced) {
      scroller.resize();
      scroller.scrollTo(el, {
        offset: getScrollOffset(el),
        duration: 0.85,
        easing: t => 1 - Math.pow(1 - t, 4),
      });
    } else {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }
  if (!keepHash && window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
};
