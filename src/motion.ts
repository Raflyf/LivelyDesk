function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function supportsFineHover(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches);
}

/**
 * Dual-Observer Hysteresis Bidirectional Reveal + Single-rAF Pointer FX Engine
 * - Automatically staggers siblings inside .motion-sequence containers.
 * - Never hides sections with opacity: 0 on reset; settles with transitionend -> .reveal-settled
 *   so resting elements drop GPU layer overhead completely.
 * - Coalesces pointermove to a single rAF frame and caches element bounds to avoid layout thrash.
 */
export function setupMotion() {
  const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    .filter(target => !target.parentElement?.closest('[data-reveal]'));

  // Assign automatic stagger delays for direct children of .motion-sequence
  const sequences = document.querySelectorAll<HTMLElement>('.motion-sequence');
  sequences.forEach(seq => {
    let idx = 0;
    for (const child of seq.children) {
      if (child instanceof HTMLElement && child.hasAttribute('data-reveal')) {
        if (!child.style.getPropertyValue('--reveal-delay')) {
          child.style.setProperty('--reveal-delay', `${Math.min(idx * 65, 325)}ms`);
        }
        idx += 1;
      }
    }
  });

  let reduced = prefersReducedMotion();
  const settleTimers = new WeakMap<HTMLElement, { timer: number; onDone: (e: TransitionEvent) => void }>();
  const pendingWrites = new Map<HTMLElement, { reveal: boolean; fromTop: boolean }>();
  let flushRaf = 0;
  let pointerRaf = 0;

  const clearSettle = (el: HTMLElement) => {
    const prev = settleTimers.get(el);
    if (!prev) return;
    if (prev.timer) window.clearTimeout(prev.timer);
    el.removeEventListener('transitionend', prev.onDone);
    settleTimers.delete(el);
  };

  const markSettledOnFinish = (el: HTMLElement) => {
    if (el.classList.contains('reveal-settled')) return;
    clearSettle(el);
    const onDone = (event: TransitionEvent) => {
      if (event.target !== el) return;
      clearSettle(el);
      if (el.classList.contains('is-revealed')) el.classList.add('reveal-settled');
    };
    el.addEventListener('transitionend', onDone);
    const timer = window.setTimeout(() => {
      if (!el.isConnected) return;
      clearSettle(el);
      if (el.classList.contains('is-revealed')) el.classList.add('reveal-settled');
    }, 850);
    settleTimers.set(el, { timer, onDone });
  };

  const flushWrites = () => {
    flushRaf = 0;
    if (document.hidden) return;
    pendingWrites.forEach(({ reveal, fromTop }, el) => {
      if (!el.isConnected) return;
      if (reveal) {
        if (!el.classList.contains('is-revealed')) {
          el.classList.remove('reveal-settled');
          el.classList.add('is-revealed');
          markSettledOnFinish(el);
        }
      } else {
        clearSettle(el);
        el.classList.remove('is-revealed', 'reveal-settled');
        el.classList.toggle('reveal-from-top', fromTop);
      }
    });
    pendingWrites.clear();
  };

  const scheduleWrite = (el: HTMLElement, state: { reveal: boolean; fromTop: boolean }) => {
    pendingWrites.set(el, state);
    if (!flushRaf && !document.hidden) flushRaf = requestAnimationFrame(flushWrites);
  };

  let enterObserver: IntersectionObserver | undefined;
  let resetObserver: IntersectionObserver | undefined;

  const startObservers = () => {
    if (!('IntersectionObserver' in window) || reduced) {
      targets.forEach(target => {
        clearSettle(target);
        target.classList.remove('reveal-from-top');
        target.classList.add('is-revealed', 'reveal-settled');
      });
      return;
    }
    enterObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.intersectionRatio <= 0) continue;
        const target = entry.target as HTMLElement;
        const vh = entry.rootBounds ? entry.rootBounds.height : 800;
        const visiblePx = entry.intersectionRect ? entry.intersectionRect.height : 0;
        if (
          target.closest('footer') ||
          entry.intersectionRatio >= 0.04 ||
          visiblePx >= 24 ||
          entry.boundingClientRect.height > vh * 0.42
        ) {
          scheduleWrite(target, { reveal: true, fromTop: false });
        }
      }
    }, { threshold: [0, 0.04, 0.12], rootMargin: '0px 0px -32px 0px' });

    resetObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (target.closest('footer') || target.hasAttribute('data-reveal-once')) continue;
        if (!entry.isIntersecting && entry.intersectionRatio <= 0) {
          scheduleWrite(target, { reveal: false, fromTop: entry.boundingClientRect.top < 0 });
        }
      }
    }, { threshold: 0, rootMargin: '180px 0px 180px 0px' });

    targets.forEach(target => {
      target.classList.add('reveal-ready');
      enterObserver?.observe(target);
      resetObserver?.observe(target);
    });
  };

  const stopObservers = () => {
    enterObserver?.disconnect();
    resetObserver?.disconnect();
    enterObserver = undefined;
    resetObserver = undefined;
  };

  // Coalesced single-rAF interactive spotlight, subtle 3D tilt, and magnetic CTA pull
  // with cached bounding rects invalidated on scroll/resize to prevent layout thrash.
  let tiltedEl: HTMLElement | null = null;
  let magnetEl: HTMLElement | null = null;
  let pendingPointer: { x: number; y: number; target: Element | null } | null = null;
  let rectCache = new WeakMap<HTMLElement, DOMRect>();

  const invalidateRects = () => {
    rectCache = new WeakMap<HTMLElement, DOMRect>();
  };

  const getCachedRect = (el: HTMLElement): DOMRect => {
    let rect = rectCache.get(el);
    if (!rect) {
      rect = el.getBoundingClientRect();
      rectCache.set(el, rect);
    }
    return rect;
  };

  const resetTilt = () => {
    if (tiltedEl) {
      tiltedEl.style.transform = '';
      tiltedEl = null;
    }
  };

  const resetMagnet = () => {
    if (magnetEl) {
      magnetEl.style.transform = '';
      magnetEl = null;
    }
  };

  const flushPointer = () => {
    pointerRaf = 0;
    const sample = pendingPointer;
    pendingPointer = null;
    if (!sample || !sample.target || document.hidden || reduced) return;
    const { x, y, target } = sample;

    const spot = target.closest<HTMLElement>('[data-spotlight]');
    if (spot) {
      const sr = getCachedRect(spot);
      if (sr.width > 0 && sr.height > 0) {
        spot.style.setProperty('--mx', `${(x - sr.left).toFixed(1)}px`);
        spot.style.setProperty('--my', `${(y - sr.top).toFixed(1)}px`);
      }
    }

    const tiltCard = target.closest<HTMLElement>('[data-tilt="true"]');
    if (tiltCard) {
      if (tiltedEl && tiltedEl !== tiltCard) resetTilt();
      const tr = getCachedRect(tiltCard);
      const px = (x - tr.left) / Math.max(1, tr.width) - 0.5;
      const py = (y - tr.top) / Math.max(1, tr.height) - 0.5;
      tiltCard.style.transform = `perspective(1100px) rotateX(${(-py * 2.8).toFixed(2)}deg) rotateY(${(px * 3.2).toFixed(2)}deg) translate3d(0, -2px, 0)`;
      tiltedEl = tiltCard;
    } else {
      resetTilt();
    }

    const mag = target.closest<HTMLElement>('[data-magnetic="true"]');
    if (mag) {
      if (magnetEl && magnetEl !== mag) resetMagnet();
      const mr = getCachedRect(mag);
      const dx = x - (mr.left + mr.width / 2);
      const dy = y - (mr.top + mr.height / 2);
      magnetEl = mag;
      mag.style.transform = `translate3d(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.18).toFixed(1)}px, 0)`;
    } else {
      resetMagnet();
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || reduced || document.hidden) return;
    pendingPointer = {
      x: e.clientX,
      y: e.clientY,
      target: e.target instanceof Element ? e.target : null,
    };
    if (!pointerRaf) pointerRaf = requestAnimationFrame(flushPointer);
  };

  const onPointerOut = (e: PointerEvent) => {
    const related = e.relatedTarget instanceof Element ? e.relatedTarget : null;
    if (tiltedEl && !(related && tiltedEl.contains(related))) resetTilt();
    if (magnetEl && !(related && magnetEl.contains(related))) resetMagnet();
  };

  let pointerActive = false;
  const enablePointerFx = () => {
    if (pointerActive || reduced || !supportsFineHover()) return;
    pointerActive = true;
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('scroll', invalidateRects, { passive: true });
    window.addEventListener('resize', invalidateRects, { passive: true });
  };

  const disablePointerFx = () => {
    if (!pointerActive) return;
    pointerActive = false;
    if (pointerRaf) {
      cancelAnimationFrame(pointerRaf);
      pointerRaf = 0;
    }
    pendingPointer = null;
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerout', onPointerOut);
    window.removeEventListener('scroll', invalidateRects);
    window.removeEventListener('resize', invalidateRects);
    resetTilt();
    resetMagnet();
  };

  const pause = () => {
    document.documentElement.dataset.motionPaused = String(document.hidden);
    if (document.hidden) {
      if (flushRaf) { cancelAnimationFrame(flushRaf); flushRaf = 0; }
      if (pointerRaf) { cancelAnimationFrame(pointerRaf); pointerRaf = 0; }
      pendingPointer = null;
    } else if (pendingWrites.size > 0 && !flushRaf) {
      flushRaf = requestAnimationFrame(flushWrites);
    }
  };
  pause();
  document.addEventListener('visibilitychange', pause);

  const reducedMotionQuery = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  const onReducedMotionChange = (event: MediaQueryListEvent) => {
    reduced = event.matches;
    stopObservers();
    if (reduced) {
      disablePointerFx();
      targets.forEach(target => {
        clearSettle(target);
        target.classList.remove('reveal-from-top');
        target.classList.add('is-revealed', 'reveal-settled');
      });
    } else {
      startObservers();
      enablePointerFx();
    }
  };
  reducedMotionQuery?.addEventListener('change', onReducedMotionChange);

  startObservers();
  enablePointerFx();

  return () => {
    stopObservers();
    disablePointerFx();
    if (flushRaf) cancelAnimationFrame(flushRaf);
    reducedMotionQuery?.removeEventListener('change', onReducedMotionChange);
    pendingWrites.clear();
    targets.forEach(target => {
      clearSettle(target);
      target.classList.remove('reveal-ready', 'is-revealed', 'reveal-settled', 'reveal-from-top');
    });
    document.removeEventListener('visibilitychange', pause);
    delete document.documentElement.dataset.motionPaused;
  };
}

