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
let wakeScroll = () => {};
let pauseScrollHook = () => {};
let resumeScrollHook = () => {};
let lenisModulePromise: Promise<typeof import('lenis')> | undefined;

const progressSubscribers = new Set<(state: ScrollProgressState) => void>();
let stopProgressMonitor: (() => void) | null = null;
let lastProgressState: ScrollProgressState = { scrollY: 0, progress: 0, velocity: 0, direction: 1 };
let latestLenisMetrics: { velocity: number; direction: number } | null = null;
let emitProgressFromLenis: ((y: number, limit: number, velocity: number, direction: number) => void) | null = null;

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function getScrollOffset(el: HTMLElement): number {
  const marginTop = parseFloat(window.getComputedStyle(el).scrollMarginTop);
  if (Number.isFinite(marginTop) && marginTop > 0) return -marginTop;
  const header = document.querySelector<HTMLElement>('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 64;
  return -(Math.round(headerHeight) + 16);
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

  const publish = (scrollY: number, limit: number, velocity: number, direction: number) => {
    const progress = limit > 0 ? Math.min(1, Math.max(0, scrollY / limit)) : 0;
    if (
      Math.abs(lastProgressState.scrollY - scrollY) < 0.25 &&
      Math.abs(lastProgressState.progress - progress) < 0.0002 &&
      Math.abs(lastProgressState.velocity - velocity) < 0.05
    ) {
      return;
    }
    lastProgressState = { scrollY, progress, velocity, direction };
    for (const fn of progressSubscribers) fn(lastProgressState);
  };

  const flush = () => {
    rafId = 0;
    const dy = pendingY - lastY;
    lastY = pendingY;
    const velocity = latestLenisMetrics?.velocity ?? dy;
    const direction = latestLenisMetrics?.direction ?? (dy < 0 ? -1 : 1);
    latestLenisMetrics = null;
    publish(pendingY, maxScroll, velocity, direction);
  };

  const schedule = () => {
    if (!rafId) rafId = requestAnimationFrame(flush);
  };

  emitProgressFromLenis = (y: number, limit: number, velocity: number, direction: number) => {
    pendingY = y;
    if (limit > 0) maxScroll = limit;
    latestLenisMetrics = { velocity, direction };
    schedule();
  };

  const onScroll = () => {
    pendingY = window.scrollY || 0;
    if (maxScroll <= 1) updateBounds();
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
  publish(window.scrollY || 0, maxScroll, 0, 1);

  return () => {
    emitProgressFromLenis = null;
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
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el) observer?.observe(el);
  }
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
  let rafId = 0;
  let idleId: number | undefined;
  let timerId: ReturnType<typeof setTimeout> | undefined;
  let manuallyPaused = false;

  const tick = (time: number) => {
    frame = 0;
    if (disposed || document.hidden || manuallyPaused || !lenisInstance) return;
    lenisInstance.raf(time);
    if (lenisInstance.isScrolling === 'smooth') frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (!disposed && !document.hidden && !manuallyPaused && !frame && lenisInstance) {
      // Reset the clock after idle so a new wheel gesture does not jump to its destination.
      lenisInstance.raf(performance.now());
      frame = requestAnimationFrame(tick);
    }
  };

  const visibility = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (lenisInstance) lenisInstance.scrollTo(lenisInstance.actualScroll, { immediate: true });
  };

  const interrupt = (event: KeyboardEvent) => {
    if (lenisInstance && ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
      lenisInstance.scrollTo(lenisInstance.actualScroll, { immediate: true });
    }
  };

  const destroyLenis = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('keydown', interrupt);
    lenisInstance?.destroy();
    if (scroller === lenisInstance) {
      scroller = undefined;
      wakeScroll = () => {};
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
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.1,
        autoRaf: false,
        respectReducedMotion: true,
      });
      lenisInstance = lenis;
      scroller = lenis;
      lenis.on('virtual-scroll', wake);
      lenis.on('scroll', ({ scroll, limit, velocity, direction }) => {
        emitProgressFromLenis?.(scroll, limit, velocity, direction);
      });
      document.addEventListener('visibilitychange', visibility);
      window.addEventListener('keydown', interrupt);
      wakeScroll = wake;
      pauseScrollHook = () => {
        manuallyPaused = true;
        cancelAnimationFrame(frame);
        frame = 0;
        lenis.stop();
      };
      resumeScrollHook = () => {
        manuallyPaused = false;
        if (!prefersReducedMotion()) lenis.start();
      };
      if (manuallyPaused) lenis.stop();
    });
  };

  const reducedMotionQuery = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  const onReducedMotionChange = (event: MediaQueryListEvent) => {
    if (event.matches) {
      destroyLenis();
    } else {
      initLenis();
    }
  };
  reducedMotionQuery?.addEventListener('change', onReducedMotionChange);

  const onFirstInput = () => initLenis();
  if (!prefersReducedMotion()) {
    window.addEventListener('wheel', onFirstInput, { passive: true, once: true });
    window.addEventListener('pointerdown', onFirstInput, { passive: true, once: true });

    // Defer Lenis construction past first paint to avoid synchronous mount reflow on mobile.
    rafId = requestAnimationFrame(() => {
      if (disposed || prefersReducedMotion()) return;
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(() => initLenis(), { timeout: 500 });
      } else {
        timerId = setTimeout(initLenis, 50);
      }
    });
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    if (idleId !== undefined && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
    if (timerId !== undefined) clearTimeout(timerId);
    window.removeEventListener('wheel', onFirstInput);
    window.removeEventListener('pointerdown', onFirstInput);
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
      scroller.scrollTo(el, { offset: getScrollOffset(el) });
      wakeScroll();
    } else {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }
  if (!keepHash && window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
};
