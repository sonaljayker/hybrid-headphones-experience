import React, { useState } from 'react';
import { Palette, ShoppingBag, X } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';
import { HELIOS_FLAGSHIP_PRICE, formatUSD } from './store.config';
import {
  ACCENT_MATERIAL_VARIANTS,
  CUSHION_COLOR_VARIANTS,
  HEADBAND_MATERIAL_VARIANTS,
  HEADPHONE_COLOR_VARIANTS,
  type AccentMaterialId,
  type CushionColorId,
  type HeadbandMaterialId,
  type HeadphoneColorId,
  type HeadphoneCustomization,
} from './headphone.config';

interface HeadphoneConfiguratorProps {
  visible: boolean;
  studioTheme?: StudioTheme;
  customization: HeadphoneCustomization;
  onChange: (next: HeadphoneCustomization) => void;
  onAddToBag?: () => void;
}

export const HeadphoneConfigurator: React.FC<HeadphoneConfiguratorProps> = ({
  visible,
  studioTheme = 'dark',
  customization,
  onChange,
  onAddToBag,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!visible) return null;

  const isLight = studioTheme === 'light';

  return (
    <>
      {/* Mobile/Tablet compact trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label={mobileOpen ? 'Close customizer' : 'Open customizer'}
        className={`apple-btn-active pointer-events-auto fixed right-4 top-[146px] z-30 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] glass-panel lg:hidden ${
          isLight ? 'text-[#1d1d1f]' : 'text-white'
        }`}
      >
        {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Palette className="h-3.5 w-3.5" />}
        <span>{mobileOpen ? 'Close' : 'Customize'}</span>
      </button>

      <aside
        aria-label="Product Customizer"
        className={`pointer-events-auto fixed right-4 top-[192px] z-30 w-72 rounded-[18px] p-4 glass-panel lg:top-[112px] lg:block ${
          mobileOpen ? 'block' : 'hidden'
        }`}
      >
        <div
          className={`flex items-center justify-between border-b pb-2.5 ${
            isLight ? 'border-black/10' : 'border-white/10'
          }`}
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Studio Configurator
            </p>
            <h3 className={`text-sm font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
              Customize Finish
            </h3>
          </div>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] ${
              isLight ? 'bg-black/10 text-zinc-700' : 'bg-white/10 text-zinc-300'
            }`}
          >
            {HEADPHONE_COLOR_VARIANTS[customization.housingColor].name}
          </span>
        </div>

        {/* Outer Housing Color */}
        <div className="mt-3.5">
          <p className="text-[11px] font-medium text-zinc-400">Outer Housing</p>
          <div className="mt-2 flex items-center gap-2.5">
            {(Object.keys(HEADPHONE_COLOR_VARIANTS) as HeadphoneColorId[]).map((id) => {
              const variant = HEADPHONE_COLOR_VARIANTS[id];
              const selected = customization.housingColor === id;
              return (
                <button
                  key={id}
                  type="button"
                  title={variant.name}
                  aria-label={`Housing color ${variant.name}`}
                  onClick={() => onChange({ ...customization, housingColor: id })}
                  className={`h-7 w-7 rounded-full border transition-transform ${
                    selected
                      ? 'scale-110 border-blue-500 ring-2 ring-blue-400/70'
                      : isLight
                        ? 'border-black/20 hover:scale-105'
                        : 'border-white/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: variant.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Ear Cushion Color */}
        <div className="mt-3.5">
          <p className="text-[11px] font-medium text-zinc-400">
            Ear Cushions · {CUSHION_COLOR_VARIANTS[customization.cushionColor].name}
          </p>
          <div className="mt-2 flex items-center gap-2.5">
            {(Object.keys(CUSHION_COLOR_VARIANTS) as CushionColorId[]).map((id) => {
              const variant = CUSHION_COLOR_VARIANTS[id];
              const selected = customization.cushionColor === id;
              return (
                <button
                  key={id}
                  type="button"
                  title={variant.name}
                  aria-label={`Cushion color ${variant.name}`}
                  onClick={() => onChange({ ...customization, cushionColor: id })}
                  className={`h-6 w-6 rounded-full border transition-transform ${
                    selected
                      ? 'scale-110 border-blue-500 ring-2 ring-blue-400/70'
                      : isLight
                        ? 'border-black/20 hover:scale-105'
                        : 'border-white/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: variant.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Headband Material */}
        <div className="mt-3.5">
          <p className="text-[11px] font-medium text-zinc-400">Headband Canopy</p>
          <div className="mt-1.5 grid grid-cols-1 gap-1.5">
            {(Object.keys(HEADBAND_MATERIAL_VARIANTS) as HeadbandMaterialId[]).map((id) => {
              const variant = HEADBAND_MATERIAL_VARIANTS[id];
              const selected = customization.headbandMaterial === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChange({ ...customization, headbandMaterial: id })}
                  className={`rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium transition ${
                    selected
                      ? isLight
                        ? 'bg-zinc-900 text-white'
                        : 'bg-white/15 text-white ring-1 ring-white/40'
                      : isLight
                        ? 'bg-black/5 text-zinc-700 hover:bg-black/10'
                        : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-zinc-200'
                  }`}
                >
                  {variant.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Material */}
        <div className="mt-3.5">
          <p className="text-[11px] font-medium text-zinc-400">Frame &amp; Crown Accent</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {(Object.keys(ACCENT_MATERIAL_VARIANTS) as AccentMaterialId[]).map((id) => {
              const variant = ACCENT_MATERIAL_VARIANTS[id];
              const selected = customization.accentMaterial === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChange({ ...customization, accentMaterial: id })}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    selected
                      ? isLight
                        ? 'bg-zinc-900 text-white'
                        : 'bg-white text-black'
                      : isLight
                        ? 'bg-black/5 text-zinc-700 hover:bg-black/10'
                        : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  {variant.name}
                </button>
              );
            })}
          </div>
        </div>

        {onAddToBag && (
          <button
            type="button"
            onClick={onAddToBag}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-blue-500"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add Studio One · {formatUSD(HELIOS_FLAGSHIP_PRICE)}
          </button>
        )}
      </aside>
    </>
  );
};
