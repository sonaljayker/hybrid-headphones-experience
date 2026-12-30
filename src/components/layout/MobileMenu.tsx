import React, { useEffect } from 'react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';
import { NAV_LINKS } from './Navbar';

interface MobileMenuProps {
  open: boolean;
  studioTheme: StudioTheme;
  onClose: () => void;
  onNavigate: (targetId: string) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  open,
  studioTheme,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isLight = studioTheme === 'light';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className={`fixed inset-x-0 top-[96px] z-40 border-b p-6 backdrop-blur-[20px] lg:hidden ${
        isLight
          ? 'border-[#e0e0e0] bg-[#f5f5f7]/95 text-[#1d1d1f]'
          : 'border-white/10 bg-[#000000]/95 text-white'
      }`}
    >
      <nav className="flex flex-col gap-3">
        {NAV_LINKS.map((link) => (
          <button
            key={link.targetId}
            type="button"
            onClick={() => {
              onNavigate(link.targetId);
              onClose();
            }}
            className={`rounded-xl px-3 py-2 text-left text-base font-medium transition ${
              isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </div>
  );
};
