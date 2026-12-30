import React from 'react';
import { Layers, RotateCcw, Sparkles, X } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';
import {
  HEADPHONE_COMPONENTS,
  type HeadphoneComponentId,
} from './headphone.config';

interface HeadphoneInteractionsProps {
  isInteractive: boolean;
  studioTheme?: StudioTheme;
  isExploded: boolean;
  onToggleExploded: () => void;
  onResetCamera: () => void;
  selectedComponent: HeadphoneComponentId | null;
  onSelectComponent: (id: HeadphoneComponentId | null) => void;
}

const INSPECTABLE_COMPONENTS: HeadphoneComponentId[] = [
  'Headband',
  'HeadbandCushion',
  'AdjustmentArms',
  'LeftOuterHousing',
  'LeftEarCushion',
  'LeftSpeakerDriver',
  'ControlButtons',
];

export const HeadphoneInteractions: React.FC<HeadphoneInteractionsProps> = ({
  isInteractive,
  studioTheme = 'dark',
  isExploded,
  onToggleExploded,
  onResetCamera,
  selectedComponent,
  onSelectComponent,
}) => {
  if (!isInteractive) return null;

  const isLight = studioTheme === 'light';
  const selectedMeta = selectedComponent ? HEADPHONE_COMPONENTS[selectedComponent] : null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 mx-auto flex max-w-6xl flex-col gap-3 px-4 md:flex-row md:items-end md:justify-between">
      {/* Left: Component Inspector */}
      <div className="pointer-events-auto flex flex-col gap-2">
        {selectedMeta && (
          <div className="glass-panel max-w-xs rounded-2xl p-3.5 text-left shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    isLight ? 'text-blue-600' : 'text-blue-400'
                  }`}
                >
                  {selectedMeta.subtitle}
                </p>
                <h4 className={`mt-0.5 text-sm font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                  {selectedMeta.title}
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close component details"
                onClick={() => onSelectComponent(null)}
                className={`rounded-full p-1 transition ${
                  isLight
                    ? 'text-zinc-500 hover:bg-black/10 hover:text-zinc-900'
                    : 'text-zinc-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className={`mt-1.5 text-xs leading-relaxed ${isLight ? 'text-zinc-600' : 'text-zinc-300'}`}>
              {selectedMeta.description}
            </p>
          </div>
        )}

        <div className="glass-panel flex flex-wrap items-center gap-1.5 rounded-2xl p-2">
          <span className="flex items-center gap-1 px-2 text-[11px] font-medium text-zinc-400">
            <Sparkles className="h-3 w-3 text-blue-500" />
            Inspect:
          </span>
          {INSPECTABLE_COMPONENTS.map((id) => {
            const active = selectedComponent === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectComponent(active ? null : id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  active
                    ? isLight
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-500/25 text-blue-200 ring-1 ring-blue-400/60'
                    : isLight
                      ? 'bg-black/5 text-zinc-700 hover:bg-black/10 hover:text-zinc-950'
                      : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {HEADPHONE_COMPONENTS[id].title.replace('Left ', '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Studio Controls */}
      <div className="pointer-events-auto flex items-center gap-2 self-start md:self-auto">
        <button
          type="button"
          onClick={onToggleExploded}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
            isExploded
              ? isLight
                ? 'bg-zinc-900 text-white shadow-lg'
                : 'bg-white text-black shadow-lg'
              : isLight
                ? 'glass-panel text-zinc-900 hover:bg-black/5'
                : 'glass-panel text-zinc-100 hover:bg-white/15'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          {isExploded ? 'Assemble View' : 'Exploded View'}
        </button>

        <button
          type="button"
          onClick={onResetCamera}
          className={`glass-panel flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
            isLight
              ? 'text-zinc-900 hover:bg-black/5'
              : 'text-zinc-100 hover:bg-white/15'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Camera
        </button>
      </div>
    </div>
  );
};
