import type React from 'react';
import type Lenis from 'lenis';

let scroller: Lenis | undefined;
let wakeScroll = () => {};
let pauseScrollHook = () => {};
let resumeScrollHook = () => {};
let lenisModulePromise: Promise<typeof import('lenis')> | undefined;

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
        lerp: 0.12,
        autoRaf: false,
        respectReducedMotion: true,
      });
      lenisInstance = lenis;
      scroller = lenis;
      lenis.on('virtual-scroll', wake);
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
        idleId = window.requestIdleCallback(() => initLenis(), { timeout: 600 });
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
