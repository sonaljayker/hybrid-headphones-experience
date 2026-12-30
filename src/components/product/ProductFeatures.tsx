import React from 'react';
import { BatteryCharging, Bluetooth, Ear, Headphones, Sliders, VolumeX } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';

interface FeatureCard {
  id: string;
  icon: React.FC<{ className?: string }>;
  eyebrow: string;
  title: string;
  description: string;
}

const FEATURE_CARDS: FeatureCard[] = [
  {
    id: 'anc',
    icon: VolumeX,
    eyebrow: 'Isolation',
    title: 'Active Noise Cancellation',
    description:
      'Multi-microphone acoustic array architecture paired with sealed memory-foam cushions to quiet ambient noise.',
  },
  {
    id: 'transparency',
    icon: Ear,
    eyebrow: 'Awareness',
    title: 'Transparency Mode',
    description:
      'Press the dedicated mode button to blend natural environmental sound smoothly without removing your headphones.',
  },
  {
    id: 'wireless',
    icon: Bluetooth,
    eyebrow: 'Connectivity',
    title: 'Wireless & USB-C Audio',
    description:
      'Low-latency Bluetooth pairing with multi-device handoff, plus direct 24-bit digital audio over USB-C.',
  },
  {
    id: 'controls',
    icon: Sliders,
    eyebrow: 'Tactile',
    title: 'Precision Rotary Dial',
    description:
      'Weighted anodized aluminum crown for exact volume control, playback, and track navigation.',
  },
  {
    id: 'battery',
    icon: BatteryCharging,
    eyebrow: 'Endurance',
    title: 'All-Day Power Profile',
    description:
      'Optimized power management with ultra-low-power standby and rapid USB-C top-up charging (demo spec).',
  },
  {
    id: 'comfort',
    icon: Headphones,
    eyebrow: 'Ergonomics',
    title: 'Balanced Weight Architecture',
    description:
      'Breathable knit canopy and stepless telescoping arms distribute clamping force evenly for long sessions.',
  },
];

interface ProductFeaturesProps {
  studioTheme: StudioTheme;
}

export const ProductFeatures: React.FC<ProductFeaturesProps> = ({ studioTheme }) => {
  const isLight = studioTheme === 'light';

  return (
    <section
      id="features"
      className={`relative z-10 px-6 py-[80px] transition-colors duration-200 ${
        isLight
          ? 'bg-[#ffffff] text-[#1d1d1f]'
          : 'bg-[#272729] text-white'
      }`}
    >
      <div className="mx-auto max-w-[980px]">
        <div id="overview" className="max-w-2xl">
          <p
            className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
              isLight ? 'text-[#0066cc]' : 'text-[#2997ff]'
            }`}
          >
            Intelligent Features
          </p>
          <h2 className="apple-display-lg mt-2 text-[34px] sm:text-[40px]">
            Designed around every moment.
          </h2>
          <p
            className={`mt-3 text-[17px] leading-[1.47] tracking-[-0.374px] ${
              isLight ? 'text-[#333333]' : 'text-[#cccccc]'
            }`}
          >
            HELIOS ONE pairs acoustic isolation with effortless tactile controls and adaptive
            ergonomics.
          </p>
        </div>

        <div className="mt-12 grid gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className={`rounded-[18px] border p-[24px] transition ${
                  isLight
                    ? 'border-[#e0e0e0] bg-[#ffffff]'
                    : 'border-white/10 bg-[#252527]'
                }`}
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-[8px] ${
                    isLight ? 'bg-[#f5f5f7] text-[#0066cc]' : 'bg-white/10 text-[#2997ff]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-[12px] font-normal tracking-[-0.12px] text-[#7a7a7a]">
                  {card.eyebrow}
                </p>
                <h3 className="mt-1 text-[17px] font-semibold leading-[1.24] tracking-[-0.374px]">
                  {card.title}
                </h3>
                <p
                  className={`mt-2 text-[14px] leading-[1.43] tracking-[-0.224px] ${
                    isLight ? 'text-[#333333]' : 'text-[#cccccc]'
                  }`}
                >
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
