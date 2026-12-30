import React, { useState } from 'react';
import { Check, ShieldCheck, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';
import { useCart } from '../../store/CartContext';
import {
  CUSHION_COLOR_VARIANTS,
  HEADPHONE_COLOR_VARIANTS,
  type HeadphoneColorId,
} from './headphone.config';
import {
  HELIOS_CARE_PRICE,
  HELIOS_CATALOG,
  HELIOS_FLAGSHIP_PRICE,
  formatUSD,
} from './store.config';

interface StoreCatalogSectionProps {
  studioTheme: StudioTheme;
  onJumpToStudio: () => void;
}

export const StoreCatalogSection: React.FC<StoreCatalogSectionProps> = ({
  studioTheme,
  onJumpToStudio,
}) => {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState<HeadphoneColorId>('midnight-black');
  const [engraving, setEngraving] = useState('');
  const [carePlus, setCarePlus] = useState(false);

  const isLight = studioTheme === 'light';
  const flagshipUnitPrice = HELIOS_FLAGSHIP_PRICE + (carePlus ? HELIOS_CARE_PRICE : 0);

  const handleAddFlagship = () => {
    const colorName = HEADPHONE_COLOR_VARIANTS[selectedColor].name;
    const cleanEngraving = engraving.trim();
    addItem({
      key: `helios-studio-one-${selectedColor}-${cleanEngraving}-${carePlus}`,
      productId: 'helios-studio-one',
      name: 'HELIOS Studio One',
      subtitle: `${colorName} · ${CUSHION_COLOR_VARIANTS.obsidian.name}`,
      unitPrice: flagshipUnitPrice,
      engraving: cleanEngraving || undefined,
      carePlus,
    });
  };

  return (
    <section
      id="shop-helios"
      className={`relative z-10 px-6 py-[80px] transition-colors duration-200 ${
        isLight
          ? 'bg-[#ffffff] text-[#1d1d1f]'
          : 'bg-[#272729] text-white'
      }`}
    >
      <div className="mx-auto max-w-[1440px] space-y-20">
        {/* Flagship Buy Box */}
        <div
          id="buy"
          className={`mx-auto grid max-w-[980px] gap-10 rounded-[18px] border p-8 md:grid-cols-2 md:p-12 ${
            isLight
              ? 'border-[#e0e0e0] bg-[#ffffff]'
              : 'border-white/10 bg-[#252527]'
          }`}
        >
          <div className="flex flex-col justify-between">
            <div>
              <span
                className={`text-xs font-semibold uppercase tracking-[0.22em] ${
                  isLight ? 'text-blue-600' : 'text-blue-400'
                }`}
              >
                HELIOS Direct Store
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Buy HELIOS Studio One
              </h2>
              <p className={`mt-3 text-sm leading-relaxed ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                Precision-milled anodized aluminum over-ear wireless headphones. Includes
                magnetic acoustic cushions, braided USB-C cable, and molded travel case.
              </p>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-semibold">{formatUSD(flagshipUnitPrice)}</span>
                <span className={`text-xs ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  or {formatUSD(Math.round(flagshipUnitPrice / 12))}/mo for 12 mo.
                </span>
              </div>

              <div className="mt-6 overflow-hidden rounded-[8px] bg-[#000000]">
                <img
                  src="/assets/headphones/gallery/lineup-colors.jpg"
                  alt="HELIOS ONE five studio finishes lineup"
                  loading="lazy"
                  className="apple-product-shadow h-36 w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-8 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-emerald-500">
                <Truck className="h-4 w-4" />
                <span>Free express delivery &amp; 30-day studio trial</span>
              </div>
              <div className={`flex items-center gap-2 ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                <ShieldCheck className="h-4 w-4 text-blue-500" />
                <span>1-year HELIOS hardware warranty included</span>
              </div>
              <button
                type="button"
                onClick={onJumpToStudio}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-blue-500 hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Preview this finish in the Interactive 3D Studio ↑
              </button>
            </div>
          </div>

          {/* Right Configuration & Add to Bag */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-medium text-zinc-400">
                1. Finish ·{' '}
                <span className={isLight ? 'text-zinc-900' : 'text-white'}>
                  {HEADPHONE_COLOR_VARIANTS[selectedColor].name}
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {(Object.keys(HEADPHONE_COLOR_VARIANTS) as HeadphoneColorId[]).map((id) => {
                  const v = HEADPHONE_COLOR_VARIANTS[id];
                  const active = selectedColor === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedColor(id)}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-blue-500 ring-2 ring-blue-500/30'
                          : isLight
                            ? 'border-black/15 hover:border-black/30'
                            : 'border-white/15 hover:border-white/35'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/20"
                        style={{ backgroundColor: v.hex }}
                      />
                      <span>{v.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="helios-engraving"
                className="block text-xs font-medium text-zinc-400"
              >
                2. Custom Laser Engraving (Free · Optional)
              </label>
              <input
                id="helios-engraving"
                type="text"
                maxLength={16}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="Add initials or studio name"
                className={`mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 ${
                  isLight
                    ? 'border-black/15 bg-[#f5f5f7] text-zinc-900'
                    : 'border-white/15 bg-white/5 text-white'
                }`}
              />
            </div>

            <div>
              <button
                type="button"
                onClick={() => setCarePlus((prev) => !prev)}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                  carePlus
                    ? 'border-blue-500 bg-blue-500/10'
                    : isLight
                      ? 'border-black/15 hover:border-black/30'
                      : 'border-white/15 hover:border-white/30'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold">Add HELIOSCare+ Protection</p>
                  <p className={`text-xs ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                    2 years of accidental damage &amp; battery coverage
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">+{formatUSD(HELIOS_CARE_PRICE)}</span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      carePlus
                        ? 'border-blue-500 bg-blue-500 text-white'
                        : 'border-zinc-500'
                    }`}
                  >
                    {carePlus && <Check className="h-3 w-3" />}
                  </span>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddFlagship}
              className="apple-btn-active flex w-full items-center justify-center gap-2 rounded-full bg-[#0066cc] py-3.5 text-[17px] font-normal tracking-[-0.374px] text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag — {formatUSD(flagshipUnitPrice)}
            </button>
          </div>
        </div>

        {/* HELIOS Lineup & Accessories */}
        <div id="lineup">
          <div className="max-w-2xl">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${
                isLight ? 'text-blue-600' : 'text-blue-400'
              }`}
            >
              HELIOS Lineup &amp; Accessories
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Complete your listening studio.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HELIOS_CATALOG.map((product) => (
              <article
                key={product.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
                  isLight
                    ? 'border-black/10 bg-white hover:border-black/25'
                    : 'border-white/10 bg-[#0c0e14] hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-blue-500">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <span
                      className="h-4 w-4 rounded-full border border-white/20"
                      style={{ backgroundColor: product.accentHex }}
                    />
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                  </div>

                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {product.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.specs.map((spec) => (
                      <span
                        key={spec}
                        className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                          isLight
                            ? 'bg-black/5 text-zinc-700'
                            : 'bg-white/5 text-zinc-300'
                        }`}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-6 flex items-center justify-between border-t pt-4 ${
                    isLight ? 'border-black/10' : 'border-white/10'
                  }`}
                >
                  <span className="text-base font-semibold">{formatUSD(product.price)}</span>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        key: product.id,
                        productId: product.id,
                        name: product.name,
                        subtitle: product.category,
                        unitPrice: product.price,
                      })
                    }
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      isLight
                        ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                        : 'bg-white text-black hover:bg-zinc-200'
                    }`}
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
