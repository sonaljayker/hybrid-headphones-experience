import React from 'react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';

interface FooterProps {
  studioTheme: StudioTheme;
  onNavigate: (targetId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ studioTheme, onNavigate }) => {
  const isLight = studioTheme === 'light';

  return (
    <footer
      className={`px-6 py-[64px] transition-colors duration-200 ${
        isLight
          ? 'bg-[#f5f5f7] text-[#333333]'
          : 'bg-[#252527] text-[#cccccc]'
      }`}
    >
      <div className="mx-auto grid max-w-[980px] gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p
            className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
              isLight ? 'text-[#1d1d1f]' : 'text-white'
            }`}
          >
            HELIOS
          </p>
          <p className="mt-3 text-[12px] leading-[1.4] tracking-[-0.12px] text-[#7a7a7a]">
            Sound. Without limits. Precision wireless over-ear headphones engineered for
            studio clarity.
          </p>
        </div>

        <div>
          <h4
            className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
              isLight ? 'text-[#1d1d1f]' : 'text-white'
            }`}
          >
            Product
          </h4>
          <ul className="mt-2 text-[17px] font-normal leading-[2.41]">
            <li>
              <button type="button" onClick={() => onNavigate('experience')} className="hover:underline">
                HELIOS ONE 3D
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('features')} className="hover:underline">
                Design
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('gallery')} className="hover:underline">
                Gallery
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('specifications')} className="hover:underline">
                Specs
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4
            className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
              isLight ? 'text-[#1d1d1f]' : 'text-white'
            }`}
          >
            Support
          </h4>
          <ul className="mt-2 text-[17px] font-normal leading-[2.41]">
            <li>
              <button type="button" onClick={() => onNavigate('support')} className="hover:underline">
                FAQ &amp; Help
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('support')} className="hover:underline">
                Shipping
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('support')} className="hover:underline">
                Returns
              </button>
            </li>
            <li>
              <a href="mailto:support@helios.audio" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4
            className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
              isLight ? 'text-[#1d1d1f]' : 'text-white'
            }`}
          >
            Legal
          </h4>
          <ul className="mt-2 text-[17px] font-normal leading-[2.41]">
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>@heliosaudio</li>
          </ul>
        </div>
      </div>

      <div
        className={`mx-auto mt-10 flex max-w-[980px] flex-col items-center justify-between gap-2 border-t pt-6 text-[12px] leading-[1.0] tracking-[-0.12px] text-[#7a7a7a] sm:flex-row ${
          isLight ? 'border-[#e0e0e0]' : 'border-white/10'
        }`}
      >
        <p>Copyright © 2026 HELIOS Audio. Demonstration Product Website.</p>
        <p>HELIOS ONE · Apple-Style Museum Gallery Design System</p>
      </div>
    </footer>
  );
};
