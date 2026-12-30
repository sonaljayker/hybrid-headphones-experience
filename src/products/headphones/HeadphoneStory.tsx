import React from 'react';
import { ChevronDown, Move3d } from 'lucide-react';
import type { TimelineState } from '../../engine/core/HybridAnimationController';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';
import { HEADPHONE_SCENE_RANGES } from './headphone.config';

interface HeadphoneStoryProps {
  timeline: TimelineState;
  studioTheme: StudioTheme;
  onJumpToScene: (progress: number) => void;
  onEnterStudio: () => void;
}

const SCENE_COPY: Record<
  string,
  {
    eyebrow: string;
    title: string;
    body: string;
    align: 'center' | 'left' | 'right';
    chips?: string[];
  }
> = {
  hero: {
    eyebrow: 'HELIOS · HELIOS ONE',
    title: 'Sound. Without limits.',
    body: 'Meet HELIOS ONE. Designed to bring you closer to every detail in our interactive 3D studio.',
    align: 'center',
  },
  'rotation-360': {
    eyebrow: 'SCENE 02 · 360° EXPLORATION',
    title: 'Every angle, engineered.',
    body: 'Scroll smoothly to orbit the silhouette from front to rear, revealing seamless yoke articulation and brushed metal chamfers.',
    align: 'left',
    chips: ['Front Profile', 'Side Yoke', 'Rear Acoustic Shell'],
  },
  'ear-cushions': {
    eyebrow: 'SCENE 03 · EAR CUSHION TECHNOLOGY',
    title: 'Acoustic seal meets weightless comfort.',
    body: 'Viscoelastic cushions wrapped in breathable knit textile conform gently around the ear to isolate studio audio.',
    align: 'right',
    chips: ['Viscoelastic Foam', 'Knit Textile', 'Passive Acoustic Seal'],
  },
  headband: {
    eyebrow: 'SCENE 04 · HEADBAND ENGINEERING',
    title: 'Balanced tension. Zero pressure.',
    body: 'A flexible stainless arch pairs with a tensioned canopy and stepless telescoping arms for effortless all-day fit.',
    align: 'left',
    chips: ['Stainless Arch', 'Knit Canopy', 'Stepless Arms'],
  },
  exploded: {
    eyebrow: 'SCENE 05 · EXPLODED VIEW',
    title: 'Inside the acoustic architecture.',
    body: 'Outer shells, sealed chambers, cushions, and illustrative driver modules separate cleanly along their assembly axes.',
    align: 'left',
    chips: ['12 Named Meshes', 'Preserved Transforms', 'Interactive Labels'],
  },
  reassembly: {
    eyebrow: 'SCENE 06 · REASSEMBLY',
    title: 'Precision returns to form.',
    body: 'Every component glides back into alignment as lighting and camera pull out toward the interactive studio.',
    align: 'center',
  },
  'interactive-studio': {
    eyebrow: 'SCENE 07 · INTERACTIVE 3D STUDIO',
    title: 'Your studio. Your finish.',
    body: 'Drag to orbit, pinch or scroll to zoom, customize materials, and click any component to inspect.',
    align: 'left',
  },
};

