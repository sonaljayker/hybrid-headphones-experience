import React from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';
import { HELIOS_FLAGSHIP_PRICE, formatUSD } from '../../products/headphones/store.config';

export interface NavLinkItem {
  label: string;
  targetId: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Overview', targetId: 'overview' },
  { label: 'Design', targetId: 'features' },
  { label: 'Technology', targetId: 'product-overview' },
  { label: 'Experience', targetId: 'experience' },
  { label: 'Gallery', targetId: 'gallery' },
  { label: 'Specifications', targetId: 'specifications' },
  { label: 'Support', targetId: 'support' },
];

interface NavbarProps {
  studioTheme: StudioTheme;
  onToggleTheme: () => void;
  totalCount: number;
  onOpenCart: () => void;
  onNavigate: (targetId: string) => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  studioTheme,
  onToggleTheme,
  totalCount,
  onOpenCart,
  onNavigate,
  mobileOpen,
  onToggleMobile,
}) => {
  const isLight = studioTheme === 'light';

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Row 1: Global Nav (Pure Black #000000, 44px height, 12px links) */}
      <div className="h-[44px] w-full bg-[#000000] text-white">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span>HELIOS</span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 text-[12px] font-normal tracking-[-0.12px] text-[#cccccc] lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.targetId}
                type="button"
                onClick={() => onNavigate(link.targetId)}
                className="transition hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={`Open shopping bag (${totalCount} items)`}
              onClick={onOpenCart}
              className="apple-btn-active flex items-center gap-1.5 text-[12px] tracking-[-0.12px] text-white/90 hover:text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {totalCount > 0 && (
                <span className="rounded-full bg-[#0066cc] px-1.5 text-[10px] font-semibold text-white">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={onToggleMobile}
              className="rounded-[8px] p-1 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Frosted Sub-Nav (52px height, Parchment / Dark Tile frosted) */}
      <div
        className={`h-[52px] w-full border-b backdrop-blur-[20px] transition-colors ${
          isLight
            ? 'border-black/[0.08] bg-[#f5f5f7]/80 text-[#1d1d1f]'
            : 'border-white/[0.1] bg-[#272729]/80 text-white'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <span className="text-[21px] font-semibold leading-[1.19] tracking-[0.231px]">
            HELIOS ONE
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={`Switch to ${isLight ? 'Black' : 'White'} Studio`}
              onClick={onToggleTheme}
              className={`apple-btn-active flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12px] tracking-[-0.12px] ${
                isLight
                  ? 'bg-[#1d1d1f] text-white'
                  : 'bg-[#fafafc] text-[#333333]'
              }`}
            >
              {isLight ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Black Studio</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>White Studio</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('buy')}
              className="apple-btn-active rounded-full bg-[#0066cc] px-[16px] py-[6px] text-[14px] font-normal tracking-[-0.224px] text-white"
            >
              Buy {formatUSD(HELIOS_FLAGSHIP_PRICE)}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
