function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function setupMotion() {
  const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    .filter(target => !target.parentElement?.closest('[data-reveal]'));
  const pause = () => { document.documentElement.dataset.motionPaused = String(document.hidden); };
  pause();
  document.addEventListener('visibilitychange', pause);

  let observer: IntersectionObserver | undefined;
  if ('IntersectionObserver' in window && !prefersReducedMotion()) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (entry.isIntersecting && !target.classList.contains('is-revealed')) {
          target.style.setProperty('--reveal-direction', entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0) ? '-1' : '1');
          target.classList.add('is-revealed');
          observer?.unobserve(target);
        }
      }
    }, { threshold: 0, rootMargin: '-32px 0px' });
    targets.forEach(target => {
      target.classList.add('reveal-ready');
      observer?.observe(target);
    });
  } else {
    targets.forEach(target => target.classList.add('is-revealed'));
  }

  return () => {
    observer?.disconnect();
    targets.forEach(target => {
      target.classList.remove('reveal-ready');
      target.classList.remove('is-revealed');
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
