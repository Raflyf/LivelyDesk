function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function supportsFineHover(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches);
}

export function setupMotion() {
  const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    .filter(target => !target.parentElement?.closest('[data-reveal]'));
  const pause = () => { document.documentElement.dataset.motionPaused = String(document.hidden); };
  pause();
  document.addEventListener('visibilitychange', pause);

  const settleTimers = new WeakMap<HTMLElement, number>();
  const clearSettle = (el: HTMLElement) => {
    const timer = settleTimers.get(el);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      settleTimers.delete(el);
    }
  };

  let enterObserver: IntersectionObserver | undefined;
  let resetObserver: IntersectionObserver | undefined;
  const reduced = prefersReducedMotion();

  if ('IntersectionObserver' in window && !reduced) {
    enterObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        if (!target.classList.contains('is-revealed')) {
          const fromTop = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
          target.style.setProperty('--reveal-direction', fromTop ? '-1' : '1');
          target.classList.remove('reveal-settled');
          target.classList.add('is-revealed');
          clearSettle(target);
          const delayMs = parseFloat(getComputedStyle(target).getPropertyValue('--reveal-delay')) || 0;
          settleTimers.set(target, window.setTimeout(() => {
            if (target.isConnected && target.classList.contains('is-revealed')) {
              target.classList.add('reveal-settled');
            }
          }, 820 + delayMs));
        }
      }
    }, { threshold: [0, 0.04], rootMargin: '0px 0px -36px 0px' });

    resetObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (target.closest('footer') || target.hasAttribute('data-reveal-once')) continue;
        if (!entry.isIntersecting && entry.intersectionRatio <= 0 && target.classList.contains('is-revealed')) {
          clearSettle(target);
          target.classList.remove('is-revealed', 'reveal-settled');
          target.style.setProperty('--reveal-direction', entry.boundingClientRect.top < 0 ? '-1' : '1');
        }
      }
    }, { threshold: 0, rootMargin: '180px 0px 180px 0px' });

    targets.forEach(target => {
      target.classList.add('reveal-ready');
      enterObserver?.observe(target);
      resetObserver?.observe(target);
    });
  } else {
    targets.forEach(target => target.classList.add('is-revealed', 'reveal-settled'));
  }

  // Delegated interactive pointer sheen & delicate 3D micro-tilt on [data-spotlight] surfaces
  let activeSpotEl: HTMLElement | null = null;
  let spotRaf = 0;
  let nextSpotX = 50;
  let nextSpotY = 50;
  let nextTiltX = 0;
  let nextTiltY = 0;

  const flushSpot = () => {
    spotRaf = 0;
    if (!activeSpotEl || !activeSpotEl.isConnected) return;
    activeSpotEl.style.setProperty('--spot-x', `${nextSpotX.toFixed(1)}%`);
    activeSpotEl.style.setProperty('--spot-y', `${nextSpotY.toFixed(1)}%`);
    activeSpotEl.style.setProperty('--tilt-rx', `${nextTiltX.toFixed(2)}deg`);
    activeSpotEl.style.setProperty('--tilt-ry', `${nextTiltY.toFixed(2)}deg`);
  };

  const resetSpot = (el: HTMLElement | null) => {
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.removeProperty('--tilt-rx');
    el.style.removeProperty('--tilt-ry');
  };

  const onPointerMove = (event: PointerEvent) => {
    if (reduced || event.pointerType !== 'mouse' || !supportsFineHover()) return;
    const hit = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-spotlight]') : null;
    if (activeSpotEl && activeSpotEl !== hit) resetSpot(activeSpotEl);
    activeSpotEl = hit;
    if (!hit) return;

    const rect = hit.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const relX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const relY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    nextSpotX = relX * 100;
    nextSpotY = relY * 100;

    if (hit.dataset.spotlight === 'tilt') {
      nextTiltY = (relX - 0.5) * 4.5;
      nextTiltX = (0.5 - relY) * 4.5;
      hit.classList.add('is-tilting');
    } else {
      nextTiltX = 0;
      nextTiltY = 0;
    }

    if (!spotRaf) spotRaf = requestAnimationFrame(flushSpot);
  };

  const onPointerLeaveWindow = () => {
    if (spotRaf) {
      cancelAnimationFrame(spotRaf);
      spotRaf = 0;
    }
    resetSpot(activeSpotEl);
    activeSpotEl = null;
  };

  if (!reduced && supportsFineHover()) {
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeaveWindow, { passive: true });
  }

  return () => {
    enterObserver?.disconnect();
    resetObserver?.disconnect();
    if (spotRaf) cancelAnimationFrame(spotRaf);
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerleave', onPointerLeaveWindow);
    resetSpot(activeSpotEl);
    targets.forEach(target => {
      clearSettle(target);
      target.classList.remove('reveal-ready', 'is-revealed', 'reveal-settled');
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
