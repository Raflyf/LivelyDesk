import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Play, Pause, Volume2, Layers, Cpu, ArrowRight, Disc3 } from 'lucide-react';
import type { Language, Translation } from '../types/content';
import type { SimulatorTabKey } from '../types/schema';

type WallpaperScene = 'obsidian' | 'horizon' | 'paused';
type TaskbarStyle = 'clear' | 'acrylic' | 'solid';
type AudioSourceMode = 'wasapi' | 'spotify';

interface LiveDesktopStageProps {
  t: Translation;
  lang: Language;
  onInspectTab: (tab: SimulatorTabKey) => void;
}

const EQ_DELAYS_MS = [0, 140, 290, 80, 210, 350, 120, 260, 40, 190, 310, 95];
const EQ_HEIGHTS = [46, 78, 62, 92, 54, 84, 70, 96, 58, 82, 66, 48];

export const LiveDesktopStage: React.FC<LiveDesktopStageProps> = ({ t, lang, onInspectTab }) => {
  const isId = lang === 'id';
  const stageRef = useRef<HTMLDivElement>(null);

  const [scene, setScene] = useState<WallpaperScene>('obsidian');
  const [taskbarMode, setTaskbarMode] = useState<TaskbarStyle>('clear');
  const [audioSource, setAudioSource] = useState<AudioSourceMode>('wasapi');
  const [audioPlaying, setAudioPlaying] = useState<boolean>(true);
  const [inView, setInView] = useState<boolean>(true);
  const [clockText, setClockText] = useState<{ day: string; time: string }>({
    day: isId ? 'DESKTOP LIVE' : 'DESKTOP LIVE',
    time: '14:50',
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      entries => {
        setInView(entries.some(e => e.isIntersecting));
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const dayFmt = new Intl.DateTimeFormat(isId ? 'id-ID' : 'en-US', { weekday: 'long' });
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setClockText({
        day: dayFmt.format(now).toUpperCase(),
        time: `${hh}:${mm}`,
      });
    };

    updateClock();
    if (!inView) return undefined;
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, [inView, isId]);

  const effectiveEqPlaying =
    audioPlaying &&
    inView &&
    scene !== 'paused' &&
    !(typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const wallpaperRam = scene === 'paused' ? '2.1 MB · 0% GPU' : scene === 'horizon' ? '35.4 MB · 1.8% CPU' : '24.3 MB · D3D11VA';
  const taskbarClass =
    taskbarMode === 'clear'
      ? 'bg-transparent border-t border-[#F3EEE3]/15'
      : taskbarMode === 'acrylic'
        ? 'bg-[#111111]/68 backdrop-blur-sm border-t border-[#F3EEE3]/20'
        : 'bg-[#111111]/95 border-t border-[#F3EEE3]/25';

  const activeShowcaseTarget: { tab: SimulatorTabKey; label: string } =
    taskbarMode === 'clear' && scene === 'obsidian' && audioPlaying
      ? { tab: 'desktop', label: isId ? 'Buka Rekaman Desktop Live' : 'Open Live Desktop Capture' }
      : taskbarMode !== 'clear'
        ? { tab: 'taskbar', label: isId ? 'Inspeksi TransparentBar' : 'Inspect TransparentBar' }
        : { tab: 'ferric', label: isId ? 'Inspeksi Ferric Audio' : 'Inspect Ferric Audio' };

  return (
    <div
      ref={stageRef}
      data-spotlight
      className="motion-card rounded-3xl border border-fg/15 bg-surface p-3.5 sm:p-4 shadow-sm"
    >
      {/* Simulated Windows Studio Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-fg/10">
        <div className="flex items-center gap-2 min-w-0">
          <Monitor className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fg/80 truncate">
            {isId ? 'Simulasi Desktop LivelyDesk' : 'Live Desk Environment'}
          </span>
        </div>

        {/* WallpaperLive State Switcher */}
        <div
          role="group"
          aria-label={isId ? 'Mode latar WallpaperLive' : 'WallpaperLive scene preset'}
          className="flex flex-wrap items-center gap-1"
        >
          {([
            { id: 'obsidian', label: isId ? 'Aktif 4K' : '4K Active' },
            { id: 'horizon', label: isId ? 'Senja' : 'Horizon' },
            { id: 'paused', label: isId ? 'Otomatis Jeda' : 'Auto-Pause' },
          ] as const).map(item => {
            const active = scene === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setScene(item.id)}
                className={`min-h-8 pointer-coarse:min-h-11 px-2.5 py-1 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-burnt text-ink font-bold'
                    : 'bg-fg/5 text-fg/75 hover:bg-fg/10 hover:text-fg'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulated Interactive Windows Screen (always high-contrast cream-on-obsidian scene) */}
      <div
        data-scene={scene}
        className="desktop-scene-canvas relative rounded-2xl border border-[#F3EEE3]/15 overflow-hidden text-[#F3EEE3] flex flex-col justify-between min-h-[300px] sm:min-h-[320px]"
      >
        {/* Top Desktop Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111]/75 border border-[#F3EEE3]/15 px-2.5 py-1 font-mono text-[11px] text-[#F3EEE3]/90">
            <Cpu className="w-3 h-3 text-[#D9541E]" aria-hidden="true" />
            <span className="tabular-nums">{wallpaperRam}</span>
          </span>
          <span className="rounded-full bg-[#111111]/75 border border-[#F3EEE3]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F3EEE3]/75">
            {scene === 'paused'
              ? (isId ? 'Oklusi Terdeteksi · Jeda' : 'Occlusion Pause')
              : 'D3D11VA · libmpv'}
          </span>
        </div>

        {/* Center Day Clock Widget + Floating Ferric Hi-Fi Dock */}
        <div className="px-4 py-4 grid grid-cols-1 gap-3.5 items-center">
          {/* WallpaperLive Day Clock Preview */}
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#D9541E] font-bold">
                {clockText.day}
              </p>
              <p className="font-display text-4xl sm:text-[2.6rem] font-extrabold tracking-tight leading-none text-[#F3EEE3] tabular-nums mt-0.5">
                {clockText.time}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onInspectTab('library')}
              className="min-h-8 pointer-coarse:min-h-11 rounded-xl border border-[#F3EEE3]/15 bg-[#111111]/70 hover:border-[#D9541E] px-2.5 py-1 font-mono text-[10px] text-[#F3EEE3]/85 transition-colors cursor-pointer"
            >
              {isId ? 'Pustaka 3x3 ->' : '3x3 Library ->'}
            </button>
          </div>

          {/* Floating Ferric Audio & Sync Control Widget */}
          <div className="rounded-xl border border-[#F3EEE3]/15 bg-[#111111]/82 p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setAudioPlaying(p => !p)}
                aria-pressed={audioPlaying}
                aria-label={audioPlaying ? (isId ? 'Jeda simulasi audio' : 'Pause audio preview') : (isId ? 'Putar simulasi audio' : 'Play audio preview')}
                className="h-9 w-9 pointer-coarse:min-h-11 pointer-coarse:min-w-11 shrink-0 rounded-full bg-[#D9541E] hover:bg-[#e36532] text-[#111111] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                {audioPlaying ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />}
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Disc3 className="w-3.5 h-3.5 text-[#D9541E] shrink-0" aria-hidden="true" />
                  <span className="font-display text-xs sm:text-sm font-bold text-[#F3EEE3] truncate">
                    {audioSource === 'wasapi' ? 'Ferric · 24-Bit FLAC' : 'Ferric · Spotify Sync'}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-[#F3EEE3]/70 truncate">
                  {audioSource === 'wasapi'
                    ? (isId ? '6.0 MB idle · WASAPI & Oboe 64-bit' : '6.0 MB idle · WASAPI & 64-bit Oboe')
                    : (isId ? 'Desktop & Android AGSL tersinkron' : 'Synced across Win11 & Android AGSL')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              {/* Live Equalizer Visualizer */}
              <div
                data-eq-playing={effectiveEqPlaying}
                aria-hidden="true"
                className="flex items-end gap-0.5 h-6 px-1"
              >
                {EQ_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className="eq-bar w-[2.5px] rounded-full bg-[#D9541E]"
                    style={{
                      height: `${Math.round((h / 100) * 22)}px`,
                      '--eq-delay': `${EQ_DELAYS_MS[i]}ms`,
                    } as React.CSSProperties}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setAudioSource(s => (s === 'wasapi' ? 'spotify' : 'wasapi'))}
                className="min-h-8 pointer-coarse:min-h-11 rounded-lg border border-[#F3EEE3]/15 bg-[#F3EEE3]/10 hover:bg-[#F3EEE3]/15 px-2 py-1 font-mono text-[10px] text-[#F3EEE3] transition-colors cursor-pointer"
              >
                {audioSource === 'wasapi' ? 'WASAPI' : 'Spotify'}
              </button>
            </div>
          </div>
        </div>

        {/* Interactive TransparentBar Miniature Windows 11 Taskbar */}
        <div className={`px-3.5 py-2 transition-colors ${taskbarClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#D9541E] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[10px] font-bold text-[#F3EEE3]/90">
                TransparentBar
              </span>
              <span className="hidden sm:inline font-mono text-[10px] text-[#F3EEE3]/65 tabular-nums">
                · 0.2 MB Host
              </span>
            </div>

            <div
              role="group"
              aria-label={isId ? 'Mode transparansi taskbar' : 'Taskbar transparency style'}
              className="flex items-center gap-1"
            >
              {([
                { id: 'clear', label: isId ? 'Bening' : 'Clear' },
                { id: 'acrylic', label: 'Acrylic' },
                { id: 'solid', label: isId ? 'Pekat' : 'Opaque' },
              ] as const).map(mode => {
                const active = taskbarMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTaskbarMode(mode.id)}
                    className={`min-h-7 pointer-coarse:min-h-11 px-2 py-0.5 rounded font-mono text-[10px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D9541E] text-[#111111] font-bold'
                        : 'text-[#F3EEE3]/75 hover:text-[#F3EEE3] hover:bg-[#F3EEE3]/10'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Link into Live Captures Workbench */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg/70">
          <Volume2 className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
          <span>{t.hero.metaInfo}</span>
        </span>
        <button
          type="button"
          onClick={() => onInspectTab(activeShowcaseTarget.tab)}
          className="min-h-9 pointer-coarse:min-h-11 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-accent-text hover:underline underline-offset-4 cursor-pointer"
        >
          <span>{activeShowcaseTarget.label}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