export function setupVideoVisibility(video: HTMLVideoElement) {
  let visible = !('IntersectionObserver' in window);
  let focused = document.hasFocus();
  let eligible = false;
  let manuallyPaused = false;
  const sync = () => {
    eligible = visible && focused && !document.hidden && !video.hidden;
    if (!eligible) video.pause();
    else if (!manuallyPaused && !prefersReducedMotion() && video.paused) {
      video.play().catch(error => {
        if (error.name !== 'AbortError') console.warn('Demo autoplay unavailable; use the video controls.', error);
      });
    }
  };
  const onPause = () => { if (eligible && video.paused) manuallyPaused = true; };
  const onPlay = () => { manuallyPaused = false; if (!eligible) video.pause(); };
  const onFocus = () => { focused = true; sync(); };
  const onBlur = () => { focused = false; sync(); };
  const reducedMotionQuery = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  const onReducedMotionChange = (event: MediaQueryListEvent) => {
    if (event.matches) video.pause();
    else sync();
  };
  video.addEventListener('pause', onPause);
  video.addEventListener('play', onPlay);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('focus', onFocus);
  window.addEventListener('blur', onBlur);
  reducedMotionQuery?.addEventListener('change', onReducedMotionChange);
  let observer: IntersectionObserver | undefined;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      sync();
    }, { threshold: [0, 0.25] });
    observer.observe(video);
  }
  let attrObserver: MutationObserver | undefined;
  if (typeof MutationObserver !== 'undefined' && typeof Node !== 'undefined' && video instanceof Node) {
    attrObserver = new MutationObserver(sync);
    attrObserver.observe(video, { attributes: true, attributeFilter: ['hidden'] });
  }
  sync();
  return () => {
    observer?.disconnect();
    attrObserver?.disconnect();
    document.removeEventListener('visibilitychange', sync);
    window.removeEventListener('focus', onFocus);
    window.removeEventListener('blur', onBlur);
    reducedMotionQuery?.removeEventListener('change', onReducedMotionChange);
    video.removeEventListener('pause', onPause);
    video.removeEventListener('play', onPlay);
    video.pause();
  };
}