export const HeadphoneStory: React.FC<HeadphoneStoryProps> = ({
  timeline,
  studioTheme,
  onJumpToScene,
  onEnterStudio,
}) => {
  const copy = SCENE_COPY[timeline.activeSceneId] ?? SCENE_COPY.hero;
  const isHero = timeline.activeSceneId === 'hero';
  const isInteractive = timeline.mode === 'interactive';
  const isLight = studioTheme === 'light';

  const alignClasses =
    copy.align === 'center'
      ? 'items-center text-center mx-auto max-w-2xl'
      : copy.align === 'right'
        ? 'items-end text-right ml-auto max-w-md'
        : 'items-start text-left mr-auto max-w-md';

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-[96px] z-40 h-[2px] ${
          isLight ? 'bg-black/5' : 'bg-white/5'
        }`}
      >
        <div
          className="h-full bg-[#0066cc] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(timeline.progress * 100)}%` }}
        />
      </div>

      {/* Left vertical 7-scene timeline rail (Desktop) */}
      <nav
        aria-label="Scene timeline"
        className="pointer-events-auto fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
      >
        {HEADPHONE_SCENE_RANGES.map((scene) => {
          const active = timeline.activeSceneId === scene.id;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onJumpToScene(scene.start + 0.01)}
              className={`group flex items-center gap-2.5 rounded-full px-2.5 py-1 text-left transition ${
                active
                  ? isLight
                    ? 'bg-black/10 text-zinc-950'
                    : 'bg-white/10 text-white'
                  : isLight
                    ? 'text-zinc-500 hover:text-zinc-900'
                    : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all ${
                  active
                    ? 'scale-125 bg-blue-500'
                    : isLight
                      ? 'bg-zinc-400 group-hover:bg-zinc-700'
                      : 'bg-zinc-600 group-hover:bg-zinc-300'
                }`}
              />
              <span className="text-[11px] font-medium tracking-wide">{scene.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Compact 7-scene pill bar (Mobile & Tablet) */}
      <nav
        aria-label="Scene selector"
        className="pointer-events-auto fixed inset-x-0 top-[104px] z-30 flex justify-center px-3 lg:hidden"
      >
        <div className="glass-panel flex max-w-full items-center gap-1 overflow-x-auto rounded-full px-2 py-1">
          {HEADPHONE_SCENE_RANGES.map((scene) => {
            const active = timeline.activeSceneId === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onJumpToScene(scene.start + 0.01)}
                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium transition ${
                  active
                    ? isLight
                      ? 'bg-zinc-900 text-white'
                      : 'bg-white text-black'
                    : isLight
                      ? 'text-zinc-600 hover:text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                }`}
              >
                0{scene.index + 1}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Scene Narrative Overlay */}
      <div
        key={timeline.activeSceneId}
        className={`pointer-events-none fixed inset-x-0 z-20 px-6 transition-all duration-500 ${
          isInteractive ? 'top-24 lg:top-20' : isHero ? 'bottom-16' : 'top-28'
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className={`flex flex-col ${alignClasses}`}>
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
                isLight ? 'text-blue-600' : 'text-blue-400'
              }`}
            >
              {copy.eyebrow}
            </span>
            <h2
              className={`mt-2 font-semibold tracking-tight studio-gradient-text ${
                isHero ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-4xl'
              }`}
            >
              {copy.title}
            </h2>
            <p
              className={`mt-3 text-sm leading-relaxed sm:text-base ${
                isLight ? 'text-zinc-600' : 'text-zinc-300'
              }`}
            >
              {copy.body}
            </p>

            {copy.chips && (
              <div className="mt-4 flex flex-wrap gap-2">
                {copy.chips.map((chip) => (
                  <span
                    key={chip}
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                      isLight
                        ? 'border-black/10 bg-white/75 text-zinc-800'
                        : 'border-white/15 bg-black/55 text-zinc-200'
                    }`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            {isHero && (
              <div className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onEnterStudio}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                    isLight
                      ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                      : 'bg-white text-black hover:bg-zinc-200'
                  }`}
                >
                  <Move3d className="h-4 w-4" />
                  Explore HELIOS ONE
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToScene(0.12)}
                  className={`rounded-full border px-4 py-2.5 text-xs font-medium transition ${
                    isLight
                      ? 'border-black/15 bg-white/75 text-zinc-800 hover:bg-white'
                      : 'border-white/20 bg-white/5 text-zinc-200 hover:bg-white/10'
                  }`}
                >
                  Discover the experience
                </button>
                <div
                  className={`flex items-center gap-1.5 text-xs ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  <ChevronDown className="h-4 w-4 animate-bounce" />
                  <span>Scroll or press 1–7</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
