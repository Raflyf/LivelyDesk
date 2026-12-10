import React, { useEffect, useRef } from 'react';
import type { Language } from '../types/content';
import { subscribeScrollProgress } from '../utils/scroll';

const BAND_TERMS_EN = [
  'Native Rust',
  'Win32 & Direct3D 11',
  'libmpv 4K Cache',
  '0.2 MB Host',
  '64-Bit Sinc Oboe',
  'AGSL Liquid Glass',
  'Spotify Sync',
  'Zero Electron',
  'SHA-256 Verified',
];

const BAND_TERMS_ID = [
  'Native Rust',
  'Win32 & Direct3D 11',
  'Cache 4K libmpv',
  'Host 0.2 MB',
  'Oboe Sinc 64-Bit',
  'AGSL Liquid Glass',
  'Sinkronisasi Spotify',
  'Tanpa Electron',
  'Terverifikasi SHA-256',
];

/**
 * Scroll-velocity-reactive angled terracotta editorial band (ported from RaflyfPorto).
 * Pauses completely offscreen, on document.hidden, and under prefers-reduced-motion.
 */
export const TechMarquee: React.FC<{ lang: Language }> = ({ lang }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const terms = lang === 'id' ? BAND_TERMS_ID : BAND_TERMS_EN;

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rafId = 0;
    let offset = 0;
    let velocity = 0.52;
    let direction = 1;
    let hovered = false;
    let inView = typeof IntersectionObserver === 'undefined';
    let lastScrollY = window.scrollY || 0;

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (document.hidden || !inView) {
        rafId = 0;
        return;
      }
      const halfWidth = Math.max(1, track.scrollWidth / 2);
      const baseSpeed = hovered ? 0.12 : 0.52;
      velocity += (baseSpeed - velocity) * 0.08;
      offset = (offset + velocity * direction + halfWidth) % halfWidth;
      track.style.transform = `translate3d(${(-offset).toFixed(2)}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId && inView && !document.hidden) rafId = requestAnimationFrame(tick);
    };

    const unsubScroll = subscribeScrollProgress(({ scrollY }) => {
      const deltaY = scrollY - lastScrollY;
      lastScrollY = scrollY;
      if (inView && Math.abs(deltaY) > 0.5) {
        direction = deltaY >= 0 ? 1 : -1;
        velocity = Math.min(5.8, Math.max(velocity, Math.abs(deltaY) * 0.22));
      }
    });

    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          entries => {
            inView = entries.some(e => e.isIntersecting);
            if (inView) start();
            else stop();
          },
          { threshold: 0.01 },
        )
      : null;
    io?.observe(wrap);

    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    wrap.addEventListener('pointerenter', onEnter, { passive: true });
    wrap.addEventListener('pointerleave', onLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      unsubScroll();
      io?.disconnect();
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      track.style.transform = '';
    };
  }, []);

  return (
    <div ref={wrapRef} className="editorial-marquee-wrap select-none" aria-hidden="true">
      <div className="editorial-marquee-band">
        <div ref={trackRef} className="editorial-marquee-track">
          {[0, 1].map(copy => (
            <ul key={copy} className="editorial-marquee-list">
              {terms.map(term => (
                <li key={`${copy}-${term}`}>{term}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
};
